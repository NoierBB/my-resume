import { useEffect } from 'react';

const SoundManager = () => {
  useEffect(() => {
    // Создаем AudioContext для генерации звуков
    let audioContext;
    
    const initAudio = () => {
      if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
    };

    // Функция для создания неонового звука
    const playNeonSound = (frequency = 800, duration = 100) => {
      initAudio();
      
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration / 1000);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration / 1000);
    };

    // Функция для создания глитч звука
    const playGlitchSound = () => {
      initAudio();
      
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      
      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.1);
      oscillator.type = 'sawtooth';
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1000, audioContext.currentTime);
      
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    };

    // Добавляем обработчики событий
    const addSoundEffects = () => {
      // Звуки для навигации
      const navButtons = document.querySelectorAll('.nav-btn');
      navButtons.forEach(button => {
        button.addEventListener('mouseenter', () => playNeonSound(600, 80));
        button.addEventListener('click', () => playNeonSound(1000, 150));
      });

      // Звуки для карточек навыков
      const skillCards = document.querySelectorAll('.skill-card');
      skillCards.forEach(card => {
        card.addEventListener('mouseenter', () => playNeonSound(400, 60));
      });

      // Звуки для контактных карточек
      const contactCards = document.querySelectorAll('.contact-card');
      contactCards.forEach(card => {
        card.addEventListener('mouseenter', () => playNeonSound(500, 70));
      });

      // Звуки для глитч-текста
      const glitchElements = document.querySelectorAll('.glitch-text');
      glitchElements.forEach(element => {
        element.addEventListener('mouseenter', playGlitchSound);
      });
    };

    // Добавляем эффекты после небольшой задержки, чтобы элементы успели загрузиться
    const timer = setTimeout(addSoundEffects, 1000);

    // Добавляем обработчик для инициализации аудио при первом клике
    const handleFirstInteraction = () => {
      initAudio();
      document.removeEventListener('click', handleFirstInteraction);
    };
    
    document.addEventListener('click', handleFirstInteraction);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleFirstInteraction);
      if (audioContext) {
        audioContext.close();
      }
    };
  }, []);

  return null; // Этот компонент не рендерит ничего видимого
};

export default SoundManager;