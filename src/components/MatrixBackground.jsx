import { useEffect, useRef } from 'react';

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Настройка размеров canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Символы для матрицы (кириллица, латиница, цифры, спец. символы)
    const matrixChars = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ0123456789@#$%^&*(){}[]|\\:";\'<>?,./_+-=`~';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Массив для хранения позиций капель
    const drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * canvas.height / fontSize);
    }

    // Функция анимации
    const draw = () => {
      // Полупрозрачный черный фон для эффекта затухания
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f4';
      ctx.font = fontSize + 'px monospace';

      // Рисуем символы
      for (let i = 0; i < drops.length; i++) {
        const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Градиент для неонового эффекта
        const gradient = ctx.createLinearGradient(x, y - 20, x, y + 20);
        gradient.addColorStop(0, '#00ff41');
        gradient.addColorStop(0.5, '#00ff41');
        gradient.addColorStop(1, 'rgba(0, 255, 65, 0.1)');
        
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
    const interval = setInterval(draw, 35);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-background"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        background: '#000'
      }}
    />
  );
};

export default MatrixBackground;