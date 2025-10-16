import { useEffect, useState } from 'react';

const flowers = ['🌸', '🌺', '🌷', '🌹', '💐', '🌻', '🌼', '🌴', '🌿', '🍀'];

interface Flower {
  id: number;
  flower: string;
  left: number;
  animationDuration: number;
  animationDelay: number;
  fontSize: number;
}

export function FlowerRain() {
  const [isActive, setIsActive] = useState(true);
  const [flowerElements, setFlowerElements] = useState<Flower[]>([]);

  useEffect(() => {
    if (!isActive) return;

    // Create initial batch of flowers
    const initialFlowers: Flower[] = [];
    for (let i = 0; i < 50; i++) {
      initialFlowers.push({
        id: i,
        flower: flowers[Math.floor(Math.random() * flowers.length)],
        left: Math.random() * 100,
        animationDuration: Math.random() * 3 + 2, // 2-5 seconds
        animationDelay: Math.random() * 2, // 0-2 seconds delay
        fontSize: Math.random() * 10 + 15, // 15-25px
      });
    }
    setFlowerElements(initialFlowers);

    // Stop the animation after 8 seconds
    const timer = setTimeout(() => {
      setIsActive(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  if (!isActive) return null;

  return (
    <div className="celebration-overlay">
      {flowerElements.map((flower) => (
        <div
          key={flower.id}
          className="flower animate-fall"
          style={{
            left: `${flower.left}%`,
            animationDuration: `${flower.animationDuration}s`,
            animationDelay: `${flower.animationDelay}s`,
            fontSize: `${flower.fontSize}px`,
          }}
        >
          {flower.flower}
        </div>
      ))}
    </div>
  );
}