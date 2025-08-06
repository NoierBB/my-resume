import { useEffect, useRef } from 'react';

const MatrixBg = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Устанавливаем размер canvas
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.6; // Только верхняя часть экрана
    };

    setCanvasSize();

    // Символы матрицы
    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const matrixArray = matrix.split("");

    const font_size = 10;
    const columns = canvas.width / font_size;

    // Массив капель
    const drops = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = 1;
    }

    // Функция рисования
    const draw = () => {
      // Полупрозрачный черный фон для эффекта следа
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#4a9eff'; // Спокойный синий цвет
      ctx.font = font_size + 'px monospace';

      // Рисуем символы
      for (let i = 0; i < drops.length; i++) {
        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
        ctx.fillText(text, i * font_size, drops[i] * font_size);

        // Сбрасываем каплю наверх случайным образом
        if (drops[i] * font_size > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }
    };

    // Запускаем анимацию
    const interval = setInterval(draw, 35);

    // Обработка изменения размера окна
    const handleResize = () => {
      setCanvasSize();
      // Пересчитываем количество колонок
      const newColumns = canvas.width / font_size;
      drops.length = newColumns;
      for (let x = drops.length; x < newColumns; x++) {
        drops[x] = Math.floor(Math.random() * canvas.height / font_size);
      }
    };

    window.addEventListener('resize', handleResize);

    // Очистка
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-bg-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.3
      }}
    />
  );
};

export default MatrixBg;