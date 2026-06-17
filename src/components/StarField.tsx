'use client';

import React, { useEffect, useState } from 'react';

interface Star {
  id: number;
  size: string;
  left: string;
  top: string;
  duration: string;
}

export default function StarField() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const starCount = 80;
    const generatedStars: Star[] = [];
    for (let i = 0; i < starCount; i++) {
      const size = (Math.random() * 2 + 1) + 'px';
      generatedStars.push({
        id: i,
        size,
        left: (Math.random() * 100) + '%',
        top: (Math.random() * 100) + '%',
        duration: (Math.random() * 3 + 2) + 's',
      });
    }
    setStars(generatedStars);
  }, []);

  return (
    <div className="celestial-bg" id="star-field">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            width: star.size,
            height: star.size,
            left: star.left,
            top: star.top,
            // @ts-ignore
            '--duration': star.duration,
          }}
        />
      ))}
    </div>
  );
}
