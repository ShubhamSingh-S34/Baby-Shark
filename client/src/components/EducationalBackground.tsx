import { motion } from "framer-motion";

export default function EducationalBackground() {
  // Educational icons positioned across the background
  const educationalIcons = [
    { icon: "📚", x: "10%", y: "15%", size: "text-6xl", rotate: -15 },
    { icon: "🖩", x: "85%", y: "20%", size: "text-5xl", rotate: 20 },
    { icon: "✏️", x: "20%", y: "45%", size: "text-4xl", rotate: -10 },
    { icon: "🌍", x: "75%", y: "50%", size: "text-6xl", rotate: 15 },
    { icon: "🏆", x: "15%", y: "70%", size: "text-5xl", rotate: -20 },
    { icon: "✂️", x: "88%", y: "75%", size: "text-4xl", rotate: 25 },
    { icon: "💻", x: "50%", y: "25%", size: "text-6xl", rotate: 10 },
    { icon: "🎨", x: "30%", y: "80%", size: "text-5xl", rotate: -15 },
    { icon: "📐", x: "65%", y: "10%", size: "text-4xl", rotate: 20 },
    { icon: "🔬", x: "40%", y: "60%", size: "text-5xl", rotate: -25 },
  ];

  // Floating clouds
  const clouds = [
    { x: "15%", y: "10%", size: "scale-100" },
    { x: "70%", y: "15%", size: "scale-125" },
    { x: "45%", y: "8%", size: "scale-90" },
    { x: "85%", y: "85%", size: "scale-110" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Educational Icons - Subtle */}
      {educationalIcons.map((item, i) => (
        <motion.div
          key={`icon-${i}`}
          className={`absolute ${item.size} opacity-10`}
          style={{
            left: item.x,
            top: item.y,
            transform: `rotate(${item.rotate}deg)`,
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Floating Clouds */}
      {clouds.map((cloud, i) => (
        <motion.div
          key={`cloud-${i}`}
          className={`absolute ${cloud.size} opacity-30`}
          style={{
            left: cloud.x,
            top: cloud.y,
          }}
          animate={{
            x: [0, 20, 0],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            width="120"
            height="60"
            viewBox="0 0 120 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 40C20 31.7157 26.7157 25 35 25C37.4163 25 39.7019 25.5421 41.7423 26.5128C44.0766 18.7403 51.4798 13 60 13C70.4934 13 79 21.5066 79 32C79 32.3395 78.9922 32.6772 78.9768 33.013C87.2238 34.1924 93.5 41.3535 93.5 50C93.5 59.3888 85.8888 67 76.5 67H30C21.7157 67 15 60.2843 15 52C15 45.1339 19.7624 39.3719 26.2396 37.6885C25.4291 36.0025 25 34.1122 25 32.1111C25 25.0104 30.7966 19.2222 38 19.2222C41.2641 19.2222 44.2573 20.3848 46.5746 22.3193C48.5663 19.0733 51.8515 16.6667 55.6667 15.6667"
              fill="white"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      ))}

      {/* Sun in the corner */}
      <motion.div
        className="absolute top-8 right-8 text-yellow-400 opacity-40"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="40" cy="40" r="20" fill="currentColor" />
          <line x1="40" y1="0" x2="40" y2="15" stroke="currentColor" strokeWidth="3" />
          <line x1="40" y1="65" x2="40" y2="80" stroke="currentColor" strokeWidth="3" />
          <line x1="0" y1="40" x2="15" y2="40" stroke="currentColor" strokeWidth="3" />
          <line x1="65" y1="40" x2="80" y2="40" stroke="currentColor" strokeWidth="3" />
          <line x1="11" y1="11" x2="22" y2="22" stroke="currentColor" strokeWidth="3" />
          <line x1="58" y1="58" x2="69" y2="69" stroke="currentColor" strokeWidth="3" />
          <line x1="11" y1="69" x2="22" y2="58" stroke="currentColor" strokeWidth="3" />
          <line x1="58" y1="22" x2="69" y2="11" stroke="currentColor" strokeWidth="3" />
        </svg>
      </motion.div>

      {/* Books stack at bottom left */}
      <motion.div
        className="absolute bottom-0 left-8 opacity-20"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 0.2 }}
        transition={{ duration: 1 }}
      >
        <svg
          width="200"
          height="150"
          viewBox="0 0 200 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Stack of books */}
          <rect x="20" y="110" width="80" height="15" fill="currentColor" className="text-primary" />
          <rect x="15" y="95" width="90" height="15" fill="currentColor" className="text-chart-1" />
          <rect x="25" y="80" width="75" height="15" fill="currentColor" className="text-chart-2" />
          <rect x="30" y="65" width="70" height="15" fill="currentColor" className="text-chart-3" />
          <rect x="20" y="50" width="80" height="15" fill="currentColor" className="text-chart-4" />
          
          {/* Ladder */}
          <line x1="110" y1="50" x2="110" y2="125" stroke="currentColor" strokeWidth="3" />
          <line x1="130" y1="50" x2="130" y2="125" stroke="currentColor" strokeWidth="3" />
          <line x1="110" y1="70" x2="130" y2="70" stroke="currentColor" strokeWidth="2" />
          <line x1="110" y1="90" x2="130" y2="90" stroke="currentColor" strokeWidth="2" />
          <line x1="110" y1="110" x2="130" y2="110" stroke="currentColor" strokeWidth="2" />
        </svg>
      </motion.div>

      {/* Books stack at bottom right */}
      <motion.div
        className="absolute bottom-0 right-8 opacity-20"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 0.2 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <svg
          width="150"
          height="120"
          viewBox="0 0 150 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Stack of books */}
          <rect x="30" y="90" width="70" height="12" fill="currentColor" className="text-chart-5" />
          <rect x="25" y="78" width="80" height="12" fill="currentColor" className="text-primary" />
          <rect x="35" y="66" width="65" height="12" fill="currentColor" className="text-chart-1" />
          <rect x="30" y="54" width="70" height="12" fill="currentColor" className="text-chart-2" />
        </svg>
      </motion.div>
    </div>
  );
}
