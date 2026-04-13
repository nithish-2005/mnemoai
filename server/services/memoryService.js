const aiService = require('./aiService');
const Memory = require('../models/Memory');
const Customer = require('../models/Customer');

/**
 * Generates a hindsight memory from a transcript using Gemini
 */
async function generate(customerId, sessionId, transcript) {
  try {
    // NODE U+V: Analyze Transcript (using Gemini through AIService)
    const memoryData = await aiService.extractMemory(transcript);

    // Save to MongoDB (NODE W)
    const savedMemory = await Memory.create({
      customerId,
      sessionId,
      summary: memoryData.summary,
      keyFacts: memoryData.keyFacts,
      unresolvedIssues: memoryData.unresolvedIssues,
      resolvedIssues: memoryData.resolvedIssues,
      customerMood: memoryData.customerMood,
      importantContext: memoryData.importantContext,
      tags: memoryData.tags || [],
      createdAt: new Date()
    });

    // Update Frustration Score (NODE X)
    const customer = await Customer.findOne({ customerId });
    if (customer) {
      const newScore = Math.min(10, Math.max(0, 
        customer.frustrationScore + (memoryData.frustrationDelta || 0)
      ));
      
      await Customer.findOneAndUpdate(
        { customerId },
        { 
          frustrationScore: newScore,
          totalSessions: customer.totalSessions + 1,
          $set: { 'lastSession': new Date() }
        }
      );
    }

    console.log(`✅ Hindsight Generated for Session: ${sessionId}`);
    return { memory: savedMemory, frustrationDelta: memoryData.frustrationDelta };

  } catch (err) {
    console.error('❌ Memory Generation Error:', err);
    throw err;
  }
}

module.exports = { generate };
