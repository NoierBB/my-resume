import { useEffect, useRef } from 'react';

const MatrixCard = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Фиксированный размер для карточки
    canvas.width = 400;
    canvas.height = 300;

    // Символы для матрицы
    const matrixChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*(){}[]|\\:";\'<>?,./_+-=`~';
    const fontSize = 12;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Массив для хранения позиций капель
    const drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * canvas.height / fontSize);
    }

    // Функция анимации
    const draw = () => {
      // Полупрозрачный черный фон для эффекта затухания
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = fontSize + 'px monospace';

      // Рисуем символы
      for (let i = 0; i < drops.length; i++) {
        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Градиент для эффекта
        const gradient = ctx.createLinearGradient(x, y - 20, x, y + 20);
        gradient.addColorStop(0, '#00ff88');
        gradient.addColorStop(0.5, '#00ff88');
        gradient.addColorStop(1, 'rgba(0, 255, 136, 0.1)');
        
        ctx.fillStyle = gradient;
        ctx.fillText(text, x, y);

        // Сброс капли наверх с некоторой вероятностью
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        
        // Движение капли вниз
        drops[i]++;
      }
    };

    // Запуск анимации
    const interval = setInterval(draw, 50);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="matrix-card">
      <div className="matrix-card-content">
        <canvas
          ref={canvasRef}
          className="matrix-canvas"
        />
        <div className="matrix-overlay">
          <div className="matrix-logo">
            <div className="logo-hexagon">
              <span>DS</span>
            </div>
          </div>
          <div className="matrix-text">
            <h3>Developer</h3>
            <p>Building the future with code</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatrixCard;