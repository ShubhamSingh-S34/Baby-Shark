import OpenAI from "openai";

// This blueprint references javascript_openai integration
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface CueCardContent {
  title: string;
  description: string;
}

export interface QuizContent {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface StoryContent {
  title: string;
  content: string;
}

export interface GameContent {
  title: string;
  items: Array<{
    id: string;
    content: string;
    matchId?: string;
  }>;
}

export async function generateCueCards(topic: string, ageGroup: string, count: number = 15): Promise<CueCardContent[]> {
  const agePrompts = {
    "2-4": `Generate ${count} VERY SIMPLE educational cue cards about "${topic}" for toddlers aged 2-4 years.

IMPORTANT FORMAT FOR AGES 2-4:
- Title: Use "Letter for Word" format (e.g., "E for Elephant", "D for Dog", "S for Sun")
- Description: ONE very simple sentence with basic words (e.g., "Elephants are big and grey!", "Dogs say woof!")
- Focus on: Letters, colors, shapes, sounds, and basic concepts
- Keep it extremely simple - these are toddlers!

Example for topic "animals":
{"title": "E for Elephant", "description": "Elephants are big and have long trunks!"}
{"title": "D for Dog", "description": "Dogs are our friends and say woof!"}`,

    "4-6": `Generate ${count} educational cue cards about "${topic}" for preschool children aged 4-6 years.

FORMAT FOR AGES 4-6:
- Title: Clear, simple name (1-3 words, e.g., "The Sun", "Blue Whale", "Adding Numbers")
- Description: 1-2 SHORT sentences with simple vocabulary
- Make it fun and relatable to their everyday experiences
- Include interesting but simple facts

Example for topic "space":
{"title": "The Moon", "description": "The Moon shines at night. It moves around our Earth!"}`,

    "6-8": `Generate ${count} educational cue cards about "${topic}" for early elementary children aged 6-8 years.

FORMAT FOR AGES 6-8:
- Title: Descriptive name (2-5 words, e.g., "Amazing Dolphins", "How Plants Grow")
- Description: 2-3 detailed sentences with richer vocabulary
- Include interesting facts, "did you know" style information
- Make it educational with scientific or historical details

Example for topic "oceans":
{"title": "Deep Sea Creatures", "description": "The ocean is so deep that sunlight can't reach the bottom. Many strange fish live there with lights on their bodies. Scientists are still discovering new creatures!"}`,
  };

  const prompt = agePrompts[ageGroup as keyof typeof agePrompts] + `

Return a JSON object with a 'cards' array in this exact format:
{
  "cards": [
    {
      "title": "Title here",
      "description": "Description here"
    }
  ]
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      {
        role: "system",
        content: "You are a children's education expert. Create engaging, age-appropriate learning content.",
      },
      { role: "user", content: prompt },
    ],
    response_format: { type: "json_object" },
  });

  const result = JSON.parse(response.choices[0].message.content || "{}");
  return result.cards || [];
}

export async function generateQuizzes(topic: string, ageGroup: string, count: number = 4): Promise<QuizContent[]> {
  const agePrompts = {
    "2-4": `Generate ${count} VERY SIMPLE quiz questions about "${topic}" for toddlers aged 2-4 years.

IMPORTANT FOR AGES 2-4:
- Questions: Use "What color is...?", "Which one is...?", "What sound does...?" format
- Options: Only 3 simple choices with VERY basic words
- Make it about colors, shapes, sounds, or things they can see
- Keep all words extremely simple

Example for topic "animals":
{"question": "What sound does a dog make?", "options": ["Woof", "Meow", "Moo"], "correctAnswer": 0}`,

    "4-6": `Generate ${count} fun quiz questions about "${topic}" for preschool children aged 4-6 years.

FOR AGES 4-6:
- Questions: Clear, simple questions with everyday vocabulary
- Options: 4 choices with simple, relatable answers
- Test basic knowledge and recognition
- Keep it fun and engaging

Example for topic "space":
{"question": "What do we see in the sky at night?", "options": ["Stars", "Cars", "Trees", "Books"], "correctAnswer": 0}`,

    "6-8": `Generate ${count} educational quiz questions about "${topic}" for children aged 6-8 years.

FOR AGES 6-8:
- Questions: More complex questions that make them think
- Options: 4 choices with more detailed answers
- Include educational facts and "did you know" style learning
- Test understanding, not just recognition

Example for topic "oceans":
{"question": "What is the largest animal in the ocean?", "options": ["Shark", "Blue Whale", "Octopus", "Dolphin"], "correctAnswer": 1}`,
  };

  const prompt = agePrompts[ageGroup as keyof typeof agePrompts] + `

Return a JSON object with a 'quizzes' array in this exact format:
{
  "quizzes": [
    {
      "question": "Question here?",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": 0
    }
  ]
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      {
        role: "system",
        content: "You are a children's education expert. Create fun, age-appropriate quiz questions.",
      },
      { role: "user", content: prompt },
    ],
    response_format: { type: "json_object" },
  });

  const result = JSON.parse(response.choices[0].message.content || "{}");
  return result.quizzes || [];
}

export async function generateStories(topic: string, ageGroup: string, count: number = 2): Promise<StoryContent[]> {
  const agePrompts = {
    "2-4": `Generate ${count} VERY SHORT stories about "${topic}" for toddlers aged 2-4 years.

IMPORTANT FOR AGES 2-4:
- Length: Only 2-3 SHORT sentences
- Words: Use the simplest possible words (big, little, happy, sad, fun)
- Story: About things they know (animals, family, toys, food)
- Repetition: Use repeated words for learning

Example for topic "animals":
{"title": "Puppy's Day", "content": "The puppy was happy. The puppy played all day. The puppy went to sleep."}`,

    "4-6": `Generate ${count} short stories about "${topic}" for preschool children aged 4-6 years.

FOR AGES 4-6:
- Length: 4-6 sentences
- Words: Simple vocabulary with some new words
- Story: Include a simple beginning, middle, and end
- Learning: Add a small lesson or fact

Example for topic "space":
{"title": "Luna Visits the Moon", "content": "Luna the bunny wanted to see the Moon. She built a rocket ship with her friends. They flew up, up, up to the sky! The Moon was bright and beautiful. Luna learned the Moon has no air to breathe. So they came back home happy!"}`,

    "6-8": `Generate ${count} educational stories about "${topic}" for children aged 6-8 years.

FOR AGES 6-8:
- Length: 6-10 sentences with a complete story arc
- Words: Richer vocabulary and descriptive language
- Story: Include characters, problem-solving, and learning
- Educational: Weave in facts and knowledge naturally

Example for topic "oceans":
{"title": "Maya's Ocean Discovery", "content": "Maya loved learning about the ocean. One day, she visited an aquarium and met a scientist. The scientist told her that oceans cover most of our planet! Maya discovered that coral reefs are like underwater cities. Thousands of fish and creatures live there together. She learned that we must keep oceans clean to protect sea life. Maya decided to help by using less plastic. She wanted to be an ocean scientist when she grows up!"}`,
  };

  const prompt = agePrompts[ageGroup as keyof typeof agePrompts] + `

Return a JSON object with a 'stories' array in this exact format:
{
  "stories": [
    {
      "title": "Story Title",
      "content": "The story text here..."
    }
  ]
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      {
        role: "system",
        content: "You are a children's story writer. Create engaging, educational stories with valuable lessons.",
      },
      { role: "user", content: prompt },
    ],
    response_format: { type: "json_object" },
  });

  const result = JSON.parse(response.choices[0].message.content || "{}");
  return result.stories || [];
}

export async function generateGame(topic: string, ageGroup: string): Promise<GameContent> {
  const agePrompts = {
    "2-4": `Generate a VERY SIMPLE matching game about "${topic}" for toddlers aged 2-4 years.

IMPORTANT FOR AGES 2-4:
- Pairs: Create exactly 4 pairs (8 items total)
- Left side: Single simple words (Cat, Dog, Red, Blue)
- Right side: What they do/are (Meow, Woof, Apple color, Sky color)
- Keep all words extremely simple - one or two syllables when possible

Example for topic "animals":
{"title": "Animal Sounds", "items": [
  {"id": "1", "content": "Dog", "matchId": "a"},
  {"id": "a", "content": "Woof!", "matchId": "1"},
  {"id": "2", "content": "Cat", "matchId": "b"},
  {"id": "b", "content": "Meow!", "matchId": "2"}
]}`,

    "4-6": `Generate a simple matching game about "${topic}" for preschool children aged 4-6 years.

FOR AGES 4-6:
- Pairs: Create exactly 4 pairs (8 items total)
- Left side: Names or concepts
- Right side: Related facts or descriptions
- Use simple vocabulary they can understand

Example for topic "space":
{"title": "Space Match", "items": [
  {"id": "1", "content": "Sun", "matchId": "a"},
  {"id": "a", "content": "Gives us light", "matchId": "1"},
  {"id": "2", "content": "Moon", "matchId": "b"},
  {"id": "b", "content": "Shines at night", "matchId": "2"}
]}`,

    "6-8": `Generate an educational matching game about "${topic}" for children aged 6-8 years.

FOR AGES 6-8:
- Pairs: Create exactly 4 pairs (8 items total)
- Left side: Concepts or questions
- Right side: Detailed answers or explanations
- Include educational facts and interesting information

Example for topic "oceans":
{"title": "Ocean Facts Match", "items": [
  {"id": "1", "content": "Coral Reef", "matchId": "a"},
  {"id": "a", "content": "Home to many fish", "matchId": "1"},
  {"id": "2", "content": "Blue Whale", "matchId": "b"},
  {"id": "b", "content": "Largest animal on Earth", "matchId": "2"}
]}`,
  };

  const prompt = agePrompts[ageGroup as keyof typeof agePrompts] + `

Return a JSON object with a 'game' object in this exact format:
{
  "game": {
    "title": "Game Title",
    "items": [
      {"id": "1", "content": "First item", "matchId": "a"},
      {"id": "a", "content": "Match for first", "matchId": "1"},
      {"id": "2", "content": "Second item", "matchId": "b"},
      {"id": "b", "content": "Match for second", "matchId": "2"}
    ]
  }
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [
      {
        role: "system",
        content: "You are a children's game designer. Create fun, educational matching games.",
      },
      { role: "user", content: prompt },
    ],
    response_format: { type: "json_object" },
  });

  const result = JSON.parse(response.choices[0].message.content || "{}");
  return result.game || { title: "Matching Game", items: [] };
}

// Text-to-Speech for narration with cheerful, story-like voice
export async function generateNarration(text: string, ageGroup: string): Promise<Buffer> {
  // Use different voice settings based on age group
  const voiceSettings = {
    "2-4": { voice: "nova" as const, speed: 0.9 }, // Slower, nurturing voice
    "4-6": { voice: "shimmer" as const, speed: 0.95 }, // Warm, friendly voice
    "6-8": { voice: "alloy" as const, speed: 1.0 }, // Clear, cheerful voice
  };

  const settings = voiceSettings[ageGroup as keyof typeof voiceSettings] || { voice: "nova" as const, speed: 0.95 };

  const response = await openai.audio.speech.create({
    model: "tts-1",
    voice: settings.voice,
    input: text,
    speed: settings.speed,
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  return buffer;
}
