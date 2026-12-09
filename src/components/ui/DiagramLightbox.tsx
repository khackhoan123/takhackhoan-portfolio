'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';

export interface ActiveDiagram {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

interface DiagramLightboxProps {
  diagram: ActiveDiagram | null;
  onClose: () => void;
}

export default function DiagramLightbox({ diagram, onClose }: DiagramLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (diagram) {
      setZoomed(false);
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [diagram]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={diagram?.title ?? 'Architecture Diagram'}
      className="m-auto w-[min(96vw,1320px)] max-h-[92vh] rounded-xl bg-slate-900 border border-slate-700/80 p-0 text-slate-100 shadow-2xl overflow-hidden backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm"
    >
      {diagram && (
        <div className="flex flex-col max-h-[92vh]">
          <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-slate-700/80 bg-slate-900 shrink-0">
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-semibold text-slate-50 truncate">
                {diagram.title}
              </h3>
              <p className="font-mono text-[11px] text-slate-400 truncate">{diagram.subtitle}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-pressed={zoomed}
                aria-label={zoomed ? 'Fit diagram to viewport' : 'Zoom diagram to 100%'}
                className="inline-flex items-center gap-1.5 px-2.5 min-h-[36px] rounded-lg bg-slate-800 border border-slate-700 hover:border-orange-400/60 hover:bg-slate-700 text-xs font-mono text-slate-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">100%</span>
                  </>
                )}
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close diagram"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 hover:border-orange-400/60 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="overflow-auto bg-[#0f172a] p-3 sm:p-5">
            <div className={zoomed ? 'min-w-[1280px]' : 'w-full min-w-[680px] sm:min-w-0'}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={diagram.src}
                alt={diagram.alt}
                width={1280}
                height={752}
                className={`block h-auto rounded-lg border border-slate-700/70 ${
                  zoomed ? 'w-[1280px] max-w-none' : 'w-full'
                }`}
              />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
