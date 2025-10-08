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
        cards = await generateCueCards(topic, ageGroup, 15);
      } catch (apiError) {
        console.warn("OpenAI API error, using fallback content:", apiError);
        cards = getFallbackCueCards(topic);
      }
      
      // Generate images for each card in parallel
      const cardsWithImages = await Promise.all(
        cards.map(async (card, index) => {
          let imageUrl;
          try {
            imageUrl = await generateCueCardImage(card.title, topic, ageGroup);
          } catch (imgError) {
            console.warn("Image generation error, using placeholder:", imgError);
            imageUrl = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2ZmZTZjZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IiNmZjZiNmIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn46oPC90ZXh0Pjwvc3ZnPg==`;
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
        quizzes = getFallbackQuizzes(topic);
      }
      
      // Generate images for each quiz
      const quizzesWithImages = await Promise.all(
        quizzes.map(async (quiz, index) => {
          let imageUrl;
          try {
            imageUrl = await generateQuizImage(quiz.question, topic, ageGroup);
          } catch (imgError) {
            console.warn("Image generation error, using placeholder:", imgError);
            imageUrl = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2ZmZTZjZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IiNmZjZiNmIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7imZQ8L3RleHQ+PC9zdmc+`;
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
        stories = getFallbackStories(topic);
      }
      
      // Generate images for each story
      const storiesWithImages = await Promise.all(
        stories.map(async (story, index) => {
          let imageUrl;
          try {
            imageUrl = await generateStoryImage(story.title, topic, ageGroup);
          } catch (imgError) {
            console.warn("Image generation error, using placeholder:", imgError);
            imageUrl = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2ZmZTZjZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNjAiIGZpbGw9IiNmZjZiNmIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7wn5OWPC90ZXh0Pjwvc3ZnPg==`;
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
        gameData = getFallbackGame(topic);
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

  const httpServer = createServer(app);

  return httpServer;
}
