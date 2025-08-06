import { useState, useEffect } from 'react';

const GlitchText = ({ children, className = '' }) => {
  const [isGlitching, setIsGlitching] = useState(false);
  const [glitchText, setGlitchText] = useState(children);

  const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?`~';
  
  useEffect(() => {
    let interval;
    
    if (isGlitching) {
      let iterations = 0;
      const originalText = children;
      
      interval = setInterval(() => {
        if (iterations < 10) {
          // Создаем случайный глитч-текст
          const newText = originalText
            .split('')
            .map((char, index) => {
              if (Math.random() < 0.3) {
                return glitchChars[Math.floor(Math.random() * glitchChars.length)];
              }
              return char;
            })
            .join('');
          
          setGlitchText(newText);
          iterations++;
        } else {
          setGlitchText(originalText);
          setIsGlitching(false);
          clearInterval(interval);
        }
      }, 50);
    }

    return () => clearInterval(interval);
  }, [isGlitching, children]);

  const startGlitch = () => {
    if (!isGlitching) {
      setIsGlitching(true);
    }
  };

  return (
    <span
      className={`glitch-text ${className} ${isGlitching ? 'glitching' : ''}`}
      onMouseEnter={startGlitch}
      style={{
        position: 'relative',
        display: 'inline-block',
        cursor: 'pointer',
        textShadow: '0 0 5px #00ff41'
      }}
    >
      {glitchText}
    </span>
  );
};

export default GlitchText;