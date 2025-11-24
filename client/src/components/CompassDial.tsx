import { useEffect, useState } from "react";
import { Bed, Lamp, Sofa } from "lucide-react";

type ItemType = 'bed' | 'desk' | 'plant' | null;

interface CompassDialProps {
  direction?: number;
  activeItem?: ItemType;
}

export default function CompassDial({ direction = 0, activeItem = null }: CompassDialProps) {
  const [rotation, setRotation] = useState(direction);
  const [deviceSupported, setDeviceSupported] = useState(true);

  useEffect(() => {
    // Try to use DeviceOrientation API
    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      const handleOrientation = (event: DeviceOrientationEvent) => {
        if (event.alpha !== null) {
          setRotation(360 - event.alpha);
        }
      };

      window.addEventListener('deviceorientation', handleOrientation);
      return () => window.removeEventListener('deviceorientation', handleOrientation);
    } else {
      // Fallback: gentle rotation for demo
      setDeviceSupported(false);
      const interval = setInterval(() => {
        setRotation((prev) => (prev + 0.5) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, []);

  const directions = [
    { label: '北 N', angle: 0, char: 'N' },
    { label: '东北 NE', angle: 45, char: 'NE' },
    { label: '东 E', angle: 90, char: 'E' },
    { label: '东南 SE', angle: 135, char: 'SE' },
    { label: '南 S', angle: 180, char: 'S' },
    { label: '西南 SW', angle: 225, char: 'SW' },
    { label: '西 W', angle: 270, char: 'W' },
    { label: '西北 NW', angle: 315, char: 'NW' },
  ];

  // Placement indicator configs
  const placementIndicators = {
    bed: [
      { angle: 0, label: 'BED', icon: Bed },   // North
      { angle: 90, label: 'BED', icon: Bed },  // East
    ],
    desk: [
      { angle: 135, label: 'DESK', icon: Lamp }, // Southeast
    ],
    plant: [
      { angle: 90, label: 'PLANT', icon: Sofa }, // East
    ],
  };

  const activeIndicators = activeItem ? placementIndicators[activeItem] || [] : [];

  return (
    <div className="relative w-full max-w-sm mx-auto aspect-square flex items-center justify-center" data-testid="compass-dial">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl animate-pulse-glow" />
      
      {/* Compass container */}
      <div className="relative w-[85%] h-[85%] rounded-full bg-gradient-to-br from-card via-background to-card border-2 border-primary/30 shadow-2xl">
        
        {/* Direction markers */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="95" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3" />
          <circle cx="100" cy="100" r="85" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.5" />
          
          {directions.map((dir) => {
            const isHighlighted = activeIndicators.some(ind => ind.angle === dir.angle);
            return (
              <g key={dir.angle} transform={`rotate(${dir.angle} 100 100)`}>
                {/* Tick mark */}
                <line
                  x1="100"
                  y1="10"
                  x2="100"
                  y2={dir.angle % 90 === 0 ? "20" : "15"}
                  stroke={isHighlighted ? "hsl(var(--accent))" : (dir.angle % 90 === 0 ? "hsl(var(--accent))" : "hsl(var(--muted-foreground))")}
                  strokeWidth={isHighlighted ? "3" : (dir.angle % 90 === 0 ? "2" : "1")}
                  opacity={isHighlighted ? "1" : undefined}
                />
                {/* Direction label */}
                <text
                  x="100"
                  y="35"
                  textAnchor="middle"
                  className={`font-serif text-xs ${isHighlighted ? 'fill-accent' : 'fill-foreground'}`}
                  style={{ 
                    fontSize: dir.angle % 90 === 0 ? '10px' : '8px', 
                    fontWeight: isHighlighted ? 700 : (dir.angle % 90 === 0 ? 600 : 400)
                  }}
                  transform={`rotate(${-dir.angle} 100 35)`}
                >
                  {dir.char}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Placement indicators */}
        {activeIndicators.map((indicator, idx) => (
          <div
            key={`${indicator.angle}-${idx}`}
            className="absolute inset-0 flex items-center justify-center transition-all duration-300"
            style={{ transform: `rotate(${indicator.angle}deg)` }}
          >
            <div 
              className="absolute top-[45px] bg-accent/90 text-accent-foreground px-2 py-1 rounded-md text-xs font-bold shadow-lg animate-pulse-glow flex items-center gap-1"
              style={{ transform: `rotate(${-indicator.angle}deg)` }}
              data-testid={`indicator-${activeItem}-${indicator.angle}`}
            >
              <indicator.icon className="h-3 w-3" />
              <span>{indicator.label}</span>
            </div>
          </div>
        ))}

        {/* Center needle */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-transform duration-200 ease-out"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <svg width="120" height="120" viewBox="0 0 120 120" className="drop-shadow-lg">
            {/* North pointer (gold) */}
            <path
              d="M 60 20 L 65 60 L 60 55 L 55 60 Z"
              fill="url(#goldGradient)"
              stroke="hsl(var(--accent))"
              strokeWidth="1"
            />
            {/* South pointer (jade) */}
            <path
              d="M 60 100 L 65 60 L 60 65 L 55 60 Z"
              fill="url(#jadeGradient)"
              stroke="hsl(var(--primary))"
              strokeWidth="1"
            />
            <circle cx="60" cy="60" r="4" fill="hsl(var(--accent))" />
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--accent))" />
                <stop offset="100%" stopColor="hsl(45 50% 40%)" />
              </linearGradient>
              <linearGradient id="jadeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(182 35% 45%)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Center ornament */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-3 h-3 rounded-full bg-accent shadow-lg" />
        </div>
      </div>

      {/* Info badge */}
      {!deviceSupported && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-card px-3 py-1 rounded-full border border-card-border">
          Demo Mode
        </div>
      )}
    </div>
  );
}
