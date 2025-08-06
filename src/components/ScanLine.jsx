import { useState, useEffect } from 'react';

const ScanLine = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Случайное появление сканирующей линии
    const randomScan = () => {
      const delay = Math.random() * 10000 + 5000; // От 5 до 15 секунд
      setTimeout(() => {
        setIsVisible(true);
        setTimeout(() => {
          setIsVisible(false);
          randomScan(); // Запускаем следующий цикл
        }, 4000); // Длительность анимации
      }, delay);
    };

    randomScan();

    return () => {
      setIsVisible(false);
    };
  }, []);

  if (!isVisible) return null;

  return <div className="scan-line" />;
};

export default ScanLine;