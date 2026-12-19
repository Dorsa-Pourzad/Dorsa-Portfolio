import { Component, type ReactNode, useEffect } from 'react';
import { DoorOpen, Lightbulb, Move3d, RotateCcw } from 'lucide-react';
import { Experience } from '@/features/midnight-classics/experience/Experience';
import {
  CAR_DETAILS,
  EXTERIOR_COLORS,
} from '@/features/midnight-classics/config/carConfig';
import { useConfiguratorStore } from '@/features/midnight-classics/store/useConfiguratorStore';
import { useExperienceStore } from '@/features/midnight-classics/store/useExperienceStore';
import { supportsWebGL } from '@/features/midnight-classics/utils/webgl';
import type { CameraMode, ExteriorColorId } from '@/features/midnight-classics/types';
import type { ThemeMode } from '@/hooks/useTheme';

interface MidnightClassicsViewerProps {
  theme: ThemeMode;
}

class ThreeErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
          <Move3d className="h-8 w-8 text-[var(--accent-cherry)]" />
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Interactive 3D view couldn&apos;t initialize on this device
          </p>
          <p className="max-w-sm text-xs text-[var(--text-muted)]">
            WebGL context creation was blocked or unavailable. You can explore the full source code on GitHub.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const CAMERA_TABS: { id: Exclude<CameraMode, 'free'>; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'front', label: 'Front' },
  { id: 'side', label: 'Side' },
  { id: 'rear', label: 'Rear' },
  { id: 'detail', label: 'Detail' },
  { id: 'interior', label: 'Cabin' },
];

const EXTERIOR_LIST = Object.values(EXTERIOR_COLORS);

export default function MidnightClassicsViewer({ theme }: MidnightClassicsViewerProps) {
  const webglOk = typeof window !== 'undefined' ? supportsWebGL() : true;

  const setStudioTheme = useExperienceStore((s) => s.setTheme);
  const cameraMode = useExperienceStore((s) => s.cameraMode);
  const setCameraMode = useExperienceStore((s) => s.setCameraMode);
  const assetProgress = useExperienceStore((s) => s.assetProgress);
  const sceneReady = useExperienceStore((s) => s.sceneReady);

  const selectedExterior = useConfiguratorStore((s) => s.selectedExterior);
  const setExterior = useConfiguratorStore((s) => s.setExterior);
  const headlightsOn = useConfiguratorStore((s) => s.headlightsOn);
  const toggleHeadlights = useConfiguratorStore((s) => s.toggleHeadlights);
  const doorsOpen = useConfiguratorStore((s) => s.doorsOpen);
  const toggleDoors = useConfiguratorStore((s) => s.toggleDoors);

  useEffect(() => {
    setStudioTheme(theme);
  }, [theme, setStudioTheme]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paint = params.get('paint') as ExteriorColorId | null;
    const cam = params.get('cam') as CameraMode | null;
    const lights = params.get('lights');
    if (paint && paint in EXTERIOR_COLORS) {
      setExterior(paint);
    }
    if (cam) {
      setCameraMode(cam);
    }
    if (lights === '1' && !headlightsOn) {
      toggleHeadlights();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!webglOk) {
    return (
      <div className="flex h-[420px] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-canvas-alt)] p-6 text-center sm:h-[520px]">
        <Move3d className="h-8 w-8 text-[var(--accent-cherry)]" />
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          WebGL is not supported in this browser
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[430px] w-full overflow-hidden rounded-[22px] border border-[var(--glass-border-strong)] bg-[#090d17] sm:h-[540px]">
      <ThreeErrorBoundary>
        <Experience />
      </ThreeErrorBoundary>

      {/* Non-blocking Loading Glass Overlay while 16.9MB GLB streams */}
      {!sceneReady && (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0B1221]/75 backdrop-blur-md transition-opacity">
          <div className="liquid-glass-strong flex flex-col items-center gap-3 rounded-3xl px-7 py-5 text-center">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F6F1E9]/75">
              Loading 1924 Ford Model T
            </span>
            <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#A6263E] transition-all duration-300"
                style={{ width: `${Math.max(12, Math.min(100, assetProgress))}%` }}
              />
            </div>
            <span className="font-mono-tech text-xs text-[#F6F1E9]">
              {Math.max(8, Math.min(100, assetProgress))}%
            </span>
          </div>
        </div>
      )}

      {/* Top-Left Spec Pill */}
      <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1221]/65 px-3.5 py-1.5 backdrop-blur-xl">
        <span className="h-1.5 w-1.5 rounded-full bg-[#A6263E]" />
        <span className="text-xs font-semibold text-[#F6F1E9]">{CAR_DETAILS.name}</span>
        <span className="hidden font-mono-tech text-[10px] text-[#CBBBA8] sm:inline">
          · Drag to orbit · Scroll to zoom
        </span>
      </div>

      {/* Bottom Floating iOS Liquid Glass 3D Control Dock */}
      <div className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-white/15 bg-[#0B1221]/72 px-3 py-2.5 backdrop-blur-xl sm:px-4">
        {/* Camera Angle Pills */}
        <div className="flex flex-wrap items-center gap-1">
          {CAMERA_TABS.map((tab) => {
            const active = cameraMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCameraMode(tab.id)}
                className={`rounded-full px-2.5 py-1 font-mono-tech text-[11px] transition-all ${
                  active
                    ? 'bg-[#F6F1E9] font-semibold text-[#0B1221]'
                    : 'text-[#CBBBA8] hover:bg-white/10 hover:text-[#F6F1E9]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          {cameraMode === 'free' && (
            <button
              type="button"
              onClick={() => setCameraMode('hero')}
              title="Reset camera"
              className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/15 px-2 py-1 font-mono-tech text-[10px] text-[#F6F1E9] hover:bg-white/10"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>

        {/* Paint Swatches + Interactive Toggles */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Exterior Swatches */}
          <div className="flex items-center gap-1.5 border-r border-white/15 pr-2.5">
            {EXTERIOR_LIST.map((paint) => {
              const selected = selectedExterior === paint.id;
              return (
                <button
                  key={paint.id}
                  type="button"
                  onClick={() => setExterior(paint.id as ExteriorColorId)}
                  title={paint.name}
                  aria-label={`Paint ${paint.name}`}
                  className={`h-5 w-5 rounded-full border transition-transform ${
                    selected
                      ? 'scale-115 border-[#F6F1E9] ring-2 ring-[#A6263E]'
                      : 'border-white/30 hover:scale-110'
                  }`}
                  style={{ backgroundColor: paint.swatch }}
                />
              );
            })}
          </div>

          {/* Lights Toggle */}
          <button
            type="button"
            onClick={toggleHeadlights}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              headlightsOn
                ? 'border-[#A6263E] bg-[#A6263E]/30 text-[#F6F1E9]'
                : 'border-white/15 bg-white/5 text-[#CBBBA8] hover:text-[#F6F1E9]'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Lights</span>
          </button>

          {/* Doors Toggle */}
          <button
            type="button"
            onClick={toggleDoors}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              doorsOpen
                ? 'border-[#A6263E] bg-[#A6263E]/30 text-[#F6F1E9]'
                : 'border-white/15 bg-white/5 text-[#CBBBA8] hover:text-[#F6F1E9]'
            }`}
          >
            <DoorOpen className="h-3.5 w-3.5" />
            <span>Doors</span>
          </button>
        </div>
      </div>
    </div>
  );
}
