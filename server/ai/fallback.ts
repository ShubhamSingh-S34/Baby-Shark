// Fallback content when AI APIs are unavailable
import type { CueCardContent, QuizContent, StoryContent, GameContent } from "./openai";

const topicTemplates = {
  animals: {
    cueCards: [
      { title: "Lion", description: "Lions are big cats that live in groups called prides. They have big manes and loud roars!" },
      { title: "Elephant", description: "Elephants are the biggest land animals. They have long trunks and never forget!" },
      { title: "Penguin", description: "Penguins are birds that can't fly but are great swimmers. They waddle on ice!" },
      { title: "Dolphin", description: "Dolphins are smart ocean animals. They love to jump and play in the waves!" },
      { title: "Giraffe", description: "Giraffes have very long necks to reach tall trees. They are the tallest animals!" },
      { title: "Butterfly", description: "Butterflies have colorful wings. They start as caterpillars and transform!" },
      { title: "Rabbit", description: "Rabbits hop around and have long ears. They love eating carrots and lettuce!" },
      { title: "Monkey", description: "Monkeys swing from trees and are very playful. They love eating bananas!" },
      { title: "Bear", description: "Bears are big and furry. They sleep all winter in cozy caves!" },
      { title: "Owl", description: "Owls can turn their heads almost all the way around. They hunt at night!" },
      { title: "Frog", description: "Frogs jump high and say 'ribbit'. They start as tadpoles in the water!" },
      { title: "Dog", description: "Dogs are loyal friends who love to play. They wag their tails when happy!" },
      { title: "Cat", description: "Cats are soft and purr when happy. They love to nap in sunny spots!" },
      { title: "Horse", description: "Horses are strong and fast. They love to run in open fields!" },
      { title: "Bee", description: "Bees make honey and help flowers grow. They buzz as they fly!" },
    ],
    quizzes: [
      { question: "What sound does a lion make?", options: ["Meow", "Bark", "Roar", "Moo"], correctAnswer: 2 },
      { question: "Which animal has a long trunk?", options: ["Giraffe", "Elephant", "Bear", "Horse"], correctAnswer: 1 },
      { question: "What do rabbits love to eat?", options: ["Pizza", "Carrots", "Ice cream", "Candy"], correctAnswer: 1 },
      { question: "Which animal loves bananas?", options: ["Lion", "Penguin", "Monkey", "Owl"], correctAnswer: 2 },
    ],
    stories: [
      { title: "Leo the Friendly Lion", content: "Once upon a time, there was a friendly lion named Leo. Leo loved making new friends in the jungle. One day, he met a little bird who was lost. Leo helped the bird find its family and they became best friends forever!" },
      { title: "Ellie the Elephant's Adventure", content: "Ellie was a young elephant who loved exploring. One sunny day, she discovered a beautiful waterfall. She splashed and played, then brought all her friends to enjoy the cool water together!" },
    ],
    game: {
      title: "Match the Animals",
      items: [
        { id: "1", content: "Lion", matchId: "a" },
        { id: "a", content: "Roar!", matchId: "1" },
        { id: "2", content: "Dog", matchId: "b" },
        { id: "b", content: "Woof!", matchId: "2" },
        { id: "3", content: "Cat", matchId: "c" },
        { id: "c", content: "Meow!", matchId: "3" },
        { id: "4", content: "Cow", matchId: "d" },
        { id: "d", content: "Moo!", matchId: "4" },
      ],
    },
  },
  space: {
    cueCards: [
      { title: "Sun", description: "The Sun is a big bright star that gives us light and warmth every day!" },
      { title: "Moon", description: "The Moon shines at night. It changes shape from full to crescent!" },
      { title: "Earth", description: "Earth is our home planet. It's blue and green with land and water!" },
      { title: "Mars", description: "Mars is the red planet. Scientists think there might have been water there!" },
      { title: "Stars", description: "Stars twinkle in the night sky. They are far away suns!" },
      { title: "Rocket", description: "Rockets fly to space carrying astronauts on exciting adventures!" },
      { title: "Astronaut", description: "Astronauts wear special suits and explore space. They float in zero gravity!" },
      { title: "Saturn", description: "Saturn has beautiful rings made of ice and rock. It's a gas giant!" },
      { title: "Jupiter", description: "Jupiter is the biggest planet. It has a giant red spot that's a storm!" },
      { title: "Comet", description: "Comets are icy space rocks with long tails. They zoom through space!" },
      { title: "Galaxy", description: "Galaxies are groups of billions of stars. We live in the Milky Way!" },
      { title: "Venus", description: "Venus is the hottest planet. It's covered in thick clouds!" },
      { title: "Meteor", description: "Meteors are shooting stars that light up the night sky!" },
      { title: "Telescope", description: "Telescopes help us see far into space. We can spot planets and stars!" },
      { title: "Space Station", description: "The Space Station floats above Earth. Astronauts live there!" },
    ],
    quizzes: [
      { question: "What gives us light during the day?", options: ["Moon", "Sun", "Stars", "Mars"], correctAnswer: 1 },
      { question: "What color is Mars known as?", options: ["Blue planet", "Green planet", "Red planet", "Yellow planet"], correctAnswer: 2 },
      { question: "What do astronauts wear in space?", options: ["T-shirt", "Space suit", "Pajamas", "Swimsuit"], correctAnswer: 1 },
      { question: "Which planet has rings?", options: ["Earth", "Mars", "Jupiter", "Saturn"], correctAnswer: 3 },
    ],
    stories: [
      { title: "Stella's Space Adventure", content: "Stella was a brave astronaut who dreamed of visiting the stars. One day, she flew her rocket to the Moon and discovered a sparkling moon rock. She brought it back to share with everyone on Earth!" },
      { title: "The Friendly Alien", content: "On a distant planet, there lived a friendly alien named Zip. Zip loved learning about Earth and made friends with astronauts who visited. Together they explored the galaxy and had amazing adventures!" },
    ],
    game: {
      title: "Space Matching",
      items: [
        { id: "1", content: "Sun", matchId: "a" },
        { id: "a", content: "Gives us light", matchId: "1" },
        { id: "2", content: "Moon", matchId: "b" },
        { id: "b", content: "Shines at night", matchId: "2" },
        { id: "3", content: "Rocket", matchId: "c" },
        { id: "c", content: "Flies to space", matchId: "3" },
        { id: "4", content: "Star", matchId: "d" },
        { id: "d", content: "Twinkles", matchId: "4" },
      ],
    },
  },
  // Add other topics with similar structure
  nature: {
    cueCards: Array.from({ length: 15 }, (_, i) => ({ 
      title: `Nature ${i + 1}`, 
      description: "Explore the wonders of nature around us!" 
    })),
    quizzes: [
      { question: "What do trees need to grow?", options: ["Candy", "Sunlight & Water", "Toys", "TV"], correctAnswer: 1 },
      { question: "What season comes after winter?", options: ["Fall", "Summer", "Spring", "Winter"], correctAnswer: 2 },
      { question: "What do bees make?", options: ["Milk", "Honey", "Bread", "Juice"], correctAnswer: 1 },
      { question: "Where do fish live?", options: ["Trees", "Sky", "Water", "Desert"], correctAnswer: 2 },
    ],
    stories: [
      { title: "The Magic Tree", content: "There was a special tree in the forest that changed colors with the seasons. Children loved to visit and learn about nature's beautiful cycles!" },
      { title: "River's Journey", content: "Follow a happy river as it travels from the mountains to the ocean, meeting friendly animals along the way!" },
    ],
    game: {
      title: "Nature Match",
      items: [
        { id: "1", content: "Tree", matchId: "a" },
        { id: "a", content: "Gives us oxygen", matchId: "1" },
        { id: "2", content: "Flower", matchId: "b" },
        { id: "b", content: "Smells nice", matchId: "2" },
        { id: "3", content: "Rain", matchId: "c" },
        { id: "c", content: "Waters plants", matchId: "3" },
        { id: "4", content: "Sun", matchId: "d" },
        { id: "d", content: "Gives warmth", matchId: "4" },
      ],
    },
  },
  colors: {
    cueCards: Array.from({ length: 15 }, (_, i) => ({ 
      title: `Color ${i + 1}`, 
      description: "Learn about beautiful colors!" 
    })),
    quizzes: [
      { question: "What color is the sky?", options: ["Green", "Blue", "Red", "Yellow"], correctAnswer: 1 },
      { question: "What color is grass?", options: ["Blue", "Red", "Green", "Purple"], correctAnswer: 2 },
      { question: "What do you get when you mix red and blue?", options: ["Green", "Orange", "Purple", "Brown"], correctAnswer: 2 },
      { question: "What color is a banana?", options: ["Yellow", "Blue", "Red", "Green"], correctAnswer: 0 },
    ],
    stories: [
      { title: "Rainbow's Gift", content: "After the rain, a beautiful rainbow appeared. Each color had a special story to tell about making the world bright and happy!" },
      { title: "The Color Mixer", content: "A young artist discovered that mixing colors creates new ones. Red and yellow make orange - what a wonderful surprise!" },
    ],
    game: {
      title: "Color Match",
      items: [
        { id: "1", content: "Red", matchId: "a" },
        { id: "a", content: "Apple", matchId: "1" },
        { id: "2", content: "Blue", matchId: "b" },
        { id: "b", content: "Ocean", matchId: "2" },
        { id: "3", content: "Yellow", matchId: "c" },
        { id: "c", content: "Sun", matchId: "3" },
        { id: "4", content: "Green", matchId: "d" },
        { id: "d", content: "Grass", matchId: "4" },
      ],
    },
  },
  numbers: {
    cueCards: Array.from({ length: 15 }, (_, i) => ({ 
      title: `Number ${i + 1}`, 
      description: "Learn to count and have fun with numbers!" 
    })),
    quizzes: [
      { question: "What comes after 2?", options: ["1", "3", "5", "10"], correctAnswer: 1 },
      { question: "How many fingers on one hand?", options: ["3", "5", "7", "10"], correctAnswer: 1 },
      { question: "What is 1 + 1?", options: ["1", "2", "3", "4"], correctAnswer: 1 },
      { question: "Which is bigger: 5 or 3?", options: ["3", "5", "Same", "Neither"], correctAnswer: 1 },
    ],
    stories: [
      { title: "Counting Stars", content: "Every night, Sam counted the stars. One star, two stars, three stars! Learning numbers was so much fun!" },
      { title: "The Number Friends", content: "Numbers lived together in harmony. When they joined hands (1 + 2), they made 3. Numbers love working together!" },
    ],
    game: {
      title: "Number Match",
      items: [
        { id: "1", content: "1", matchId: "a" },
        { id: "a", content: "One", matchId: "1" },
        { id: "2", content: "2", matchId: "b" },
        { id: "b", content: "Two", matchId: "2" },
        { id: "3", content: "3", matchId: "c" },
        { id: "c", content: "Three", matchId: "3" },
        { id: "4", content: "5", matchId: "d" },
        { id: "d", content: "Five", matchId: "4" },
      ],
    },
  },
  music: {
    cueCards: Array.from({ length: 15 }, (_, i) => ({ 
      title: `Music ${i + 1}`, 
      description: "Discover the joy of music and sounds!" 
    })),
    quizzes: [
      { question: "What instrument has black and white keys?", options: ["Drum", "Piano", "Guitar", "Flute"], correctAnswer: 1 },
      { question: "What do we use to hear music?", options: ["Eyes", "Ears", "Nose", "Hands"], correctAnswer: 1 },
      { question: "Which is a string instrument?", options: ["Drum", "Piano", "Guitar", "Trumpet"], correctAnswer: 2 },
      { question: "What sound does a drum make?", options: ["Ding", "Boom", "Toot", "Strum"], correctAnswer: 1 },
    ],
    stories: [
      { title: "Melody's First Concert", content: "Melody loved music so much she started a band with her friends. They played drums, guitar, and sang together!" },
      { title: "The Musical Forest", content: "In a magical forest, trees made music when the wind blew. Birds sang along creating the most beautiful symphony!" },
    ],
    game: {
      title: "Music Match",
      items: [
        { id: "1", content: "Piano", matchId: "a" },
        { id: "a", content: "Keys", matchId: "1" },
        { id: "2", content: "Drum", matchId: "b" },
        { id: "b", content: "Beat", matchId: "2" },
        { id: "3", content: "Guitar", matchId: "c" },
        { id: "c", content: "Strings", matchId: "3" },
        { id: "4", content: "Flute", matchId: "d" },
        { id: "d", content: "Blow", matchId: "4" },
      ],
    },
  },
};

function generateGenericCueCards(topic: string): CueCardContent[] {
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);
  return Array.from({ length: 15 }, (_, i) => ({
    title: `${topicCapitalized} Fact ${i + 1}`,
    description: `Learn interesting facts about ${topic}! There's so much to discover and explore about ${topic}.`
  }));
}

function generateGenericQuizzes(topic: string): QuizContent[] {
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);
  return [
    { question: `What is something related to ${topic}?`, options: ["Option A", "Option B", "Option C", "Option D"], correctAnswer: 0 },
    { question: `What do you know about ${topic}?`, options: ["Fact 1", "Fact 2", "Fact 3", "Fact 4"], correctAnswer: 1 },
    { question: `Which is true about ${topic}?`, options: ["Choice 1", "Choice 2", "Choice 3", "Choice 4"], correctAnswer: 2 },
    { question: `Can you identify this about ${topic}?`, options: ["Answer A", "Answer B", "Answer C", "Answer D"], correctAnswer: 3 },
  ];
}

function generateGenericStories(topic: string): StoryContent[] {
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);
  return [
    { 
      title: `The Adventure of ${topicCapitalized}`, 
      content: `Once upon a time, there was a wonderful world of ${topic}. Every day brought new discoveries and exciting adventures. Children loved learning about ${topic} because it was so fascinating and fun!` 
    },
    { 
      title: `Discovering ${topicCapitalized}`, 
      content: `In a land far away, people studied and explored ${topic}. They found amazing things and shared their knowledge with everyone. Learning about ${topic} made the world a brighter place!` 
    },
  ];
}

function generateGenericGame(topic: string): GameContent {
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);
  return {
    title: `${topicCapitalized} Matching Game`,
    items: [
      { id: "1", content: `${topicCapitalized} Item 1`, matchId: "a" },
      { id: "a", content: "Match 1", matchId: "1" },
      { id: "2", content: `${topicCapitalized} Item 2`, matchId: "b" },
      { id: "b", content: "Match 2", matchId: "2" },
      { id: "3", content: `${topicCapitalized} Item 3`, matchId: "c" },
      { id: "c", content: "Match 3", matchId: "3" },
      { id: "4", content: `${topicCapitalized} Item 4`, matchId: "d" },
      { id: "d", content: "Match 4", matchId: "4" },
    ],
  };
}

export function getFallbackCueCards(topic: string): CueCardContent[] {
  const normalized = topic.toLowerCase();
  return topicTemplates[normalized as keyof typeof topicTemplates]?.cueCards || generateGenericCueCards(topic);
}

export function getFallbackQuizzes(topic: string): QuizContent[] {
  const normalized = topic.toLowerCase();
  return topicTemplates[normalized as keyof typeof topicTemplates]?.quizzes || generateGenericQuizzes(topic);
}

export function getFallbackStories(topic: string): StoryContent[] {
  const normalized = topic.toLowerCase();
  return topicTemplates[normalized as keyof typeof topicTemplates]?.stories || generateGenericStories(topic);
}

export function getFallbackGame(topic: string): GameContent {
  const normalized = topic.toLowerCase();
  return topicTemplates[normalized as keyof typeof topicTemplates]?.game || generateGenericGame(topic);
}
