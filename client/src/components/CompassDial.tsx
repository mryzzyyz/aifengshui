import { useEffect, useState, useRef } from "react";

interface CompassDialProps {
  direction?: number;
}

export default function CompassDial({ direction = 0 }: CompassDialProps) {
  const [rotation, setRotation] = useState(direction);
  const [deviceSupported, setDeviceSupported] = useState<boolean | null>(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [mode, setMode] = useState<'auto' | 'manual'>('auto');
  const orientationHandlerRef = useRef<((event: DeviceOrientationEvent) => void) | null>(null);
  const isDraggingRef = useRef(false);
  const startAngleRef = useRef(0);
  const startRotationRef = useRef(0);
  const compassRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let orientationHandler: ((event: DeviceOrientationEvent) => void) | null = null;

    const setupCompass = () => {
      // Check if DeviceOrientationEvent is supported
      if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
        setDeviceSupported(false);
        setMode('manual');
        return;
      }

      // Check if we need to request permission (iOS 13+)
      const requestPermission = (DeviceOrientationEvent as any).requestPermission;
      if (requestPermission) {
        // On iOS, permission must be requested on user interaction
        // So we'll show a button and wait for user to click
        setDeviceSupported(null); // null = waiting for permission
        setPermissionGranted(false);
        return;
      } else {
        // Permission not required (Android, older iOS, desktop)
        setPermissionGranted(true);
        
        // Handle device orientation
        let orientationReceived = false;
        orientationHandler = (event: DeviceOrientationEvent) => {
          // alpha: rotation around z-axis (compass direction) - 0 to 360 degrees
          if (event.alpha !== null && !isNaN(event.alpha)) {
            orientationReceived = true;
            // Convert alpha to compass rotation
            // alpha: 0 = North, 90 = East, 180 = South, 270 = West
            // We want the needle to point North, so we rotate it by -alpha
            const compassRotation = (360 - event.alpha) % 360;
            setRotation(compassRotation);
            setMode('auto');
            setDeviceSupported(true);
          }
        };

        // Try to listen for orientation events
        const testHandler = (event: DeviceOrientationEvent) => {
          if (event.alpha !== null && !isNaN(event.alpha)) {
            orientationReceived = true;
            // Device orientation is working
            if (orientationHandler) {
              window.addEventListener('deviceorientation', orientationHandler);
            }
            setMode('auto');
            setDeviceSupported(true);
          }
        };

        // Test if orientation events are actually firing
        window.addEventListener('deviceorientation', testHandler, { once: true });
        
        // Fallback: if no orientation events after 1.5 seconds, enable manual mode
        const timeout = setTimeout(() => {
          if (!orientationReceived) {
            setDeviceSupported(false);
            setMode('manual');
          }
        }, 1500);

        cleanup = () => {
          clearTimeout(timeout);
          if (orientationHandler) {
            window.removeEventListener('deviceorientation', orientationHandler);
          }
          window.removeEventListener('deviceorientation', testHandler);
        };
      }
    };

    setupCompass();

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  // Handle permission request (must be called from user interaction)
  const requestCompassPermission = async () => {
    const requestPermission = (DeviceOrientationEvent as any).requestPermission;
    if (requestPermission) {
      try {
        const permission = await requestPermission();
        if (permission === 'granted') {
          setPermissionGranted(true);
          setDeviceSupported(true);
          
          // Setup the event listener after permission is granted
          const handleOrientation = (event: DeviceOrientationEvent) => {
            if (event.alpha !== null && !isNaN(event.alpha)) {
              const compassRotation = (360 - event.alpha) % 360;
              setRotation(compassRotation);
            }
          };

          // Store handler reference for cleanup
          orientationHandlerRef.current = handleOrientation;
          window.addEventListener('deviceorientation', handleOrientation);
        } else {
          setDeviceSupported(false);
          setPermissionGranted(false);
          setMode('manual');
        }
      } catch (error) {
        console.error('Error requesting device orientation permission:', error);
        setDeviceSupported(false);
        setPermissionGranted(false);
        setMode('manual');
      }
    } else {
      // If no permission needed, try to set up directly
      setPermissionGranted(true);
      
      const handleOrientation = (event: DeviceOrientationEvent) => {
        if (event.alpha !== null && !isNaN(event.alpha)) {
          const compassRotation = (360 - event.alpha) % 360;
          setRotation(compassRotation);
          setMode('auto');
          setDeviceSupported(true);
        }
      };

      // Store handler reference for cleanup
      orientationHandlerRef.current = handleOrientation;
      window.addEventListener('deviceorientation', handleOrientation);
      
      // Fallback to manual if no orientation events received
      setTimeout(() => {
        if (mode === 'auto' && !deviceSupported) {
          setMode('manual');
          setDeviceSupported(false);
        }
      }, 1500);
    }
  };

  // Manual rotation controls (for laptops/desktops)
  useEffect(() => {
    if (mode !== 'manual') return;

    const handleMouseDown = (e: MouseEvent) => {
      if (!compassRef.current) return;
      isDraggingRef.current = true;
      const rect = compassRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
      startAngleRef.current = angle;
      startRotationRef.current = rotation;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !compassRef.current) return;
      const rect = compassRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
      const delta = angle - startAngleRef.current;
      const newRotation = (startRotationRef.current - delta + 360) % 360;
      setRotation(newRotation);
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const step = e.key === 'ArrowLeft' ? -5 : 5;
        setRotation((prev) => (prev + step + 360) % 360);
      }
    };

    const compassElement = compassRef.current;
    if (compassElement) {
      compassElement.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      if (compassElement) {
        compassElement.removeEventListener('mousedown', handleMouseDown);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, [mode, rotation]);

  // Cleanup orientation handler on unmount
  useEffect(() => {
    return () => {
      if (orientationHandlerRef.current) {
        window.removeEventListener('deviceorientation', orientationHandlerRef.current);
        orientationHandlerRef.current = null;
      }
    };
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

  return (
    <div 
      ref={compassRef}
      className={`relative w-full max-w-sm mx-auto aspect-square flex items-center justify-center ${mode === 'manual' ? 'cursor-grab active:cursor-grabbing' : ''}`}
      data-testid="compass-dial"
    >
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl animate-pulse-glow" />
      
      {/* Compass container */}
      <div className="relative w-[85%] h-[85%] rounded-full bg-gradient-to-br from-card via-background to-card border-2 border-primary/30 shadow-2xl">
        
        {/* Direction markers */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="95" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.3" />
          <circle cx="100" cy="100" r="85" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.5" />
          
          {directions.map((dir) => (
            <g key={dir.angle} transform={`rotate(${dir.angle} 100 100)`}>
              {/* Tick mark */}
              <line
                x1="100"
                y1="10"
                x2="100"
                y2={dir.angle % 90 === 0 ? "20" : "15"}
                stroke={dir.angle % 90 === 0 ? "hsl(var(--accent))" : "hsl(var(--muted-foreground))"}
                strokeWidth={dir.angle % 90 === 0 ? "2" : "1"}
              />
              {/* Direction label */}
              <text
                x="100"
                y="35"
                textAnchor="middle"
                className="fill-foreground font-serif text-xs"
                style={{ fontSize: dir.angle % 90 === 0 ? '10px' : '8px', fontWeight: dir.angle % 90 === 0 ? 600 : 400 }}
                transform={`rotate(${-dir.angle} 100 35)`}
              >
                {dir.char}
              </text>
            </g>
          ))}
        </svg>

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
      {mode === 'manual' && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-card px-3 py-1 rounded-full border border-card-border text-center max-w-xs">
          Drag to rotate • Use ← → keys
        </div>
      )}
      {deviceSupported === false && mode === 'auto' && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-card px-3 py-1 rounded-full border border-card-border">
          Demo Mode
        </div>
      )}
      {deviceSupported === null && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-primary bg-card px-3 py-1 rounded-full border border-primary/20">
          Initializing...
        </div>
      )}
      {deviceSupported === null && !permissionGranted && (
        <button
          onClick={requestCompassPermission}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-primary bg-card px-3 py-1 rounded-full border border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer"
        >
          Tap to Enable Compass
        </button>
      )}
    </div>
  );
}
