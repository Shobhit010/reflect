
import { Dimension, Question, SpectrumResult } from './types';

export const QUESTIONS: Question[] = [
  { id: 1, text: "I find my greatest clarity when I spend time in quiet reflection.", dimension: Dimension.ENERGY, direction: false },
  { id: 2, text: "I often rely on logic and objective data to guide my final choices.", dimension: Dimension.DECISION, direction: true },
  { id: 3, text: "I prefer to keep my schedule open to accommodate new opportunities.", dimension: Dimension.STRUCTURE, direction: false },
  { id: 4, text: "I tend to process my feelings internally before sharing them with others.", dimension: Dimension.PROCESSING, direction: false },
  { id: 5, text: "Being in lively social environments usually energizes me.", dimension: Dimension.ENERGY, direction: true },
  { id: 6, text: "I trust my intuition and 'gut feeling' more than formal analysis.", dimension: Dimension.DECISION, direction: false },
  { id: 7, text: "I feel most at peace when my day follows a clear, organized plan.", dimension: Dimension.STRUCTURE, direction: true },
  { id: 8, text: "I find it easy to express my emotions through words and actions.", dimension: Dimension.PROCESSING, direction: true },
  { id: 9, text: "I prefer working on one project at a time with full focus.", dimension: Dimension.STRUCTURE, direction: true },
  { id: 10, text: "When facing a challenge, I reach out to others for feedback immediately.", dimension: Dimension.ENERGY, direction: true },
  { id: 11, text: "I prioritize harmony and the human impact of a decision over efficiency.", dimension: Dimension.DECISION, direction: false },
  { id: 12, text: "Even in stressful moments, I rarely show my internal emotional state.", dimension: Dimension.PROCESSING, direction: false }
];

export const RESULTS_MAPPING: Record<Dimension, { low: SpectrumResult, neutral: SpectrumResult, high: SpectrumResult }> = {
  [Dimension.ENERGY]: {
    low: {
      title: "Energy Orientation",
      lowLabel: "Inward",
      highLabel: "Outward",
      description: "You tend to find your strength in solitude. Your inner world is rich, and you recharge best when you have space to breathe alone.",
      strengths: ["Deep focus", "Self-sufficiency", "Introspective awareness"],
      watchouts: ["May feel drained by prolonged social contact", "Can be perceived as distant"],
      growthPrompt: "How might you protect your quiet time while still staying connected?"
    },
    neutral: {
      title: "Energy Orientation",
      lowLabel: "Inward",
      highLabel: "Outward",
      description: "You strike a balance between reflection and action. You appreciate social connection but recognize when it's time to pull back.",
      strengths: ["Adaptability", "Moderate pacing", "Versatile social energy"],
      watchouts: ["Occasional indecision about social commitments"],
      growthPrompt: "Which environments truly nourish you versus those you simply tolerate?"
    },
    high: {
      title: "Energy Orientation",
      lowLabel: "Inward",
      highLabel: "Outward",
      description: "You are energized by the world around you. Interaction is your fuel, and you thrive when collaborating with others.",
      strengths: ["Collaborative spirit", "Enthusiasm", "Action-oriented"],
      watchouts: ["May struggle with extended solitude", "Could benefit from deeper individual reflection"],
      growthPrompt: "Where can you find a moment of stillness in your busiest days?"
    }
  },
  [Dimension.DECISION]: {
    low: {
      title: "Decision Style",
      lowLabel: "Intuitive",
      highLabel: "Analytical",
      description: "You lead with your heart and instincts. You value the 'feeling' of a situation and the human impact of your choices.",
      strengths: ["High empathy", "Quick instinctive reactions", "Values-driven"],
      watchouts: ["May overlook technical details", "Can be swayed by temporary emotions"],
      growthPrompt: "What data point could help validate your next big instinct?"
    },
    neutral: {
      title: "Decision Style",
      lowLabel: "Intuitive",
      highLabel: "Analytical",
      description: "You balance logic with feeling. You look at the facts but rarely ignore what your gut is telling you.",
      strengths: ["Balanced perspective", "Pragmatic empathy", "Nuanced thinking"],
      watchouts: ["Analysis paralysis during complex conflicts"],
      growthPrompt: "In your last big decision, which voice was louder: logic or feeling?"
    },
    high: {
      title: "Decision Style",
      lowLabel: "Intuitive",
      highLabel: "Analytical",
      description: "You are guided by reason and evidence. You seek clarity through data and value objective truths over subjective impressions.",
      strengths: ["Objectivity", "Strategic thinking", "Clarity of thought"],
      watchouts: ["May appear detached", "Could miss the human nuance in complex problems"],
      growthPrompt: "How might you incorporate the feelings of others into your logical frameworks?"
    }
  },
  [Dimension.STRUCTURE]: {
    low: {
      title: "Structure Preference",
      lowLabel: "Flexible",
      highLabel: "Organized",
      description: "You thrive in the flow of the moment. You prefer to keep your options open and find rigid schedules restrictive.",
      strengths: ["Spontaneity", "Adaptability", "Openness to change"],
      watchouts: ["Potential for inconsistency", "Difficulty with long-term planning"],
      growthPrompt: "What small routine could give you a sense of grounding without feeling like a cage?"
    },
    neutral: {
      title: "Structure Preference",
      lowLabel: "Flexible",
      highLabel: "Organized",
      description: "You appreciate a plan but aren't afraid to break it. You value enough structure to be productive but enough freedom to be creative.",
      strengths: ["Balanced productivity", "Resilience", "Practical flexibility"],
      watchouts: ["Potential friction when others are too rigid or too chaotic"],
      growthPrompt: "When does 'going with the flow' serve you, and when does it delay you?"
    },
    high: {
      title: "Structure Preference",
      lowLabel: "Flexible",
      highLabel: "Organized",
      description: "You find peace in order. A clear plan and a structured environment allow you to do your best work.",
      strengths: ["Reliability", "Efficiency", "Predictability"],
      watchouts: ["May feel anxious when plans change", "Can be resistant to spontaneity"],
      growthPrompt: "Where can you practice 'unplanned time' this week?"
    }
  },
  [Dimension.PROCESSING]: {
    low: {
      title: "Emotional Processing",
      lowLabel: "Internal",
      highLabel: "Expressive",
      description: "You process the world within. You are reflective and private with your emotions, often achieving depth through silence.",
      strengths: ["Emotional self-regulation", "Composure", "Deep thoughtfulness"],
      watchouts: ["May be hard for others to read", "Risk of emotional isolation"],
      growthPrompt: "Who is one person you feel safe sharing your internal world with?"
    },
    neutral: {
      title: "Emotional Processing",
      lowLabel: "Internal",
      highLabel: "Expressive",
      description: "You are selective with your expression. You share your feelings when the time is right, but keep much of your processing private.",
      strengths: ["Authenticity", "Social awareness", "Measured responses"],
      watchouts: ["May struggle to express complex emotions in real-time"],
      growthPrompt: "What signals do you give when you're still processing something internally?"
    },
    high: {
      title: "Emotional Processing",
      lowLabel: "Internal",
      highLabel: "Expressive",
      description: "You wear your heart on your sleeve. You process the world by speaking about it and sharing your journey with others.",
      strengths: ["Transparency", "High emotional intelligence", "Strong connection-building"],
      watchouts: ["May overwhelm more private individuals", "Can react too quickly to temporary feelings"],
      growthPrompt: "How can you give yourself space to feel before you find the words to speak?"
    }
  }
};
