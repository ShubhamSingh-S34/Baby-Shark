// Fallback content when AI APIs are unavailable - Age-specific content
import type { CueCardContent, QuizContent, StoryContent, GameContent } from "./openai";

// Age-specific topic templates
const ageSpecificTemplates = {
  "2-4": {
    space: {
      cueCards: [
        { title: "Sun", description: "The Sun is big and bright!" },
        { title: "Moon", description: "The Moon shines at night!" },
        { title: "Stars", description: "Stars twinkle in the sky!" },
      ],
      quizzes: [
        { question: "What shines at night?", options: ["Moon", "Sun", "Tree"], correctAnswer: 0 },
        { question: "What twinkles in the sky?", options: ["Star", "Car", "Cloud"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Luna Looks for a Star", content: "Luna the little bunny wanted to catch a twinkling star. She stretched her paw, but the star winked and said, 'I'll shine for you from far away!'" },
      ],
      game: {
        title: "Tap the Glowing Star",
        items: [
          { id: "1", content: "Sun", matchId: "a" },
          { id: "a", content: "Big and bright", matchId: "1" },
          { id: "2", content: "Moon", matchId: "b" },
          { id: "b", content: "Shines at night", matchId: "2" },
        ],
      },
    },
    animals: {
      cueCards: [
        { title: "Cow", description: "The cow says 'Moo!'" },
        { title: "Cat", description: "The cat says 'Meow!'" },
        { title: "Dog", description: "The dog says 'Woof!'" },
      ],
      quizzes: [
        { question: "Which animal says 'Woof'?", options: ["Dog", "Cat", "Fish"], correctAnswer: 0 },
        { question: "What sound does a cow make?", options: ["Moo", "Chirp", "Meow"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Noisy Farm Morning", content: "All the animals woke up and sang together! 'Moo, Meow, Woof!' The farmer smiled and said, 'Good morning, friends!'" },
      ],
      game: {
        title: "Animal Sound Matching",
        items: [
          { id: "1", content: "Dog", matchId: "a" },
          { id: "a", content: "Woof!", matchId: "1" },
          { id: "2", content: "Cat", matchId: "b" },
          { id: "b", content: "Meow!", matchId: "2" },
          { id: "3", content: "Cow", matchId: "c" },
          { id: "c", content: "Moo!", matchId: "3" },
        ],
      },
    },
    dinosaurs: {
      cueCards: [
        { title: "Big Dinosaurs", description: "Dinosaurs were very big!" },
        { title: "Long Necks", description: "Some had long necks!" },
        { title: "Sharp Teeth", description: "Some had sharp teeth!" },
      ],
      quizzes: [
        { question: "Were dinosaurs small or big?", options: ["Big", "Tiny"], correctAnswer: 0 },
        { question: "Which dinosaur had a long neck?", options: ["Brachiosaurus", "Cat"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Tiny the Dino Learns to Roar", content: "Tiny the baby dino wanted to roar like the big ones. He practiced every day and finally went 'ROAAAR!' so loud the forest laughed!" },
      ],
      game: {
        title: "Find the Dinosaur",
        items: [
          { id: "1", content: "Big Dino", matchId: "a" },
          { id: "a", content: "Very big", matchId: "1" },
          { id: "2", content: "Long Neck", matchId: "b" },
          { id: "b", content: "Tall neck", matchId: "2" },
        ],
      },
    },
    colors: {
      cueCards: [
        { title: "Blue Sky", description: "The sky is blue!" },
        { title: "Yellow Sun", description: "The sun is yellow!" },
        { title: "Green Grass", description: "Grass is green!" },
      ],
      quizzes: [
        { question: "What color is the sun?", options: ["Yellow", "Pink", "Black"], correctAnswer: 0 },
        { question: "What color is the sky?", options: ["Blue", "Orange", "White"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Milo's Rainbow", content: "Milo the mouse painted a rainbow — red, orange, yellow, green, blue, and purple! 'Now my sky is happy!' he said." },
      ],
      game: {
        title: "Color Match",
        items: [
          { id: "1", content: "Sun", matchId: "a" },
          { id: "a", content: "Yellow", matchId: "1" },
          { id: "2", content: "Sky", matchId: "b" },
          { id: "b", content: "Blue", matchId: "2" },
          { id: "3", content: "Grass", matchId: "c" },
          { id: "c", content: "Green", matchId: "3" },
        ],
      },
    },
    numbers: {
      cueCards: [
        { title: "1 Apple", description: "1 apple" },
        { title: "2 Balloons", description: "2 balloons" },
        { title: "3 Stars", description: "3 stars" },
      ],
      quizzes: [
        { question: "How many balloons are there?", options: ["2", "3", "1"], correctAnswer: 0 },
        { question: "What comes after 2?", options: ["3", "1", "5"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Tara Counts Her Toys", content: "Tara counts one teddy, two cars, three blocks — 'Wow! Counting is fun!'" },
      ],
      game: {
        title: "Count and Match",
        items: [
          { id: "1", content: "1", matchId: "a" },
          { id: "a", content: "One", matchId: "1" },
          { id: "2", content: "2", matchId: "b" },
          { id: "b", content: "Two", matchId: "2" },
        ],
      },
    },
    india: {
      cueCards: [
        { title: "Flag Colors", description: "India's flag has 3 colors!" },
        { title: "Peacock", description: "The peacock is India's national bird!" },
        { title: "Tiger", description: "The tiger is India's national animal!" },
      ],
      quizzes: [
        { question: "How many colors does India's flag have?", options: ["3", "4", "2"], correctAnswer: 0 },
        { question: "What is India's national animal?", options: ["Tiger", "Elephant", "Dog"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Mini Visits the Parade", content: "Mini clapped as the tricolor flag waved high. 'Happy India Day!' she cheered." },
      ],
      game: {
        title: "Flag Color Fill",
        items: [
          { id: "1", content: "Flag", matchId: "a" },
          { id: "a", content: "3 colors", matchId: "1" },
          { id: "2", content: "Tiger", matchId: "b" },
          { id: "b", content: "National animal", matchId: "2" },
        ],
      },
    },
    music: {
      cueCards: [
        { title: "Drums", description: "Drums go boom boom!" },
        { title: "Guitars", description: "Guitars strum!" },
        { title: "Bells", description: "Bells ring!" },
      ],
      quizzes: [
        { question: "Which one goes 'boom'?", options: ["Drum", "Bell", "Piano"], correctAnswer: 0 },
        { question: "Which instrument has strings?", options: ["Guitar", "Drum", "Flute"], correctAnswer: 0 },
      ],
      stories: [
        { title: "The Band Parade", content: "Tia and her friends made music — drum, bell, and flute! The birds danced to their tune." },
      ],
      game: {
        title: "Tap the Instrument",
        items: [
          { id: "1", content: "Drum", matchId: "a" },
          { id: "a", content: "Boom", matchId: "1" },
          { id: "2", content: "Bell", matchId: "b" },
          { id: "b", content: "Ring", matchId: "2" },
        ],
      },
    },
    ocean: {
      cueCards: [
        { title: "Fish", description: "Fish swim in the ocean!" },
        { title: "Whales", description: "Whales are very big!" },
        { title: "Crabs", description: "Crabs have claws!" },
      ],
      quizzes: [
        { question: "What animal swims in the sea?", options: ["Fish", "Dog", "Cat"], correctAnswer: 0 },
        { question: "What has claws?", options: ["Crab", "Bird", "Fish"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Bubbles the Fish", content: "Bubbles blew tiny bubbles and giggled as they floated up, up, up!" },
      ],
      game: {
        title: "Pop the Bubbles",
        items: [
          { id: "1", content: "Fish", matchId: "a" },
          { id: "a", content: "Swims", matchId: "1" },
          { id: "2", content: "Crab", matchId: "b" },
          { id: "b", content: "Claws", matchId: "2" },
        ],
      },
    },
    food: {
      cueCards: [
        { title: "Red Apple", description: "Apples are red!" },
        { title: "Yellow Banana", description: "Bananas are yellow!" },
        { title: "White Milk", description: "Milk is white!" },
      ],
      quizzes: [
        { question: "What color is a banana?", options: ["Yellow", "Green", "Blue"], correctAnswer: 0 },
        { question: "What do we drink?", options: ["Milk", "Apple", "Bread"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Mia's Fruit Picnic", content: "Mia packed apples, bananas, and milk. 'Yum!' she said, sharing with her teddy." },
      ],
      game: {
        title: "Food Match",
        items: [
          { id: "1", content: "Apple", matchId: "a" },
          { id: "a", content: "Red", matchId: "1" },
          { id: "2", content: "Banana", matchId: "b" },
          { id: "b", content: "Yellow", matchId: "2" },
        ],
      },
    },
    alphabets: {
      cueCards: [
        { title: "A for Apple", description: "A for Apple" },
        { title: "B for Ball", description: "B for Ball" },
        { title: "C for Cat", description: "C for Cat" },
      ],
      quizzes: [
        { question: "What comes after A?", options: ["B", "D", "E"], correctAnswer: 0 },
        { question: "C is for...?", options: ["Cat", "Banana", "Dog"], correctAnswer: 0 },
      ],
      stories: [
        { title: "A, B, C Adventure", content: "The letters danced — A rolled like an apple, B bounced like a ball, C chased a cat!" },
      ],
      game: {
        title: "Alphabet Match",
        items: [
          { id: "1", content: "A", matchId: "a" },
          { id: "a", content: "Apple", matchId: "1" },
          { id: "2", content: "B", matchId: "b" },
          { id: "b", content: "Ball", matchId: "2" },
        ],
      },
    },
  },
  "4-6": {
    space: {
      cueCards: [
        { title: "Solar System", description: "The Sun is the center of our Solar System." },
        { title: "Moon Shapes", description: "The Moon changes shape — full, half, or crescent!" },
        { title: "Earth", description: "Earth is a round planet where we all live." },
      ],
      quizzes: [
        { question: "What is at the center of our Solar System?", options: ["Sun", "Moon", "Earth"], correctAnswer: 0 },
        { question: "Which planet do we live on?", options: ["Mars", "Earth", "Jupiter"], correctAnswer: 1 },
        { question: "What shape is Earth?", options: ["Round", "Square", "Flat"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Zara's Rocket Ride", content: "Zara built a paper rocket and dreamed of flying past stars and planets. She waved to the Moon and said, 'I'll visit you one day!'" },
      ],
      game: {
        title: "Planet Order Game",
        items: [
          { id: "1", content: "Sun", matchId: "a" },
          { id: "a", content: "Center of Solar System", matchId: "1" },
          { id: "2", content: "Earth", matchId: "b" },
          { id: "b", content: "Our home planet", matchId: "2" },
          { id: "3", content: "Moon", matchId: "c" },
          { id: "c", content: "Changes shape", matchId: "3" },
        ],
      },
    },
    animals: {
      cueCards: [
        { title: "Lions", description: "Lions are called the kings of the jungle." },
        { title: "Elephants", description: "Elephants use their trunks to drink water." },
        { title: "Penguins", description: "Penguins can't fly, but they can swim fast!" },
      ],
      quizzes: [
        { question: "Which animal is called the king of the jungle?", options: ["Lion", "Tiger", "Dog"], correctAnswer: 0 },
        { question: "What do elephants use to drink?", options: ["Trunk", "Tail", "Ears"], correctAnswer: 0 },
        { question: "Can penguins fly?", options: ["Yes", "No"], correctAnswer: 1 },
      ],
      stories: [
        { title: "Ellie's Big Splash", content: "Ellie the elephant wanted to help everyone cool off. She sprayed water from her trunk and laughed with her friends in the jungle pond!" },
      ],
      game: {
        title: "Animal Habitat Match",
        items: [
          { id: "1", content: "Lion", matchId: "a" },
          { id: "a", content: "Lives in jungle", matchId: "1" },
          { id: "2", content: "Penguin", matchId: "b" },
          { id: "b", content: "Lives on ice", matchId: "2" },
          { id: "3", content: "Elephant", matchId: "c" },
          { id: "c", content: "Uses trunk to drink", matchId: "3" },
        ],
      },
    },
    dinosaurs: {
      cueCards: [
        { title: "T-Rex", description: "The T-Rex had very sharp teeth!" },
        { title: "Triceratops", description: "The Triceratops had three horns on its head." },
        { title: "Ancient Times", description: "Dinosaurs lived millions of years ago." },
      ],
      quizzes: [
        { question: "How many horns did a Triceratops have?", options: ["Three", "One", "Five"], correctAnswer: 0 },
        { question: "What did T-Rex eat?", options: ["Plants", "Meat", "Fruits"], correctAnswer: 1 },
        { question: "Did dinosaurs live with humans?", options: ["No", "Yes"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Rexy's Lost Egg", content: "Rexy found a shiny egg in the forest and kept it safe until a baby dino hatched — 'You're my new best friend!' he roared softly." },
      ],
      game: {
        title: "Dino Puzzle",
        items: [
          { id: "1", content: "T-Rex", matchId: "a" },
          { id: "a", content: "Sharp teeth", matchId: "1" },
          { id: "2", content: "Triceratops", matchId: "b" },
          { id: "b", content: "Three horns", matchId: "2" },
          { id: "3", content: "Dinosaurs", matchId: "c" },
          { id: "c", content: "Lived long ago", matchId: "3" },
        ],
      },
    },
    colors: {
      cueCards: [
        { title: "Purple Mix", description: "Mixing red and blue makes purple!" },
        { title: "Green Mix", description: "Mixing yellow and blue makes green!" },
        { title: "Rainbow", description: "The rainbow has seven colors." },
      ],
      quizzes: [
        { question: "What color do red and blue make?", options: ["Purple", "Green", "Orange"], correctAnswer: 0 },
        { question: "How many colors are in a rainbow?", options: ["7", "5", "3"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Nia's Paint Party", content: "Nia mixed colors with her friends. Red and blue made purple, yellow and blue made green — soon the floor looked like a rainbow!" },
      ],
      game: {
        title: "Color Mixer Game",
        items: [
          { id: "1", content: "Red + Blue", matchId: "a" },
          { id: "a", content: "Purple", matchId: "1" },
          { id: "2", content: "Yellow + Blue", matchId: "b" },
          { id: "b", content: "Green", matchId: "2" },
          { id: "3", content: "Rainbow", matchId: "c" },
          { id: "c", content: "Seven colors", matchId: "3" },
        ],
      },
    },
    numbers: {
      cueCards: [
        { title: "Addition", description: "5 + 3 = 8" },
        { title: "Counting", description: "Numbers help us count things we see." },
        { title: "Ten", description: "10 is one more than 9!" },
      ],
      quizzes: [
        { question: "What is 4 + 1?", options: ["5", "6", "3"], correctAnswer: 0 },
        { question: "What number comes before 10?", options: ["9", "11", "7"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Milo and the Missing Marble", content: "Milo counted all his marbles: one, two, three… but one was missing! He found it rolling under the table — 'That makes ten!'" },
      ],
      game: {
        title: "Number Balloons",
        items: [
          { id: "1", content: "4 + 1", matchId: "a" },
          { id: "a", content: "5", matchId: "1" },
          { id: "2", content: "Before 10", matchId: "b" },
          { id: "b", content: "9", matchId: "2" },
          { id: "3", content: "5 + 3", matchId: "c" },
          { id: "c", content: "8", matchId: "3" },
        ],
      },
    },
    india: {
      cueCards: [
        { title: "Taj Mahal", description: "The Taj Mahal is made of white marble." },
        { title: "Indian Flag", description: "The Indian flag has saffron, white, and green colors." },
        { title: "Festivals", description: "India has many festivals like Diwali and Holi!" },
      ],
      quizzes: [
        { question: "What is the color at the top of the Indian flag?", options: ["Saffron", "Blue", "Green"], correctAnswer: 0 },
        { question: "What is the Taj Mahal made of?", options: ["Marble", "Wood", "Stone"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Ayaan's First Kite Festival", content: "Ayaan flew a colorful kite in the sky on Makar Sankranti. 'Higher!' he shouted as the wind helped him soar!" },
      ],
      game: {
        title: "Festival Match Game",
        items: [
          { id: "1", content: "Taj Mahal", matchId: "a" },
          { id: "a", content: "White marble", matchId: "1" },
          { id: "2", content: "Flag top color", matchId: "b" },
          { id: "b", content: "Saffron", matchId: "2" },
          { id: "3", content: "Festival", matchId: "c" },
          { id: "c", content: "Diwali", matchId: "3" },
        ],
      },
    },
    music: {
      cueCards: [
        { title: "Piano", description: "A piano has black and white keys." },
        { title: "Drum", description: "A drum makes a beat when you tap it." },
        { title: "Music Speed", description: "Music can be slow or fast!" },
      ],
      quizzes: [
        { question: "What color are piano keys?", options: ["Black & White", "Red", "Green"], correctAnswer: 0 },
        { question: "Which instrument do you hit to play?", options: ["Drum", "Flute", "Violin"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Maya's Music Box", content: "Maya opened her toy box, and every toy made a sound! She made a band with her friends and danced all day." },
      ],
      game: {
        title: "Sound Match",
        items: [
          { id: "1", content: "Piano", matchId: "a" },
          { id: "a", content: "Black & white keys", matchId: "1" },
          { id: "2", content: "Drum", matchId: "b" },
          { id: "b", content: "Hit to play", matchId: "2" },
          { id: "3", content: "Music", matchId: "c" },
          { id: "c", content: "Can be fast or slow", matchId: "3" },
        ],
      },
    },
    ocean: {
      cueCards: [
        { title: "Dolphins", description: "Dolphins are friendly and smart!" },
        { title: "Octopuses", description: "Octopuses have eight arms." },
        { title: "Coral Reefs", description: "Coral reefs are homes for tiny fish." },
      ],
      quizzes: [
        { question: "How many arms does an octopus have?", options: ["8", "4", "2"], correctAnswer: 0 },
        { question: "What do dolphins love to do?", options: ["Swim", "Fly", "Climb"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Ollie the Octopus Learns to Share", content: "Ollie had eight shiny shells but shared them with fish friends. 'Sharing makes my ocean brighter!' he smiled." },
      ],
      game: {
        title: "Underwater Maze",
        items: [
          { id: "1", content: "Dolphin", matchId: "a" },
          { id: "a", content: "Friendly and smart", matchId: "1" },
          { id: "2", content: "Octopus", matchId: "b" },
          { id: "b", content: "Eight arms", matchId: "2" },
          { id: "3", content: "Coral reef", matchId: "c" },
          { id: "c", content: "Home for fish", matchId: "3" },
        ],
      },
    },
    food: {
      cueCards: [
        { title: "Healthy Food", description: "Fruits and vegetables keep us healthy." },
        { title: "Milk & Cheese", description: "Milk and cheese come from cows." },
        { title: "Sweets", description: "Too many sweets can hurt your teeth!" },
      ],
      quizzes: [
        { question: "Where does milk come from?", options: ["Cow", "Tree", "Cloud"], correctAnswer: 0 },
        { question: "Should we eat too many sweets?", options: ["No", "Yes"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Ria's Lunchbox Surprise", content: "Ria found rainbow veggies in her lunch — carrots, peas, tomatoes! 'Colors taste yummy!' she giggled." },
      ],
      game: {
        title: "Healthy Plate Game",
        items: [
          { id: "1", content: "Vegetables", matchId: "a" },
          { id: "a", content: "Keep us healthy", matchId: "1" },
          { id: "2", content: "Milk", matchId: "b" },
          { id: "b", content: "From cows", matchId: "2" },
          { id: "3", content: "Sweets", matchId: "c" },
          { id: "c", content: "Not too many", matchId: "3" },
        ],
      },
    },
    alphabets: {
      cueCards: [
        { title: "D for Dog", description: "D is for Dog" },
        { title: "E for Elephant", description: "E is for Elephant" },
        { title: "F for Fish", description: "F is for Fish" },
      ],
      quizzes: [
        { question: "What comes after E?", options: ["F", "D", "H"], correctAnswer: 0 },
        { question: "F is for...?", options: ["Fish", "Cat", "Banana"], correctAnswer: 0 },
      ],
      stories: [
        { title: "The Dancing Letters", content: "The letters D, E, and F joined a dance — 'We'll help kids learn us by heart!' they sang." },
      ],
      game: {
        title: "Alphabet Catch",
        items: [
          { id: "1", content: "D", matchId: "a" },
          { id: "a", content: "Dog", matchId: "1" },
          { id: "2", content: "E", matchId: "b" },
          { id: "b", content: "Elephant", matchId: "2" },
          { id: "3", content: "F", matchId: "c" },
          { id: "c", content: "Fish", matchId: "3" },
        ],
      },
    },
  },
  "6-8": {
    space: {
      cueCards: [
        { title: "Earth's Orbit", description: "Earth moves around the Sun once every year — that's what makes seasons!" },
        { title: "Moon's Light", description: "The Moon doesn't shine by itself; it reflects the Sun's light." },
        { title: "Jupiter", description: "Jupiter is the biggest planet in our Solar System!" },
      ],
      quizzes: [
        { question: "What makes the Moon shine?", options: ["It reflects sunlight", "It glows", "It's on fire"], correctAnswer: 0 },
        { question: "How many days does Earth take to go around the Sun?", options: ["365", "30", "100"], correctAnswer: 0 },
        { question: "Which planet is the biggest?", options: ["Jupiter", "Mars", "Venus"], correctAnswer: 0 },
      ],
      stories: [
        { title: "The Star That Got Lost", content: "Stella the little star wandered too far and got lost in space. With help from the planets, she found her way home — learning that every star has its own special place in the sky." },
      ],
      game: {
        title: "Build the Solar System",
        items: [
          { id: "1", content: "Earth's orbit", matchId: "a" },
          { id: "a", content: "Makes seasons", matchId: "1" },
          { id: "2", content: "Moon", matchId: "b" },
          { id: "b", content: "Reflects sunlight", matchId: "2" },
          { id: "3", content: "Jupiter", matchId: "c" },
          { id: "c", content: "Biggest planet", matchId: "3" },
          { id: "4", content: "Year", matchId: "d" },
          { id: "d", content: "365 days", matchId: "4" },
        ],
      },
    },
    animals: {
      cueCards: [
        { title: "Cheetahs", description: "Cheetahs are the fastest land animals — they can run up to 100 km/h!" },
        { title: "Owls", description: "Owls can turn their heads almost all the way around." },
        { title: "Camels", description: "Camels store fat, not water, in their humps!" },
      ],
      quizzes: [
        { question: "What do camels store in their humps?", options: ["Fat", "Water", "Air"], correctAnswer: 0 },
        { question: "Which animal can run the fastest?", options: ["Cheetah", "Lion", "Dog"], correctAnswer: 0 },
        { question: "True or False: Owls can see in the dark.", options: ["True", "False"], correctAnswer: 0 },
      ],
      stories: [
        { title: "The Jungle Talent Show", content: "Every animal showed its special skill: the cheetah ran fast, the owl spotted everything, and the elephant played trumpet tunes. The jungle roared with applause!" },
      ],
      game: {
        title: "Animal Detective",
        items: [
          { id: "1", content: "Cheetah", matchId: "a" },
          { id: "a", content: "Fastest land animal, 100 km/h", matchId: "1" },
          { id: "2", content: "Owl", matchId: "b" },
          { id: "b", content: "Turns head all the way around", matchId: "2" },
          { id: "3", content: "Camel", matchId: "c" },
          { id: "c", content: "Stores fat in humps", matchId: "3" },
          { id: "4", content: "Night vision", matchId: "d" },
          { id: "d", content: "Owls can see in dark", matchId: "4" },
        ],
      },
    },
    dinosaurs: {
      cueCards: [
        { title: "Stegosaurus", description: "The Stegosaurus had plates on its back to protect itself." },
        { title: "Diet Types", description: "Some dinosaurs were plant-eaters, others were meat-eaters." },
        { title: "Fossils", description: "Fossils are what help scientists learn about dinosaurs." },
      ],
      quizzes: [
        { question: "What did the Stegosaurus have on its back?", options: ["Plates", "Feathers", "Wings"], correctAnswer: 0 },
        { question: "What do fossils tell us about?", options: ["Dinosaurs", "Cars", "Trees"], correctAnswer: 0 },
        { question: "Which dino was a meat-eater?", options: ["T-Rex", "Triceratops", "Brontosaurus"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Dino Museum Mystery", content: "Maya finds a broken fossil in the museum. She carefully fits the pieces together and discovers it's from a Stegosaurus tail!" },
      ],
      game: {
        title: "Fossil Builder",
        items: [
          { id: "1", content: "Stegosaurus", matchId: "a" },
          { id: "a", content: "Had plates on back for protection", matchId: "1" },
          { id: "2", content: "T-Rex", matchId: "b" },
          { id: "b", content: "Meat-eater with sharp teeth", matchId: "2" },
          { id: "3", content: "Fossils", matchId: "c" },
          { id: "c", content: "Help scientists learn about dinos", matchId: "3" },
          { id: "4", content: "Plant-eaters", matchId: "d" },
          { id: "d", content: "Triceratops and Brontosaurus", matchId: "4" },
        ],
      },
    },
    colors: {
      cueCards: [
        { title: "Orange Mix", description: "Mixing red and yellow makes orange!" },
        { title: "Light Colors", description: "Black absorbs all colors of light, white reflects them all." },
        { title: "Color Wheel", description: "Artists use the color wheel to mix and create new shades." },
      ],
      quizzes: [
        { question: "What colors make orange?", options: ["Red + Yellow", "Blue + Green", "Red + Blue"], correctAnswer: 0 },
        { question: "Which color absorbs light?", options: ["Black", "White", "Pink"], correctAnswer: 0 },
      ],
      stories: [
        { title: "The Painter Cloud", content: "A cloud loved painting sunsets. One day, it ran out of colors, so the Sun shared its light — together they painted the sky!" },
      ],
      game: {
        title: "Color Wheel Spin",
        items: [
          { id: "1", content: "Red + Yellow", matchId: "a" },
          { id: "a", content: "Makes orange", matchId: "1" },
          { id: "2", content: "Black", matchId: "b" },
          { id: "b", content: "Absorbs all light", matchId: "2" },
          { id: "3", content: "White", matchId: "c" },
          { id: "c", content: "Reflects all light", matchId: "3" },
          { id: "4", content: "Color wheel", matchId: "d" },
          { id: "d", content: "Helps mix new shades", matchId: "4" },
        ],
      },
    },
    numbers: {
      cueCards: [
        { title: "Dozen", description: "12 is one dozen — like 12 eggs in a box!" },
        { title: "Odd Numbers", description: "Odd numbers can't be divided evenly by 2." },
        { title: "Backward Math", description: "5 + 7 = 12, and 12 − 7 = 5 — numbers can work backward too!" },
      ],
      quizzes: [
        { question: "What's half of 10?", options: ["5", "6", "8"], correctAnswer: 0 },
        { question: "How many eggs make a dozen?", options: ["12", "10", "8"], correctAnswer: 0 },
        { question: "Which number is odd?", options: ["7", "8", "6"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Nina's Number Party", content: "Nina invited 12 friends. They grouped into twos, threes, and fours — until she realized math could be part of every party!" },
      ],
      game: {
        title: "Math Magic Match",
        items: [
          { id: "1", content: "Half of 10", matchId: "a" },
          { id: "a", content: "5", matchId: "1" },
          { id: "2", content: "One dozen", matchId: "b" },
          { id: "b", content: "12", matchId: "2" },
          { id: "3", content: "Odd number", matchId: "c" },
          { id: "c", content: "7", matchId: "3" },
          { id: "4", content: "5 + 7", matchId: "d" },
          { id: "d", content: "12", matchId: "4" },
        ],
      },
    },
    india: {
      cueCards: [
        { title: "Lotus", description: "India's national flower is the lotus." },
        { title: "Himalayas", description: "The Himalayas are the tallest mountains in India." },
        { title: "Festivals", description: "India is known for festivals like Diwali, Holi, and Eid!" },
      ],
      quizzes: [
        { question: "What is India's national flower?", options: ["Lotus", "Rose", "Lily"], correctAnswer: 0 },
        { question: "Which mountains are the tallest?", options: ["Himalayas", "Alps", "Andes"], correctAnswer: 0 },
        { question: "What festival uses colors?", options: ["Holi", "Diwali", "Pongal"], correctAnswer: 0 },
      ],
      stories: [
        { title: "The Festival Train", content: "Aarav travels by train across India — celebrating Diwali lights in Delhi, Holi colors in Mathura, and Eid sweets in Lucknow." },
      ],
      game: {
        title: "Festival Journey Game",
        items: [
          { id: "1", content: "National flower", matchId: "a" },
          { id: "a", content: "Lotus", matchId: "1" },
          { id: "2", content: "Tallest mountains", matchId: "b" },
          { id: "b", content: "Himalayas", matchId: "2" },
          { id: "3", content: "Color festival", matchId: "c" },
          { id: "c", content: "Holi", matchId: "3" },
          { id: "4", content: "Light festival", matchId: "d" },
          { id: "d", content: "Diwali", matchId: "4" },
        ],
      },
    },
    music: {
      cueCards: [
        { title: "Guitar", description: "A guitar has six strings." },
        { title: "Rhythm", description: "Beats and rhythm make people want to dance!" },
        { title: "Flute", description: "The flute makes music using air." },
      ],
      quizzes: [
        { question: "How many strings does a guitar have?", options: ["6", "5", "8"], correctAnswer: 0 },
        { question: "Which instrument uses air to play?", options: ["Flute", "Drum", "Violin"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Riya's Rhythm Race", content: "Riya's friends played instruments out of sync! She clapped to set the rhythm — and suddenly, the music came alive!" },
      ],
      game: {
        title: "Beat Maker",
        items: [
          { id: "1", content: "Guitar", matchId: "a" },
          { id: "a", content: "Six strings", matchId: "1" },
          { id: "2", content: "Flute", matchId: "b" },
          { id: "b", content: "Uses air to play", matchId: "2" },
          { id: "3", content: "Rhythm", matchId: "c" },
          { id: "c", content: "Makes people dance", matchId: "3" },
          { id: "4", content: "Beat", matchId: "d" },
          { id: "d", content: "Pattern in music", matchId: "4" },
        ],
      },
    },
    ocean: {
      cueCards: [
        { title: "Sharks", description: "Sharks have rows of sharp teeth that keep growing!" },
        { title: "Sea Turtles", description: "Sea turtles can live for more than 100 years." },
        { title: "Coral Reefs", description: "Coral reefs are made of tiny living creatures." },
      ],
      quizzes: [
        { question: "How long can sea turtles live?", options: ["100+ years", "10 years", "50 years"], correctAnswer: 0 },
        { question: "What are coral reefs made of?", options: ["Tiny animals", "Rocks", "Sand"], correctAnswer: 0 },
        { question: "True or False: Sharks never lose their teeth.", options: ["False", "True"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Tara and the Talking Turtle", content: "Tara found a wise turtle who told her about the ocean's secrets — and how every creature plays a part in keeping it clean." },
      ],
      game: {
        title: "Ocean Cleanup Quest",
        items: [
          { id: "1", content: "Sharks", matchId: "a" },
          { id: "a", content: "Rows of growing teeth", matchId: "1" },
          { id: "2", content: "Sea turtles", matchId: "b" },
          { id: "b", content: "Live 100+ years", matchId: "2" },
          { id: "3", content: "Coral reefs", matchId: "c" },
          { id: "c", content: "Made of tiny living creatures", matchId: "3" },
          { id: "4", content: "Ocean protection", matchId: "d" },
          { id: "d", content: "Every creature plays a part", matchId: "4" },
        ],
      },
    },
    food: {
      cueCards: [
        { title: "Vitamin A", description: "Carrots help you see better because they have Vitamin A!" },
        { title: "Healthy Food", description: "Eating fruits and vegetables makes your body strong." },
        { title: "Junk Food", description: "Junk food tastes good but isn't good for your health." },
      ],
      quizzes: [
        { question: "Which vitamin helps your eyes?", options: ["A", "C", "D"], correctAnswer: 0 },
        { question: "What food should we eat more often?", options: ["Fruits & Veggies", "Chips", "Sweets"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Chef Meera's Mystery Meal", content: "Meera made a colorful meal — red tomatoes, green peas, yellow corn! She learned that colors in food mean nutrition." },
      ],
      game: {
        title: "Healthy vs Unhealthy Sorter",
        items: [
          { id: "1", content: "Carrots", matchId: "a" },
          { id: "a", content: "Vitamin A for eyes", matchId: "1" },
          { id: "2", content: "Fruits & vegetables", matchId: "b" },
          { id: "b", content: "Make body strong", matchId: "2" },
          { id: "3", content: "Junk food", matchId: "c" },
          { id: "c", content: "Tastes good, not healthy", matchId: "3" },
          { id: "4", content: "Colorful food", matchId: "d" },
          { id: "d", content: "Means nutrition", matchId: "4" },
        ],
      },
    },
    alphabets: {
      cueCards: [
        { title: "G for Giraffe", description: "G is for Giraffe" },
        { title: "H for House", description: "H is for House" },
        { title: "I for Ice cream", description: "I is for Ice cream" },
      ],
      quizzes: [
        { question: "What comes after G?", options: ["H", "I", "J"], correctAnswer: 0 },
        { question: "Which word starts with I?", options: ["Ice Cream", "Banana", "Cat"], correctAnswer: 0 },
      ],
      stories: [
        { title: "Alphabet Train Adventure", content: "The alphabet train traveled across the land — each stop had a letter and something fun: G for Giraffe Park, H for Happy Hill, I for Ice Cream Island!" },
      ],
      game: {
        title: "Rhyming Words Game",
        items: [
          { id: "1", content: "Cat", matchId: "a" },
          { id: "a", content: "Hat", matchId: "1" },
          { id: "2", content: "Dog", matchId: "b" },
          { id: "b", content: "Frog", matchId: "2" },
          { id: "3", content: "Sun", matchId: "c" },
          { id: "c", content: "Fun", matchId: "3" },
          { id: "4", content: "G is for", matchId: "d" },
          { id: "d", content: "Giraffe", matchId: "4" },
        ],
      },
    },
  },
};

// Helper function to get age-specific content
function getAgeSpecificContent(topic: string, ageGroup: string) {
  const normalized = topic.toLowerCase();
  const age = ageGroup as keyof typeof ageSpecificTemplates;
  
  if (ageSpecificTemplates[age] && ageSpecificTemplates[age][normalized as keyof typeof ageSpecificTemplates[typeof age]]) {
    return ageSpecificTemplates[age][normalized as keyof typeof ageSpecificTemplates[typeof age]];
  }
  
  return null;
}

function generateGenericCueCards(topic: string): CueCardContent[] {
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);
  return Array.from({ length: 3 }, (_, i) => ({
    title: `${topicCapitalized} Fact ${i + 1}`,
    description: `Learn interesting facts about ${topic}! There's so much to discover and explore about ${topic}.`
  }));
}

function generateGenericQuizzes(topic: string): QuizContent[] {
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);
  return [
    { question: `What is something related to ${topic}?`, options: ["Option A", "Option B", "Option C", "Option D"], correctAnswer: 0 },
    { question: `What do you know about ${topic}?`, options: ["Fact 1", "Fact 2", "Fact 3", "Fact 4"], correctAnswer: 1 },
  ];
}

function generateGenericStories(topic: string): StoryContent[] {
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);
  return [
    { 
      title: `The Adventure of ${topicCapitalized}`, 
      content: `Once upon a time, there was a wonderful world of ${topic}. Every day brought new discoveries and exciting adventures. Children loved learning about ${topic} because it was so fascinating and fun!` 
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
    ],
  };
}

export function getFallbackCueCards(topic: string, ageGroup?: string): CueCardContent[] {
  if (ageGroup) {
    const ageContent = getAgeSpecificContent(topic, ageGroup);
    if (ageContent && 'cueCards' in ageContent) {
      return ageContent.cueCards;
    }
  }
  return generateGenericCueCards(topic);
}

export function getFallbackQuizzes(topic: string, ageGroup?: string): QuizContent[] {
  if (ageGroup) {
    const ageContent = getAgeSpecificContent(topic, ageGroup);
    if (ageContent && 'quizzes' in ageContent) {
      return ageContent.quizzes;
    }
  }
  return generateGenericQuizzes(topic);
}

export function getFallbackStories(topic: string, ageGroup?: string): StoryContent[] {
  if (ageGroup) {
    const ageContent = getAgeSpecificContent(topic, ageGroup);
    if (ageContent && 'stories' in ageContent) {
      return ageContent.stories;
    }
  }
  return generateGenericStories(topic);
}

export function getFallbackGame(topic: string, ageGroup?: string): GameContent {
  if (ageGroup) {
    const ageContent = getAgeSpecificContent(topic, ageGroup);
    if (ageContent && 'game' in ageContent) {
      return ageContent.game;
    }
  }
  return generateGenericGame(topic);
}
