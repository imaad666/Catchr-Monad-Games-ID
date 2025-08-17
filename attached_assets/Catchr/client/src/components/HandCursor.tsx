import { useState, useEffect } from "react";

interface HandCursorProps {
  x: number;
  y: number;
  isGrabbing: boolean;
}

export default function HandCursor({ x, y, isGrabbing }: HandCursorProps) {
  const [handSprite, setHandSprite] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = isGrabbing ? "/sprites/hand-closed.svg" : "/sprites/hand-open.svg";
    img.onload = () => setHandSprite(img);
  }, [isGrabbing]);

  if (!handSprite) return null;

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: x - 25,
        top: y - 25,
        width: 50,
        height: 50,
        transform: "translate(-50%, -50%)",
      }}
    >
      <img
        src={handSprite.src}
        alt="Hand cursor"
        className="w-full h-full"
        style={{
          filter: "drop-shadow(2px 2px 4px rgba(0,0,0,0.5))",
        }}
      />
    </div>
  );
}
