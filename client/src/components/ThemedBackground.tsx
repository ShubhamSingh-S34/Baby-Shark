import { motion } from "framer-motion";

interface ThemedBackgroundProps {
  topic: string;
}

export default function ThemedBackground({ topic }: ThemedBackgroundProps) {
  const topicLower = topic.toLowerCase();
  
  // Determine theme based on topic keywords
  const getTheme = () => {
    if (topicLower.includes('space') || topicLower.includes('planet') || topicLower.includes('star')) {
      return 'space';
    }
    if (topicLower.includes('animal') || topicLower.includes('jungle') || topicLower.includes('forest')) {
      return 'animals';
    }
    if (topicLower.includes('dino')) {
      return 'dinosaurs';
    }
    if (topicLower.includes('color') || topicLower.includes('colour') || topicLower.includes('paint')) {
      return 'colors';
    }
    if (topicLower.includes('ocean') || topicLower.includes('sea') || topicLower.includes('water') || topicLower.includes('fish')) {
      return 'ocean';
    }
    return 'default';
  };

  const theme = getTheme();

  // Animated stars/sparkles for space theme
  const SpaceBackground = () => (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            y: [null, `${Math.random() * 20 - 10}%`],
            rotate: [0, 360],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{ 
            duration: Math.random() * 3 + 2, 
            repeat: Infinity,
            repeatType: "reverse"
          }}
          style={{
            left: `${Math.random() * 90}%`,
            top: `${Math.random() * 90}%`,
          }}
        >
          {['⭐', '✨', '🌟'][i % 3]}
        </motion.div>
      ))}
    </div>
  );

  // Floating leaves for animals/jungle theme
  const AnimalsBackground = () => (
    <div className="absolute inset-0 overflow-hidden opacity-15 pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-5xl"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: -10 + '%'
          }}
          animate={{ 
            y: '110%',
            x: `${Math.random() * 100}%`,
            rotate: [0, 360]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
          style={{
            left: `${Math.random() * 90}%`,
          }}
        >
          {['🍃', '🌿', '🌱'][i % 3]}
        </motion.div>
      ))}
    </div>
  );

  // Dinosaur footprints
  const DinosaurBackground = () => (
    <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute text-6xl transform rotate-12"
          style={{
            left: `${(i % 4) * 25 + 5}%`,
            top: `${Math.floor(i / 4) * 30 + 10}%`,
          }}
        >
          🦶
        </div>
      ))}
    </div>
  );

  // Paint splashes for colors theme
  const ColorsBackground = () => (
    <div className="absolute inset-0 overflow-hidden opacity-15 pointer-events-none">
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-7xl"
          initial={{ scale: 0, rotate: 0 }}
          animate={{ 
            scale: [0, 1, 0],
            rotate: Math.random() * 360
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            delay: i * 0.5,
            repeatDelay: 2
          }}
          style={{
            left: `${Math.random() * 80 + 10}%`,
            top: `${Math.random() * 80 + 10}%`,
          }}
        >
          {['🎨', '💧', '✨'][i % 3]}
        </motion.div>
      ))}
    </div>
  );

  // Floating bubbles for ocean theme
  const OceanBackground = () => (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: '110%',
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            y: '-10%',
            x: `${Math.random() * 100}%`
          }}
          transition={{ 
            duration: Math.random() * 8 + 6, 
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 3
          }}
          style={{
            left: `${Math.random() * 90}%`,
          }}
        >
          {['🫧', '💧', '🔵'][i % 3]}
        </motion.div>
      ))}
    </div>
  );

  // Default sparkles
  const DefaultBackground = () => (
    <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-5xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            delay: i * 0.2
          }}
          style={{
            left: `${Math.random() * 90 + 5}%`,
            top: `${Math.random() * 90 + 5}%`,
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  );

  const backgrounds = {
    space: <SpaceBackground />,
    animals: <AnimalsBackground />,
    dinosaurs: <DinosaurBackground />,
    colors: <ColorsBackground />,
    ocean: <OceanBackground />,
    default: <DefaultBackground />
  };

  return backgrounds[theme as keyof typeof backgrounds] || backgrounds.default;
}
