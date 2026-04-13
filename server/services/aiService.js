const Groq = require("groq-sdk");

class AIService {
  constructor() {
    this.groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    });
    // High quality versatile model
    this.baseModelName = "llama-3.3-70b-versatile"; 
  }

  /**
   * Streams a response from Groq for real-time chat
   */
  async streamResponse(systemPrompt, messages, onChunk) {
    try {
      const chatMessages = [
        { role: 'system', content: systemPrompt },
        ...messages.map(m => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.content
        }))
      ];

      const stream = await this.groq.chat.completions.create({
        messages: chatMessages,
        model: this.baseModelName,
        temperature: 0.7,
        max_tokens: 2048,
        stream: true,
      });

      let hasSentSomething = false;
      for await (const chunk of stream) {
        const chunkText = chunk.choices[0]?.delta?.content || "";
        if (chunkText) {
          hasSentSomething = true;
          onChunk(chunkText);
        }
      }

      if (!hasSentSomething) {
        onChunk("I'm sorry, I'm having trouble retrieving a response right now. How else can I help?");
      }
    } catch (error) {
      console.error('Groq Stream Error:', error);
      if (error.status === 429) {
        console.warn('⚠️ Groq Quota Exceeded. Using fallback response.');
        this._mockStream("I'm sorry, I'm receiving a high volume of requests right now. I'm still here to help, though! Could you tell me a bit more?", onChunk);
      } else {
        throw error;
      }
    }
  }

  /**
   * Generates a personalized initial greeting for returning customers
   */
  async generateGreeting(systemPrompt, onChunk) {
    try {
      const instruction = "[System Instruction: The customer has just re-entered the chat. Provide a personalized greeting based on history. Be extremely concise.]";
      
      const stream = await this.groq.chat.completions.create({
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: instruction }
        ],
        model: this.baseModelName,
        temperature: 0.7,
        max_tokens: 500,
        stream: true,
      });

      for await (const chunk of stream) {
        const chunkText = chunk.choices[0]?.delta?.content || "";
        if (chunkText) onChunk(chunkText);
      }
    } catch (error) {
      console.error('Groq Greeting Error:', error);
      if (error.status === 429) {
        this._mockStream("Welcome back! I'm loading your history now. How can I assist you today?", onChunk);
      } else {
        throw error;
      }
    }
  }

  /**
   * Extracts a structured memory object from a transcript
   */
  async extractMemory(transcript) {
    try {
      const prompt = `Analyze this support conversation and extract a structured memory object. Return ONLY valid JSON.
      
      TRANSCRIPT:
      ${transcript}

      JSON STRUCTURE:
      {
        "summary": "2-3 sentence narrative of what happened",
        "keyFacts": ["fact1", "fact2"],
        "unresolvedIssues": ["issue1"],
        "resolvedIssues": ["issue2"],
        "customerMood": "frustrated|neutral|happy",
        "importantContext": "any critical info for future agents",
        "frustrationDelta": number (-3 to +3),
        "whatWorked": ["specific technical step that helped"],
        "whatFailed": ["specific technical step that did NOT help"],
        "tags": ["Critical Bug", "Feature Request", "Instructional", "SLA Risk", "Billing"]
      }`;

      const chatCompletion = await this.groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: this.baseModelName,
        temperature: 0.1, // Low temperature for consistent JSON
        response_format: { type: "json_object" }
      });

      const output = chatCompletion.choices[0].message.content;
      
      // Handle potential markdown block wrapper
      const jsonStr = output.replace(/```json/g, '').replace(/```/g, '').trim();
      try {
        return JSON.parse(jsonStr);
      } catch (parseErr) {
        console.error('Groq JSON Parse Error. Output was:', output);
        throw parseErr;
      }
    } catch (error) {
      console.error('Groq Memory Extraction Error:', error);
      return {
        summary: "Session ended. Analysis partially unavailable.",
        keyFacts: [],
        unresolvedIssues: [],
        resolvedIssues: [],
        customerMood: "neutral",
        importantContext: "AI analysis encountered an error.",
        frustrationDelta: 0
      };
    }
  }

  /**
   * Helper to simulate a stream for fallback responses
   */
  async _mockStream(text, onChunk) {
    const words = text.split(' ');
    for (const word of words) {
      onChunk(word + ' ');
      await new Promise(resolve => setTimeout(resolve, 30));
    }
  }
}

module.exports = new AIService();

