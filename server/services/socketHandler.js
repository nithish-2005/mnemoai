const aiService = require('./aiService');
const ContextBuilder = require('./contextBuilder');
const memoryService = require('./memoryService');
const Customer = require('../models/Customer');
const Memory = require('../models/Memory');
const Ticket = require('../models/Ticket');
const Session = require('../models/Session');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('🔌 New WebSocket connection:', socket.id);

    // NODE I: Join Session & Greeting
    socket.on('join_session', async ({ email, customerId }) => {
      try {
        const customer = await Customer.findOne({ customerId });
        if (!customer) return socket.emit('error', 'Customer not found');

        const memories = await Memory.find({ customerId }).sort({ createdAt: -1 }).limit(5);
        const openTickets = await Ticket.find({ customerId, status: 'open' });
        const resolvedTickets = await Ticket.find({ customerId, status: 'resolved' }).limit(10);

        const systemPrompt = ContextBuilder.build(customer, memories, openTickets, resolvedTickets);
        const sessionId = `SESS-${Date.now()}`;

        // Create Session in DB (NODE F)
        await Session.create({
          sessionId,
          customerId,
          startedAt: new Date(),
          status: 'active',
          transcript: []
        });

        socket.join(sessionId);
        socket.emit('session_ready', { sessionId, customer });

        socket.emit('agent_typing', true);
        const greeting = await new Promise((resolve, reject) => {
          let fullText = '';
          aiService.generateGreeting(systemPrompt, (chunk) => {
            fullText += chunk;
            socket.emit('agent_message_chunk', chunk);
          }).then(() => resolve(fullText)).catch(reject);
        });
        
        // Ensure UI stays in typing state for a moment to finish rendering
        await new Promise(r => setTimeout(r, 100));

        socket.emit('agent_typing', false);
        socket.emit('agent_message_done', { fullContent: greeting });

        // Save Greeting to Session
        await Session.findOneAndUpdate(
          { sessionId },
          { $push: { transcript: { role: 'assistant', content: greeting, timestamp: new Date() } } }
        );

      } catch (err) {
        console.error('❌ Join error:', err);
        socket.emit('error', 'Failed to initialize session. Engine error.');
      }
    });

    // NODE J+K: User Message
    socket.on('user_message', async ({ sessionId, customerId, message }) => {
      try {
        // 1. Save user message
        await Session.findOneAndUpdate(
          { sessionId },
          { $push: { transcript: { role: 'user', content: message, timestamp: new Date() } } }
        );

        // 2. Fetch Context
        const customer = await Customer.findOne({ customerId });
        const memories = await Memory.find({ customerId }).sort({ createdAt: -1 }).limit(5);
        const openTickets = await Ticket.find({ customerId, status: 'open' });
        const resolvedTickets = await Ticket.find({ customerId, status: 'resolved' }).limit(10);
        const systemPrompt = ContextBuilder.build(customer, memories, openTickets, resolvedTickets);

        // 3. Get History
        const session = await Session.findOne({ sessionId });
        const history = session.transcript.map(t => ({
          role: t.role,
          content: t.content
        }));

        // 4. Stream Response via Groq
        socket.emit('agent_typing', true);
        const fullResponse = await new Promise((resolve, reject) => {
          let fullText = '';
          aiService.streamResponse(systemPrompt, history, (chunk) => {
            fullText += chunk;
            socket.emit('agent_message_chunk', chunk);
          }).then(() => resolve(fullText)).catch(reject);
        });

        // Small delay to ensure client finishes rendering streaming text
        await new Promise(r => setTimeout(r, 100));

        socket.emit('agent_typing', false);
        socket.emit('agent_message_done', { fullContent: fullResponse });

        // 5. Save Assistant response
        await Session.findOneAndUpdate(
          { sessionId },
          { $push: { transcript: { role: 'assistant', content: fullResponse, timestamp: new Date() } } }
        );

      } catch (err) {
        console.error('❌ Chat error:', err);
        socket.emit('error', 'AI processing failed. Check internal quotas.');
      }
    });

    // NODE O+P: Resolution Status & Status Updates
    socket.on('update_status', async ({ sessionId, customerId, status, ticketId }) => {
      try {
        let ticket;
        if (ticketId) {
          ticket = await Ticket.findOneAndUpdate({ ticketId }, { status, updatedAt: new Date() }, { new: true });
        } else {
          // Find or create a ticket for this session
          ticket = await Ticket.findOneAndUpdate(
            { sessionId },
            { 
              status, 
              customerId, 
              issue: 'Session Hindsight Audit', // Placeholder if not set
              updatedAt: new Date(),
              ticketId: ticketId || `TCK-${Date.now()}`
            },
            { upsert: true, new: true }
          );
        }

        if (status === 'resolved') {
            const session = await Session.findOne({ sessionId });
            const transcript = session.transcript.map(t => `${t.role}: ${t.content}`).join('\n');
            const analysis = await aiService.extractMemory(transcript);
            
            ticket = await Ticket.findOneAndUpdate(
                { sessionId },
                { 
                  resolution: analysis.summary,
                  whatWorked: analysis.whatWorked,
                  whatFailed: analysis.whatFailed,
                  resolvedAt: new Date()
                },
                { new: true }
            );

            // Slightly reduce frustration for successful resolution
            await Customer.findOneAndUpdate({ customerId }, { $inc: { frustrationScore: -1 } });
        } else if (status === 'escalated') {
            await Customer.findOneAndUpdate({ customerId }, { $inc: { frustrationScore: 1 } });
        }

        socket.emit('ticket_updated', { ticket });
      } catch (err) {
        console.error('❌ Status update error:', err);
      }
    });


    // NODE R+S+T: End Session
    socket.on('end_session', async ({ sessionId, customerId }) => {
      try {
        const session = await Session.findOne({ sessionId });
        const transcript = session.transcript
          .map(t => `${t.role.toUpperCase()}: ${t.content}`)
          .join('\n');

        const { memory } = await memoryService.generate(customerId, sessionId, transcript);
        
        await Session.findOneAndUpdate({ sessionId }, { status: 'ended', endedAt: new Date() });
        socket.emit('memory_saved', { memory });
      } catch (err) {
        console.error('❌ End session error:', err);
      }
    });

    socket.on('disconnect', () => {
      console.log('🔌 Client disconnected');
    });
  });
};
