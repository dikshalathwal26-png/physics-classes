import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, HelpCircle, Activity, Compass, Flame } from 'lucide-react';
import { motion } from 'motion/react';

export default function InteractiveLab() {
  const [activeTab, setActiveTab] = useState<'pendulum' | 'projectile'>('pendulum');

  // Pendulum State
  const [pendulumLength, setPendulumLength] = useState<number>(150); // in pixels for rendering, math scales it
  const [gravity, setGravity] = useState<number>(9.81); // m/s^2
  const [initialAngle, setInitialAngle] = useState<number>(45); // degrees
  const [isPendulumRunning, setIsPendulumRunning] = useState<boolean>(true);
  const [pendulumTime, setPendulumTime] = useState<number>(0);

  // Projectile State
  const [launchSpeed, setLaunchSpeed] = useState<number>(40); // m/s
  const [launchAngle, setLaunchAngle] = useState<number>(45); // degrees
  const [launchHeight, setLaunchHeight] = useState<number>(0); // meters
  const [projectileProgress, setProjectileProgress] = useState<number>(100); // percentage of flight shown
  const [isFiring, setIsFiring] = useState<boolean>(false);

  // Animation frame references
  const pendulumRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Pendulum calculation variables:
  const mathLength = pendulumLength / 100; // convert to mock meters (1.5m)
  const omega = Math.sqrt(gravity / mathLength);
  const timePeriod = 2 * Math.PI * Math.sqrt(mathLength / gravity);

  // Pendulum active animation loops
  useEffect(() => {
    if (!isPendulumRunning) {
      if (pendulumRef.current) {
        cancelAnimationFrame(pendulumRef.current);
        pendulumRef.current = null;
      }
      return;
    }

    const animate = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const deltaTime = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      // Ensure steps are stable and don't skip
      setPendulumTime(prev => prev + Math.min(deltaTime, 0.05));
      pendulumRef.current = requestAnimationFrame(animate);
    };

    pendulumRef.current = requestAnimationFrame(animate);

    return () => {
      if (pendulumRef.current) cancelAnimationFrame(pendulumRef.current);
    };
  }, [isPendulumRunning]);

  // Handle fire projectile trigger
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isFiring) {
      setProjectileProgress(0);
      const step = 2; // speed of trace
      interval = setInterval(() => {
        setProjectileProgress(prev => {
          if (prev >= 100) {
            setIsFiring(false);
            clearInterval(interval);
            return 100;
          }
          return prev + step;
        });
      }, 30);
    }
    return () => clearInterval(interval);
  }, [isFiring]);

  // Pendulum variables:
  // theta(t) = theta_0 * cos(omega * t)
  const currentAngleRad = (initialAngle * Math.PI / 180) * Math.cos(omega * pendulumTime);
  const currentAngleDeg = (currentAngleRad * 180 / Math.PI);

  // Energy computations:
  // Potential Energy = m * g * h = m * g * L * (1 - cos(theta))
  // Kinetic Energy = Total Energy - Potential Energy
  const mockMass = 1.0; // 1 kg
  const maxPossibleHeightDiff = mathLength * (1 - Math.cos(initialAngle * Math.PI / 180));
  const totalEnergy = mockMass * gravity * maxPossibleHeightDiff;
  const currentHeightDiff = mathLength * (1 - Math.cos(currentAngleRad));
  const potentialEnergy = mockMass * gravity * currentHeightDiff;
  const kineticEnergy = Math.max(0, totalEnergy - potentialEnergy);
  const currentVelocity = Math.sqrt((2 * kineticEnergy) / mockMass) * (currentAngleDeg < 0 ? -1 : 1);

  // Projectile calculations
  const angleRad = (launchAngle * Math.PI) / 180;
  const vx0 = launchSpeed * Math.cos(angleRad);
  const vy0 = launchSpeed * Math.sin(angleRad);
  
  // Quadratic formula for total flight time: -0.5 * g * t^2 + vy0 * t + h0 = 0
  // a = -0.5 * gravity, b = vy0, c = launchHeight
  const a_quad = -0.5 * 9.81;
  const b_quad = vy0;
  const c_quad = launchHeight;
  const discriminant = b_quad * b_quad - 4 * a_quad * c_quad;
  const totalFlightTime = discriminant >= 0 
    ? (-b_quad - Math.sqrt(discriminant)) / (2 * a_quad)
    : (2 * vy0) / 9.81;

  const maxProjectileHeight = launchHeight + (vy0 * vy0) / (2 * 9.81);
  const range = vx0 * totalFlightTime;

  // Generate coordinates for projectile trajectory path
  const points: { x: number; y: number }[] = [];
  const numSteps = 100;
  for (let i = 0; i <= numSteps; i++) {
    const t = (totalFlightTime * i) / numSteps;
    const x = vx0 * t;
    const y = launchHeight + vy0 * t - 0.5 * 9.81 * t * t;
    if (y >= 0) {
      points.push({ x, y });
    }
  }

  // Scale path points for a 500x250 rendering viewport
  const maxX = Math.max(range, 40);
  const maxY = Math.max(maxProjectileHeight, 20);
  const paddingX = 40;
  const paddingY = 30;
  const renderW = 540;
  const renderH = 250;

  const getRenderCoords = (x: number, y: number) => {
    // scale coordinates
    const rx = paddingX + (x / maxX) * (renderW - paddingX * 2);
    const ry = (renderH - paddingY) - (y / maxY) * (renderH - paddingY * 2);
    return { rx, ry };
  };

  const currentT = totalFlightTime * (projectileProgress / 100);
  const currentX = vx0 * currentT;
  const currentY = Math.max(0, launchHeight + vy0 * currentT - 0.5 * 9.81 * currentT * currentT);
  const currentProjCoords = getRenderCoords(currentX, currentY);

  return (
    <div id="interactive-physics-lab" className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-2xl border border-blue-900/40 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-slate-800 pb-6 gap-4">
        <div>
          <span className="text-amber-400 font-semibold tracking-wider text-xs uppercase px-2.5 py-1 bg-amber-500/10 rounded-full border border-amber-500/20 inline-block mb-3">
            Concepts in Action
          </span>
          <h2 className="text-3xl font-bold font-display tracking-tight text-white">
            Shruti Physics Lab Sandbox
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Physics isn't about memorizing formulas—it is about visualizing relationships. Interact with our digital sandbox below.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('pendulum')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'pendulum'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Compass className="w-4 h-4" />
            Simple Pendulum
          </button>
          <button
            onClick={() => setActiveTab('projectile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'projectile'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Flame className="w-4 h-4" />
            Projectile Trajectory
          </button>
        </div>
      </div>

      {activeTab === 'pendulum' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Column (5 cols) */}
          <div className="col-span-1 lg:col-span-5 space-y-6 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
            <h3 className="text-lg font-bold font-display text-blue-400 flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              Experiment Variables
            </h3>

            {/* Slider 1: Length */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>String Length (L)</span>
                <span className="font-mono text-white text-sm">{(mathLength).toFixed(2)} m</span>
              </div>
              <input
                type="range"
                min="50"
                max="200"
                value={pendulumLength}
                onChange={(e) => {
                  setPendulumLength(Number(e.target.value));
                  setPendulumTime(0);
                }}
                className="w-full accent-blue-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
              />
            </div>

            {/* Slider 2: Angle */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Ampl. Angle (&theta;₀)</span>
                <span className="font-mono text-white text-sm">{initialAngle}°</span>
              </div>
              <input
                type="range"
                min="5"
                max="75"
                value={initialAngle}
                onChange={(e) => {
                  setInitialAngle(Number(e.target.value));
                  setPendulumTime(0);
                }}
                className="w-full accent-blue-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
              />
            </div>

            {/* Slider 3: Gravity */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Gravity Acceleration (g)</span>
                <span className="font-mono text-white text-sm">{gravity} m/s²</span>
              </div>
              <input
                type="range"
                min="1.6"
                max="24.8"
                step="0.1"
                value={gravity}
                onChange={(e) => {
                  setGravity(Number(e.target.value));
                  setPendulumTime(0);
                }}
                className="w-full accent-blue-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
              />
              <div className="flex gap-2 pt-1">
                <button 
                  onClick={() => { setGravity(1.62); setPendulumTime(0); }}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${gravity === 1.62 ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                >
                  Moon (1.6)
                </button>
                <button 
                  onClick={() => { setGravity(9.81); setPendulumTime(0); }}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${gravity === 9.81 ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                >
                  Earth (9.8)
                </button>
                <button 
                  onClick={() => { setGravity(24.79); setPendulumTime(0); }}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${gravity === 24.79 ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
                >
                  Jupiter (24.8)
                </button>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setIsPendulumRunning(!isPendulumRunning)}
                className={`flex-1 py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold text-sm transition-all shadow-md ${
                  isPendulumRunning
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-green-600 text-white hover:bg-green-500'
                }`}
              >
                {isPendulumRunning ? (
                  <>
                    <RotateCcw className="w-4 h-4 animate-spin-reverse" />
                    Pause Simulation
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Resume Swing
                  </>
                )}
              </button>
              <button
                onClick={() => setPendulumTime(0)}
                className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors"
                title="Reset Angle State"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Equations Box */}
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1.5">
              <div className="text-amber-400 font-bold mb-1">Theoretical Formulas:</div>
              <div>Time Period: T = 2π√(L/g)</div>
              <div>Angular Frequency: ω = √(g/L)</div>
              <div>Angular Disp: θ(t) = θ₀·cos(ω·t)</div>
            </div>
          </div>

          {/* Visualization Column (7 cols) */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-between">
            <div className="relative bg-slate-950 rounded-xl p-4 border border-slate-800 h-[260px] flex items-center justify-center overflow-hidden">
              {/* Ceiling bar */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-48 h-2 bg-slate-800 rounded"></div>
              
              {/* Anchor point center */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-slate-400 rounded-full border border-slate-600"></div>

              {/* Pendulum SVG */}
              <svg className="w-full h-full" viewBox="0 0 400 250">
                <g transform="translate(200, 20)">
                  {/* Bob rod */}
                  <line
                    x1="0"
                    y1="0"
                    x2={pendulumLength * Math.sin(currentAngleRad)}
                    y2={pendulumLength * Math.cos(currentAngleRad)}
                    stroke="#3b82f6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    className="transition-all duration-75"
                  />
                  {/* Tension arrow descriptor */}
                  {isPendulumRunning && (
                    <line
                      x1={pendulumLength * Math.sin(currentAngleRad)}
                      y1={pendulumLength * Math.cos(currentAngleRad)}
                      x2={(pendulumLength - 30) * Math.sin(currentAngleRad)}
                      y2={(pendulumLength - 30) * Math.cos(currentAngleRad)}
                      stroke="#ef4444"
                      strokeWidth="1.5"
                      markerEnd="url(#arrow)"
                    />
                  )}
                  {/* Bob Sphere */}
                  <circle
                    cx={pendulumLength * Math.sin(currentAngleRad)}
                    cy={pendulumLength * Math.cos(currentAngleRad)}
                    r="14"
                    fill="url(#bobGrad)"
                    stroke="#60a5fa"
                    strokeWidth="1"
                    className="filter drop-shadow-lg"
                  />
                </g>
                <defs>
                  <radialGradient id="bobGrad" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="50%" stopColor="#b91c1c" />
                    <stop offset="100%" stopColor="#7f1d1d" />
                  </radialGradient>
                  <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
                  </marker>
                </defs>
              </svg>

              {/* Vector descriptors labels */}
              <div className="absolute bottom-3 left-4 text-xs font-mono text-slate-500 space-y-0.5">
                <div>Bob Mass: 1.0 kg</div>
                <div>Angle: <span className="text-white font-semibold">{currentAngleDeg.toFixed(1)}°</span></div>
              </div>
              <div className="absolute bottom-3 right-4 text-xs font-mono text-slate-500 space-y-0.5 text-right">
                <div>Phase (t): {pendulumTime.toFixed(2)}s</div>
                <div>Time Period: <span className="text-amber-400 font-bold">{timePeriod.toFixed(3)}s</span></div>
              </div>
            </div>

            {/* Performance Live Energy Bar */}
            <div className="mt-4 bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Total mechanical Energy</div>
                  <div className="text-sm font-bold font-mono text-white">{totalEnergy.toFixed(2)} J</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Potential Energy (U)</div>
                  <div className="text-sm font-bold font-mono text-[#3b82f6]">{potentialEnergy.toFixed(2)} J</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Kinetic Energy (K)</div>
                  <div className="text-sm font-bold font-mono text-[#10b981]">{kineticEnergy.toFixed(2)} J</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Inst. Velocity (v)</div>
                  <div className="text-sm font-bold font-mono text-amber-400">{currentVelocity.toFixed(2)} m/s</div>
                </div>
              </div>

              {/* Dual bar representing Energy Transformation */}
              <div className="h-2.5 bg-slate-900 rounded-full overflow-hidden flex">
                <div 
                  className="bg-blue-500 transition-all duration-75"
                  style={{ width: `${(potentialEnergy / (totalEnergy || 1)) * 100}%` }}
                  title="Potential Energy"
                ></div>
                <div 
                  className="bg-emerald-500 transition-all duration-75"
                  style={{ width: `${(kineticEnergy / (totalEnergy || 1)) * 100}%` }}
                  title="Kinetic Energy"
                ></div>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span> Potential</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> Kinetic Energy</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Column (5 cols) */}
          <div className="col-span-1 lg:col-span-12 xl:col-span-5 space-y-6 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
            <h3 className="text-lg font-bold font-display text-amber-400 flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" />
              Ballistics Cockpit
            </h3>

            {/* Slider 1: Launch Velocity */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Initial Launch Speed (u)</span>
                <span className="font-mono text-white text-sm">{launchSpeed} m/s</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                value={launchSpeed}
                onChange={(e) => {
                  setLaunchSpeed(Number(e.target.value));
                  setProjectileProgress(100);
                }}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
              />
            </div>

            {/* Slider 2: Angle */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Launch Angle (&theta;)</span>
                <span className="font-mono text-white text-sm">{launchAngle}°</span>
              </div>
              <input
                type="range"
                min="10"
                max="85"
                value={launchAngle}
                onChange={(e) => {
                  setLaunchAngle(Number(e.target.value));
                  setProjectileProgress(100);
                }}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
              />
              <div className="flex gap-2">
                {[30, 45, 60].map(deg => (
                  <button
                    key={deg}
                    onClick={() => { setLaunchAngle(deg); setProjectileProgress(100); }}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors ${launchAngle === deg ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'}`}
                  >
                    {deg}° Range
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 3: Base Height */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Initial Launch Height (h₀)</span>
                <span className="font-mono text-white text-sm">{launchHeight} m</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={launchHeight}
                onChange={(e) => {
                  setLaunchHeight(Number(e.target.value));
                  setProjectileProgress(100);
                }}
                className="w-full accent-amber-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
              />
            </div>

            {/* Firing Controls */}
            <button
              onClick={() => setIsFiring(true)}
              disabled={isFiring}
              className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-bold text-sm transition-all shadow-lg text-slate-950 ${
                isFiring 
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-amber-500 hover:bg-amber-400 hover:shadow-amber-500/10'
              }`}
            >
              <Flame className={`w-4 h-4 ${isFiring ? 'animate-bounce' : ''}`} />
              {isFiring ? 'Projectile Flying...' : 'Launch Projectile!'}
            </button>

            {/* Equation board */}
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1">
              <div className="text-blue-400 font-bold mb-1">Projectile Formulas:</div>
              <div>Inst. X(t): x = u·cos(&theta;)·t</div>
              <div>Inst. Y(t): y = h₀ + u·sin(&theta;)·t - ½g·t²</div>
              <div>Theoretical Range: R = (u² sin 2&theta;) / g</div>
            </div>
          </div>

          {/* Visualization Column (7 cols) */}
          <div className="col-span-1 lg:col-span-12 xl:col-span-7 flex flex-col justify-between">
            <div className="relative bg-slate-950 rounded-xl p-4 border border-slate-800 h-[260px] flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 540 250">
                {/* Reference Grid lines */}
                <line x1={paddingX} y1={renderH - paddingY} x2={renderW - paddingX} y2={renderH - paddingY} stroke="#1e293b" strokeWidth="2" />
                <line x1={paddingX} y1={paddingY} x2={paddingX} y2={renderH - paddingY} stroke="#1e293b" strokeWidth="2" />
                
                {/* Horizontal reference lines */}
                {[0.25, 0.5, 0.75].map((v, i) => {
                  const hY = paddingY + (renderH - paddingY * 2) * v;
                  return (
                    <line key={i} x1={paddingX} y1={hY} x2={renderW - paddingX} y2={hY} stroke="#0f172a" strokeWidth="1" strokeDasharray="4 4" />
                  );
                })}

                {/* Trajectory dotted path background */}
                {points.length > 1 && (
                  <path
                    d={`M ${points.map(p => {
                      const { rx, ry } = getRenderCoords(p.x, p.y);
                      return `${rx} ${ry}`;
                    }).join(' L ')}`}
                    fill="none"
                    stroke="#1e3a8a"
                    strokeWidth="2"
                    strokeDasharray="5"
                  />
                )}

                {/* Simulated active traced path */}
                {points.length > 1 && projectileProgress > 0 && (
                  <path
                    d={`M ${points.slice(0, Math.ceil((projectileProgress / 100) * points.length)).map(p => {
                      const { rx, ry } = getRenderCoords(p.x, p.y);
                      return `${rx} ${ry}`;
                    }).join(' L ')}`}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                )}

                {/* Flying mass node */}
                <circle
                  cx={currentProjCoords.rx}
                  cy={currentProjCoords.ry}
                  r="6.5"
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />

                {/* Launch platform */}
                {launchHeight > 0 && (
                  <rect
                    x={paddingX - 10}
                    y={getRenderCoords(0, 0).ry - (launchHeight / maxY) * (renderH - paddingY * 2)}
                    width="10"
                    height={(launchHeight / maxY) * (renderH - paddingY * 2)}
                    fill="#334155"
                  />
                )}

                {/* Ground marker label */}
                <text x={renderW - 90} y={renderH - 12} fill="#475569" fontSize="10" fontFamily="monospace">Gohana Turf</text>
              </svg>

              {/* Status info labels overlay */}
              <div className="absolute top-3 left-4 text-[10px] font-mono text-slate-500 space-y-0.5">
                <div>Altitude scale: Y_max = {maxY.toFixed(0)}m</div>
                <div>Horizontal scale: X_max = {maxX.toFixed(0)}m</div>
              </div>
            </div>

            {/* Performance telemetry readout */}
            <div className="mt-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Flight Duration</div>
                  <div className="text-sm font-bold font-mono text-white">{totalFlightTime.toFixed(2)} sec</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Maximum Altitude</div>
                  <div className="text-sm font-bold font-mono text-amber-400">{maxProjectileHeight.toFixed(2)} m</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Horizontal Range (R)</div>
                  <div className="text-sm font-bold font-mono text-emerald-400">{range.toFixed(2)} m</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">Current Height (Y)</div>
                  <div className="text-sm font-bold font-mono text-blue-400">{currentY.toFixed(1)} m</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
