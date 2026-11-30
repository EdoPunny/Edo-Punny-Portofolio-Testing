import { useEffect, useState } from 'react';
import { STITCH_IMAGES } from '../data/assetsData';
import { SmartImage } from './SmartImage';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenExplore: () => void;
}

const REEL_FRAMES = [
  {
    id: 'citadel',
    label: 'Citadel Dusk 3D Kit',
    src: STITCH_IMAGES.showreelBanner,
    caption: 'Modify-able 3D Models, 2D Assets, PBR Textures & Copyright-Free Sound FX',
    badge: 'INDIE READY',
  },
  {
    id: 'shattered',
    label: 'Shattered Crown Ruins',
    src: STITCH_IMAGES.shatteredCrown,
    caption: '32 Snap-Ready Floating Temple Pieces with Clean Quad Topology',
    badge: '14.2K TRIS',
  },
  {
    id: 'owl',
    label: 'Clockwork Owl Rig',
    src: STITCH_IMAGES.clockworkOwl,
    caption: 'Rigged Steampunk Companion with Non-Destructive Blender Modifiers',
    badge: 'RIGGED 3D',
  },
  {
    id: 'neon',
    label: 'Neon Fable Sprites',
    src: STITCH_IMAGES.neonFable,
    caption: 'Layered Cyberpunk Parallax Backgrounds & Modular UI Frames',
    badge: '4K PSD/PNG',
  },
];

export function ShowreelModal({ isOpen, onClose, onOpenExplore }: ShowreelModalProps) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeFrame = REEL_FRAMES[frameIndex];

  return (
    <div
      id="showreel-modal"
      className="fixed inset-0 z-50 bg-dark-background/80 flex items-center justify-center p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showreel-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <h3
            id="showreel-modal-title"
            className="font-headline text-title-lg text-dark-on-surface uppercase"
          >
            Modelite.ga — Asset Showcase Reel
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close showreel modal"
            className="w-9 h-9 rounded-full bg-dark-surface-container-high text-dark-on-surface flex items-center justify-center hover:bg-accent-lime hover:text-on-accent-lime transition-colors duration-state-change cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="aspect-[16/9] w-full rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container relative">
          <SmartImage
            src={activeFrame.src}
            alt={`Showreel preview: ${activeFrame.label}`}
            className="w-full h-full object-cover"
            fallbackLabel={activeFrame.label}
          />
          <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md rounded-md bg-dark-background/90 border border-dark-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-dark-on-surface">
              {activeFrame.caption}
            </span>
            <span className="font-label text-label-sm text-accent-lime whitespace-nowrap shrink-0">
              {activeFrame.badge}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-xs">
            {REEL_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setFrameIndex(idx)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === frameIndex
                    ? 'bg-accent-lime text-on-accent-lime'
                    : 'bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant hover:border-accent-lime hover:text-accent-lime'
                }`}
              >
                {frame.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenExplore();
            }}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-accent-lime hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Browse Full Catalog</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
