const axios = require('axios');

class HindsightService {
  /**
   * Synthesizes a memory or daily log into key facts and insights.
   */
  async synthesizeMemory(content, moodScore) {
    // This is where we'd call Claude/Groq
    // For now, providing a structured template placeholder
    console.log(`🧠 Synthesizing memory (Mood: ${moodScore})...`);
    
    // In production, we'd use process.env.ANTHROPIC_API_KEY
    return {
      summary: "A reflective session focused on project progress and technical challenges.",
      keyFacts: [
        "Identified bottleneck in project initialization",
        "Set up core Node.js/Express architecture",
        "Configured FSRS flashcard schema"
      ],
      sentiment: moodScore > 7 ? 'Positive' : (moodScore > 4 ? 'Neutral' : 'Critical'),
      suggestedFlashcards: [
        { front: "What is FSRS?", back: "Free Spaced Repetition Scheduler for optimized learning." },
        { front: "What is the primary tech stack for Mnemo?", back: "React (Vite), Node.js, MongoDB." }
      ]
    };
  }

  /**
   * Identifies "Forgetting Risks" based on recent study patterns.
   */
  predictForgettingRisk(lastReviewDate, stability) {
    if (!lastReviewDate || !stability) return 0;
    const daysSince = (new Date() - new Date(lastReviewDate)) / (1000 * 60 * 60 * 24);
    // Simple decay mock: Probability = 1 - e^(-daysSince/stability)
    const risk = Math.min(0.99, (daysSince / stability)).toFixed(2);
    return parseFloat(risk);
  }
}

module.exports = new HindsightService();
