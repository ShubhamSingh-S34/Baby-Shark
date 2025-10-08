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
  const ageRanges = {
    "2-4": "2-4 years old (toddlers, very simple concepts)",
    "4-6": "4-6 years old (preschool, moderate complexity)",
    "6-8": "6-8 years old (early elementary, more detailed)",
  };

  const prompt = `Generate ${count} educational cue cards about "${topic}" for children aged ${ageRanges[ageGroup as keyof typeof ageRanges]}.

Each cue card should be:
- Age-appropriate and engaging
- Educational and fun
- Simple and clear
- Safe for children

Return a JSON array with this format:
[
  {
    "title": "Short, catchy title (max 5 words)",
    "description": "Simple, engaging description (1-2 sentences)"
  }
]`;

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
  const ageRanges = {
    "2-4": "2-4 years old (very simple, 2-3 options)",
    "4-6": "4-6 years old (simple, 3-4 options)",
    "6-8": "6-8 years old (moderate, 4 options)",
  };

  const prompt = `Generate ${count} fun quiz questions about "${topic}" for children aged ${ageRanges[ageGroup as keyof typeof ageRanges]}.

Each quiz should:
- Have a clear, simple question
- Include 4 answer options (or fewer for younger ages)
- Mark which option is correct (0-3 index)
- Be educational and engaging

Return a JSON array with this format:
[
  {
    "question": "Clear, simple question?",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correctAnswer": 0
  }
]`;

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
  const ageRanges = {
    "2-4": "2-4 years old (very simple, 2-3 sentences)",
    "4-6": "4-6 years old (simple, 4-6 sentences)",
    "6-8": "6-8 years old (detailed, 6-10 sentences)",
  };

  const prompt = `Generate ${count} short educational stories about "${topic}" for children aged ${ageRanges[ageGroup as keyof typeof ageRanges]}.

Each story should:
- Be engaging and educational
- Include a simple lesson or moral
- Use age-appropriate language
- Be fun and imaginative

Return a JSON array with this format:
[
  {
    "title": "Story Title",
    "content": "The story text here..."
  }
]`;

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
  const ageRanges = {
    "2-4": "2-4 years old (very simple matching, 3 pairs)",
    "4-6": "4-6 years old (simple matching, 4-5 pairs)",
    "6-8": "6-8 years old (moderate matching, 5-6 pairs)",
  };

  const prompt = `Generate a matching game about "${topic}" for children aged ${ageRanges[ageGroup as keyof typeof ageRanges]}.

The game should:
- Be a simple matching activity
- Have pairs that make logical sense
- Use age-appropriate concepts
- Be fun and educational

Return JSON with this format:
{
  "title": "Game Title",
  "items": [
    {"id": "1", "content": "First item", "matchId": "a"},
    {"id": "a", "content": "Match for first", "matchId": "1"},
    ...
  ]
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
