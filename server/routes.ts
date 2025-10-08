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

export async function registerRoutes(app: Express): Promise<Server> {
  // Generate cue cards with AI images
  app.post("/api/content/cuecards", async (req, res) => {
    try {
      const { topic, ageGroup } = req.body;
      
      const cards = await generateCueCards(topic, ageGroup, 15);
      
      // Generate images for each card in parallel
      const cardsWithImages = await Promise.all(
        cards.map(async (card, index) => {
          const imageUrl = await generateCueCardImage(card.title, topic, ageGroup);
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
      
      const quizzes = await generateQuizzes(topic, ageGroup, 4);
      
      // Generate images for each quiz
      const quizzesWithImages = await Promise.all(
        quizzes.map(async (quiz, index) => {
          const imageUrl = await generateQuizImage(quiz.question, topic, ageGroup);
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
      
      const stories = await generateStories(topic, ageGroup, 2);
      
      // Generate images for each story
      const storiesWithImages = await Promise.all(
        stories.map(async (story, index) => {
          const imageUrl = await generateStoryImage(story.title, topic, ageGroup);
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
      
      const gameData = await generateGame(topic, ageGroup);
      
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
