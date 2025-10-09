// Audio service for narration, background music, and sound effects

interface AudioQueueItem {
  audio: HTMLAudioElement;
  onEnded?: () => void;
}

class AudioService {
  private narrationQueue: AudioQueueItem[] = [];
  private isPlaying = false;
  private backgroundMusic: HTMLAudioElement | null = null;
  private currentNarration: HTMLAudioElement | null = null;

  // Play narration from TTS API
  async playNarration(text: string, ageGroup: string, onComplete?: () => void): Promise<void> {
    try {
      const response = await fetch('/api/narrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, ageGroup }),
      });

      if (!response.ok) throw new Error('Failed to generate narration');

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      this.narrationQueue.push({ audio, onEnded: onComplete });
      this.processQueue();
    } catch (error) {
      console.error('Error playing narration:', error);
      onComplete?.();
    }
  }

  private processQueue(): void {
    if (this.isPlaying || this.narrationQueue.length === 0) return;

    const item = this.narrationQueue.shift();
    if (!item) return;

    this.isPlaying = true;
    this.currentNarration = item.audio;

    item.audio.addEventListener('ended', () => {
      this.isPlaying = false;
      item.onEnded?.();
      URL.revokeObjectURL(item.audio.src);
      this.processQueue();
    });

    item.audio.play().catch(err => {
      console.error('Error playing audio:', err);
      this.isPlaying = false;
      item.onEnded?.();
      this.processQueue();
    });
  }

  // Stop current narration
  stopNarration(): void {
    if (this.currentNarration) {
      this.currentNarration.pause();
      this.currentNarration.currentTime = 0;
      URL.revokeObjectURL(this.currentNarration.src);
      this.currentNarration = null;
    }
    this.narrationQueue = [];
    this.isPlaying = false;
  }

  // Background music - gentle xylophone/ukulele loop
  startBackgroundMusic(): void {
    if (this.backgroundMusic) return;

    // Create a gentle melodic loop using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Simple cheerful melody notes (in Hz)
    const melody = [
      { freq: 523.25, duration: 0.3 }, // C5
      { freq: 659.25, duration: 0.3 }, // E5
      { freq: 783.99, duration: 0.3 }, // G5
      { freq: 659.25, duration: 0.3 }, // E5
      { freq: 523.25, duration: 0.6 }, // C5 (longer)
    ];

    const playMelody = () => {
      let startTime = audioContext.currentTime;
      
      melody.forEach((note) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.type = 'sine'; // Soft, gentle sound
        oscillator.frequency.value = note.freq;
        
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.05, startTime + 0.05); // Very quiet
        gainNode.gain.linearRampToValueAtTime(0, startTime + note.duration);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + note.duration);
        
        startTime += note.duration;
      });

      // Loop the melody
      setTimeout(playMelody, melody.reduce((sum, n) => sum + n.duration, 0) * 1000 + 1000);
    };

    playMelody();
  }

  stopBackgroundMusic(): void {
    if (this.backgroundMusic) {
      this.backgroundMusic.pause();
      this.backgroundMusic = null;
    }
  }

  // Sound effects
  playSparkle(): void {
    this.playSoundEffect([
      { freq: 880, duration: 0.1 },
      { freq: 1174.66, duration: 0.1 },
      { freq: 1567.98, duration: 0.15 },
    ]);
  }

  playChime(): void {
    this.playSoundEffect([
      { freq: 523.25, duration: 0.3 },
      { freq: 659.25, duration: 0.3 },
      { freq: 783.99, duration: 0.4 },
    ]);
  }

  playGiggle(): void {
    // Playful ascending notes
    this.playSoundEffect([
      { freq: 400, duration: 0.08 },
      { freq: 500, duration: 0.08 },
      { freq: 600, duration: 0.08 },
      { freq: 700, duration: 0.08 },
      { freq: 600, duration: 0.08 },
    ]);
  }

  playApplause(): void {
    // Create applause-like noise burst
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const bufferSize = audioContext.sampleRate * 1.5; // 1.5 seconds
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioContext.sampleRate * 0.3));
    }

    const source = audioContext.createBufferSource();
    const gainNode = audioContext.createGain();
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);
    
    source.buffer = buffer;
    source.connect(gainNode);
    gainNode.connect(audioContext.destination);
    source.start();
  }

  private playSoundEffect(notes: { freq: number; duration: number }[]): void {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    let startTime = audioContext.currentTime;

    notes.forEach((note) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.value = note.freq;

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
      gainNode.gain.linearRampToValueAtTime(0, startTime + note.duration);

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.start(startTime);
      oscillator.stop(startTime + note.duration);

      startTime += note.duration;
    });
  }
}

// Singleton instance
export const audioService = new AudioService();
