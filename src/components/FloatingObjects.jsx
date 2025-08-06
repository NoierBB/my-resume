import { useEffect, useRef } from 'react';

const FloatingObjects = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const objects = [];
    const objectCount = 15;

    // Создаем летающие объекты
    for (let i = 0; i < objectCount; i++) {
      const object = document.createElement('div');
      object.className = 'floating-object';
      
      // Случайные формы и цвета
      const shapes = ['circle', 'square', 'triangle', 'diamond', 'hexagon'];
      const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];
      
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      object.classList.add(shape);
      object.style.setProperty('--object-color', color);
      
      // Случайная позиция и размер
      const size = Math.random() * 60 + 20; // 20-80px
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      
      object.style.width = size + 'px';
      object.style.height = size + 'px';
      object.style.left = x + 'px';
      object.style.top = y + 'px';
      
      // Случайная анимация
      const duration = Math.random() * 20 + 10; // 10-30s
      const delay = Math.random() * 5; // 0-5s
      
      object.style.animationDuration = duration + 's';
      object.style.animationDelay = delay + 's';
      
      container.appendChild(object);
      objects.push({
        element: object,
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 2
      });
    }

    // Анимация движения
    let animationId;
    const animate = () => {
      objects.forEach(obj => {
        obj.x += obj.vx;
        obj.y += obj.vy;
        obj.rotation += obj.rotationSpeed;

        // Отскок от границ
        if (obj.x <= 0 || obj.x >= window.innerWidth - 80) {
          obj.vx *= -1;
        }
        if (obj.y <= 0 || obj.y >= window.innerHeight - 80) {
          obj.vy *= -1;
        }

        // Применяем трансформации
        obj.element.style.transform = `translate(${obj.x}px, ${obj.y}px) rotate(${obj.rotation}deg)`;
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Очистка при размонтировании
    return () => {
      cancelAnimationFrame(animationId);
      objects.forEach(obj => {
        if (obj.element.parentNode) {
          obj.element.parentNode.removeChild(obj.element);
        }
      });
    };
  }, []);

  return <div ref={containerRef} className="floating-objects-container" />;
};

export default FloatingObjects;