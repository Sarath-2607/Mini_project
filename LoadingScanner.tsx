import { useState, useEffect } from 'react';
import { Loader2, Activity } from 'lucide-react';

interface LoadingScannerProps {
  imageUrl: string;
  onComplete: () => void;
}

const PHASES = [
  { step: 1, label: 'Calibrating anterior segment image & corneal glare filters', duration: 400 },
  { step: 2, label: 'Segmenting pupillary aperture & limbal boundaries', duration: 450 },
  { step: 3, label: 'Measuring crystalline optical backscatter & light transmission', duration: 500 },
  { step: 4, label: 'Computing LOCS III classification & morphological subtyping', duration: 450 },
  { step: 5, label: 'Synthesizing visual acuity impact & clinical diagnostic report', duration: 350 },
];

export function LoadingScanner({ imageUrl, onComplete }: LoadingScannerProps) {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    let currentIdx = 0;
    const totalDuration = PHASES.reduce((acc, p) => acc + p.duration, 0);
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const calculatedProgress = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(calculatedProgress);

      // Determine phase
      let accumulated = 0;
      for (let i = 0; i < PHASES.length; i++) {
        accumulated += PHASES[i].duration;
        if (elapsed < accumulated) {
          if (currentIdx !== i) {
            currentIdx = i;
            setCurrentPhaseIndex(i);
          }
          break;
        }
      }

      if (elapsed >= totalDuration) {
        clearInterval(interval);
        setProgress(100);
        setTimeout(onComplete, 250);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  const activePhase = PHASES[currentPhaseIndex] || PHASES[PHASES.length - 1];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-10 max-w-3xl mx-auto shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-1">
          Analyzing Crystalline Lens Opacity
        </h2>
        <p className="text-sm text-slate-500">
          Ophthalmic optical densitometry and LOCS III morphological grading in progress.
        </p>
      </div>

      {/* Visual Slit-Lamp Viewport with Scanning Laser Beam */}
      <div className="relative aspect-[16/10] max-w-lg mx-auto rounded-lg overflow-hidden bg-slate-950 border border-slate-800 shadow-inner mb-6">
        <img
          src={imageUrl}
          alt="Ocular scan in analysis"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-85"
        />

        {/* Optical Scanning Grid Reticle */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-sky-400/40 border-dashed" />
          <div className="w-24 h-24 rounded-full border border-sky-400/60" />
          <div className="absolute w-full h-[1px] bg-sky-400/20" />
          <div className="absolute h-full w-[1px] bg-sky-400/20" />
        </div>

        {/* Slit-lamp scanning light beam sweeping horizontally */}
        <div
          className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-sky-400/50 to-transparent pointer-events-none animate-pulse"
          style={{
            left: `${progress}%`,
            transition: 'left 80ms linear',
          }}
        />

        {/* Live HUD Telemetry Overlay */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-xs font-mono text-sky-300 bg-slate-950/80 px-3 py-1.5 rounded border border-sky-900/50">
          <span className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-sky-400 animate-spin" />
            LOCS III CALIBRATION
          </span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-3 max-w-lg mx-auto">
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
          <div
            className="bg-sky-600 h-2 rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Active Phase Description */}
        <div className="flex items-center justify-center gap-2 text-sm text-slate-700 min-h-[24px]">
          <Loader2 className="w-4 h-4 text-sky-700 animate-spin" />
          <span className="font-medium text-center">{activePhase.label}</span>
        </div>

        {/* Phase indicators */}
        <div className="grid grid-cols-5 gap-1.5 pt-2">
          {PHASES.map((p, idx) => (
            <div
              key={p.step}
              className={`h-1.5 rounded-sm transition-colors ${
                idx < currentPhaseIndex
                  ? 'bg-sky-700'
                  : idx === currentPhaseIndex
                  ? 'bg-sky-400'
                  : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
