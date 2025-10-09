import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  generateCueCards, 
  generateQuizzes, 
  generateStories, 
  generateGame 
} from "./ai/openai";
import {
  generateCueCardImage,
  generateQuizImage,
  generateStoryImage,
} from "./ai/gemini";
import { generateNarration } from "./ai/openai";
import {
  getFallbackCueCards,
  getFallbackQuizzes,
  getFallbackStories,
  getFallbackGame,
} from "./ai/fallback";

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate cue cards with AI images
  app.post("/api/content/cuecards", async (req, res) => {
    try {
      const { topic, ageGroup } = req.body;
      
      let cards;
      try {
        cards = await generateCueCards(topic, ageGroup, 3);
      } catch (apiError) {
        console.warn("OpenAI API error, using fallback content:", apiError);
        cards = getFallbackCueCards(topic, ageGroup).slice(0, 3);
      }
      
      // Generate images for each card in parallel
      const cardsWithImages = await Promise.all(
        cards.map(async (card, index) => {
          let imageUrl;
          try {
            imageUrl = await generateCueCardImage(card.title, topic, ageGroup);
          } catch (imgError) {
            console.warn("Image generation error, using placeholder:", imgError);
            // Create colorful gradient placeholder based on index
            const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
            const color1 = colors[index % colors.length];
            const color2 = colors[(index + 1) % colors.length];
            const svg = `<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="grad${index}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${color1};stop-opacity:1" /><stop offset="100%" style="stop-color:${color2};stop-opacity:1" /></linearGradient></defs><rect width="400" height="400" fill="url(#grad${index})"/><text x="50%" y="45%" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">${card.title}</text><text x="50%" y="60%" font-family="Arial, sans-serif" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle" opacity="0.9">Learn More!</text></svg>`;
            imageUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
          }
          return {
            id: `card-${index}`,
            title: card.title,
            description: card.description,
            imageUrl,
            topicId: topic,
            ageGroup,
          };
        })
      );
      
      res.json({ cards: cardsWithImages });
    } catch (error) {
      console.error("Error generating cue cards:", error);
      res.status(500).json({ error: "Failed to generate cue cards" });
    }
  });

  // Generate quizzes with AI images
  app.post("/api/content/quizzes", async (req, res) => {
    try {
      const { topic, ageGroup } = req.body;
      
      let quizzes;
      try {
        quizzes = await generateQuizzes(topic, ageGroup, 4);
      } catch (apiError) {
        console.warn("OpenAI API error, using fallback content:", apiError);
        quizzes = getFallbackQuizzes(topic, ageGroup);
      }
      
      // Generate images for each quiz
      const quizzesWithImages = await Promise.all(
        quizzes.map(async (quiz, index) => {
          let imageUrl;
          try {
            imageUrl = await generateQuizImage(quiz.question, topic, ageGroup);
          } catch (imgError) {
            console.warn("Image generation error, using placeholder:", imgError);
            // Create colorful gradient placeholder for quizzes
            const colors = ['#9B59B6', '#3498DB', '#E74C3C', '#F39C12', '#1ABC9C', '#E67E22', '#2ECC71', '#C0392B'];
            const color1 = colors[index % colors.length];
            const color2 = colors[(index + 1) % colors.length];
            const svg = `<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="quizgrad${index}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${color1};stop-opacity:1" /><stop offset="100%" style="stop-color:${color2};stop-opacity:1" /></linearGradient></defs><rect width="400" height="400" fill="url(#quizgrad${index})"/><circle cx="200" cy="150" r="60" fill="white" opacity="0.3"/><text x="50%" y="55%" font-family="Arial, sans-serif" font-size="72" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">?</text><text x="50%" y="75%" font-family="Arial, sans-serif" font-size="28" fill="white" text-anchor="middle" dominant-baseline="middle" opacity="0.9">Quiz Time!</text></svg>`;
            imageUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
          }
          return {
            id: `quiz-${index}`,
            question: quiz.question,
            options: quiz.options,
            correctAnswer: quiz.correctAnswer,
            imageUrl,
            topicId: topic,
            ageGroup,
          };
        })
      );
      
      res.json({ quizzes: quizzesWithImages });
    } catch (error) {
      console.error("Error generating quizzes:", error);
      res.status(500).json({ error: "Failed to generate quizzes" });
    }
  });

  // Generate stories with AI images
  app.post("/api/content/stories", async (req, res) => {
    try {
      const { topic, ageGroup } = req.body;
      
      let stories;
      try {
        stories = await generateStories(topic, ageGroup, 2);
      } catch (apiError) {
        console.warn("OpenAI API error, using fallback content:", apiError);
        stories = getFallbackStories(topic, ageGroup);
      }
      
      // Generate images for each story
      const storiesWithImages = await Promise.all(
        stories.map(async (story, index) => {
          let imageUrl;
          try {
            imageUrl = await generateStoryImage(story.title, topic, ageGroup);
          } catch (imgError) {
            console.warn("Image generation error, using placeholder:", imgError);
            // Create colorful gradient placeholder for stories
            const colors = ['#FF6B9D', '#C44569', '#F8B500', '#06BEB6', '#48C9B0', '#A29BFE', '#6C5CE7', '#FD79A8'];
            const color1 = colors[index % colors.length];
            const color2 = colors[(index + 1) % colors.length];
            const svg = `<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="storygrad${index}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${color1};stop-opacity:1" /><stop offset="100%" style="stop-color:${color2};stop-opacity:1" /></linearGradient></defs><rect width="400" height="400" fill="url(#storygrad${index})"/><rect x="100" y="120" width="200" height="160" rx="10" fill="white" opacity="0.3"/><text x="50%" y="50%" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">📖</text><text x="50%" y="75%" font-family="Arial, sans-serif" font-size="28" fill="white" text-anchor="middle" dominant-baseline="middle" opacity="0.9">Story Time!</text></svg>`;
            imageUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
          }
          return {
            id: `story-${index}`,
            title: story.title,
            content: story.content,
            imageUrl,
            topicId: topic,
            ageGroup,
          };
        })
      );
      
      res.json({ stories: storiesWithImages });
    } catch (error) {
      console.error("Error generating stories:", error);
      res.status(500).json({ error: "Failed to generate stories" });
    }
  });

  // Generate game
  app.post("/api/content/games", async (req, res) => {
    try {
      const { topic, ageGroup } = req.body;
      
      let gameData;
      try {
        gameData = await generateGame(topic, ageGroup);
      } catch (apiError) {
        console.warn("OpenAI API error, using fallback content:", apiError);
        gameData = getFallbackGame(topic, ageGroup);
      }
      
      const game = {
        id: "game-1",
        title: gameData.title,
        type: "matching" as const,
        items: gameData.items,
        topicId: topic,
        ageGroup,
      };
      
      res.json({ game });
    } catch (error) {
      console.error("Error generating game:", error);
      res.status(500).json({ error: "Failed to generate game" });
    }
  });

  // Text-to-Speech narration endpoint
  app.post("/api/narrate", async (req, res) => {
    try {
      const { text, ageGroup } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const audioBuffer = await generateNarration(text, ageGroup || "4-6");
      
      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.length.toString(),
      });
      
      res.send(audioBuffer);
    } catch (error) {
      console.error("Error generating narration:", error);
      res.status(500).json({ error: "Failed to generate narration" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
