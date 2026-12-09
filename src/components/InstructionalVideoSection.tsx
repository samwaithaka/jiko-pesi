import {useEffect, useState} from 'react';
import {Pause, Play, RotateCcw, Flame, Wind, CheckCircle2} from 'lucide-react';
import {ResilientImage} from './ResilientImage';

interface WalkthroughStep {
  id: number;
  startSec: number;
  endSec: number;
  title: string;
  firewoodNote: string;
  charcoalNote: string;
}

const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    id: 1,
    startSec: 0,
    endSec: 20,
    title: '01. Load Your Preferred Fuel',
    firewoodNote:
      'Slide 2–3 small pieces of dry firewood into the front opening—no heavy splitting required.',
    charcoalNote:
      'Pour a small handful of charcoal into the top chamber through the pot-support ring.',
  },
  {
    id: 2,
    startSec: 20,
    endSec: 40,
    title: '02. Light Effortlessly in Seconds',
    firewoodNote:
      'Tuck a small scrap of paper or dry twigs beneath the sticks and strike a single match.',
    charcoalNote:
      'Place a single lit ember or paper starter under the grate—bottom air holes draw oxygen immediately.',
  },
  {
    id: 3,
    startSec: 40,
    endSec: 60,
    title: '03. Clean Gasification & Fast Cooking',
    firewoodNote:
      'Secondary air swirls upward to burn smoke before it leaves the rim—heating sufurias fast with clean flame.',
    charcoalNote:
      'Steady, concentrated heat boils water for tea or cooks nduma and githeri using half the usual charcoal.',
  },
];

export function InstructionalVideoSection() {
  const [isActivated, setIsActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [fuelType, setFuelType] = useState<'firewood' | 'charcoal'>('firewood');

  useEffect(() => {
    if (!isActivated || !isPlaying) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= 60) {
          setIsPlaying(false);
          return 60;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isActivated, isPlaying]);

  const activeStep =
    WALKTHROUGH_STEPS.find(
      (s) => elapsedSeconds >= s.startSec && elapsedSeconds < s.endSec
    ) || WALKTHROUGH_STEPS[WALKTHROUGH_STEPS.length - 1];

  const handleStartVideo = () => {
    setIsActivated(true);
    setElapsedSeconds(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (elapsedSeconds >= 60) {
      setElapsedSeconds(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section
      id="how-it-works"
      className="border-y border-[#1F1D1A]/10 bg-[#EFEAE1] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium tracking-wide text-[#1B4332]">
            Simple, Familiar, Effortless
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1D1A] sm:text-4xl [text-wrap:balance]">
            See How Easy It Is to Light and Cook
          </h2>
        </div>

        {/* 16:9 Responsive Video Player Frame */}
        <div className="overflow-hidden rounded-2xl border border-[#1F1D1A]/12 bg-[#1F1D1A] shadow-sm">
          <div className="relative aspect-video w-full overflow-hidden">
            <ResilientImage
              src="/src/assets/images/jiko_pesi_lighting_tutorial_1795442524329.jpg"
              alt="Kenyan grandmother effortlessly lighting the stainless steel Jiko Pesi stove on a sunlit veranda"
              fallbackTitle="60-Second Jiko Pesi Lighting Walkthrough"
              className={`h-full w-full object-cover transition-transform duration-500 ${
                isActivated ? 'scale-[1.03] brightness-75' : 'brightness-95'
              }`}
            />

            {/* Measured Scrim */}
            <div
              className={`absolute inset-0 transition-opacity duration-200 ${
                isActivated
                  ? 'bg-gradient-to-t from-black/90 via-black/45 to-black/35'
                  : 'bg-gradient-to-t from-black/70 via-black/20 to-transparent'
              }`}
            />

            {!isActivated ? (
              /* Thumbnail Play Overlay */
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <button
                  type="button"
                  onClick={handleStartVideo}
                  aria-label="Play 60-second lighting walkthrough"
                  className="group flex h-20 w-20 items-center justify-center rounded-full bg-[#EA580C] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-95"
                >
                  <Play className="ml-1 h-8 w-8 fill-current" />
                </button>
                <span className="mt-4 text-sm font-medium text-white/95">
                  Play 60-Second Walkthrough
                </span>
              </div>
            ) : (
              /* Interactive 60-Second Guided Walkthrough Player */
              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-7">
                {/* Top Bar inside Player */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-white/90">
                    <Flame className="h-4 w-4 text-[#FB923C]" />
                    <span>60-Second Guided Walkthrough</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatTime(elapsedSeconds)} / 1:00
                    </span>
                  </div>

                  {/* Fuel Toggle inside Walkthrough */}
                  <div
                    role="group"
                    aria-label="Select fuel demonstration"
                    className="inline-flex rounded-lg bg-black/55 p-1 backdrop-blur-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setFuelType('firewood')}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        fuelType === 'firewood'
                          ? 'bg-[#EA580C] text-white'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      Firewood Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => setFuelType('charcoal')}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        fuelType === 'charcoal'
                          ? 'bg-[#EA580C] text-white'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      Charcoal Mode
                    </button>
                  </div>
                </div>

                {/* Active Step Instruction Card */}
                <div className="mx-auto my-auto max-w-xl rounded-xl border border-white/15 bg-black/65 p-5 text-white backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#FDBA74]">
                    {activeStep.id === 1 && <Flame className="h-4 w-4" />}
                    {activeStep.id === 2 && <Wind className="h-4 w-4" />}
                    {activeStep.id === 3 && (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                    <span>
                      Step {activeStep.id} of 3 ·{' '}
                      {fuelType === 'firewood' ? 'Firewood' : 'Charcoal'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold sm:text-xl">
                    {activeStep.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                    {fuelType === 'firewood'
                      ? activeStep.firewoodNote
                      : activeStep.charcoalNote}
                  </p>

                  {/* Step Quick Jump */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {WALKTHROUGH_STEPS.map((step) => {
                      const isCurrent = step.id === activeStep.id;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => {
                            setElapsedSeconds(step.startSec);
                            setIsPlaying(true);
                          }}
                          className={`rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                            isCurrent
                              ? 'bg-white/20 font-semibold text-white'
                              : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="block tabular-nums text-[11px] text-[#FDBA74]">
                            {formatTime(step.startSec)}
                          </span>
                          <span className="block truncate">
                            {step.title.replace(/^\d+\.\s*/, '')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Player Controls */}
                <div className="space-y-2.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full bg-[#EA580C] transition-all duration-300"
                      style={{width: `${(elapsedSeconds / 60) * 100}%`}}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/25 transition-colors whitespace-nowrap shrink-0"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            <span>
                              {elapsedSeconds >= 60 ? 'Replay' : 'Play'}
                            </span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setElapsedSeconds(0);
                          setIsPlaying(true);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-white/80 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Restart</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setIsActivated(false);
                      }}
                      className="text-xs text-white/75 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-[#57534E]">
          Watch a 60-second walkthrough on lighting the Jiko Pesi with firewood
          or charcoal.
        </p>
      </div>
    </section>
  );
}
