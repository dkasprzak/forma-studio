'use client';

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
} from 'motion/react';
import * as m from 'motion/react-m';
import Image from 'next/image';
import {
  createContext,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Photograph } from '@/components/ui/photograph';
import type { Photo } from '@/types/project';

const GalleryContext = createContext<((src: string) => void) | null>(null);

const SWIPE_DISTANCE = 50;

/** Wraps a project page. Every GalleryPhoto inside opens the shared viewer. */
export function GalleryProvider({
  photos,
  children,
}: {
  photos: readonly Photo[];
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? undefined : photos[index];

  const open = useMemo(
    () => (src: string) => {
      setIndex(photos.findIndex((item) => item.src === src));
      dialogRef.current?.showModal();
    },
    [photos],
  );

  const move = (step: number) =>
    setIndex((current) =>
      current === null
        ? null
        : (current + step + photos.length) % photos.length,
    );

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  };

  const onTouchEnd = (event: TouchEvent) => {
    const end = event.changedTouches[0]?.clientX;
    if (touchStart.current === null || end === undefined) return;
    const distance = end - touchStart.current;
    touchStart.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) move(distance < 0 ? 1 : -1);
  };

  const buttonClass =
    'min-h-12 px-3 font-medium underline-offset-[0.3em] hover:underline';

  return (
    <GalleryContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label="Galeria zdjęć"
        onKeyDown={onKeyDown}
        onClose={() => setIndex(null)}
        className="on-ground fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ziemia text-mgla"
      >
        {photo && index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-3 py-2 md:px-6">
              <p className="px-3 tabular">
                {index + 1} z {photos.length}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className={buttonClass}
              >
                Zamknij
              </button>
            </div>
            <div
              className="relative min-h-0 grow"
              onTouchStart={(event) => {
                touchStart.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={onTouchEnd}
            >
              <LazyMotion features={domAnimation} strict>
                <MotionConfig reducedMotion="user">
                  <AnimatePresence initial={false}>
                    <m.div
                      key={photo.src}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="100vw"
                        className="object-contain"
                      />
                    </m.div>
                  </AnimatePresence>
                </MotionConfig>
              </LazyMotion>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 px-3 py-2 md:px-6">
              <p aria-live="polite" className="px-3 py-2">
                {photo.caption}
              </p>
              <div className="flex">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className={buttonClass}
                >
                  Poprzednie
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className={buttonClass}
                >
                  Następne
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </GalleryContext>
  );
}

interface GalleryPhotoProps {
  photo: Photo;
  sizes: string;
  ratio?: string;
  priority?: boolean;
  caption?: boolean;
  className?: string;
}

export function GalleryPhoto({
  photo,
  sizes,
  ratio,
  priority,
  caption = true,
  className = '',
}: GalleryPhotoProps) {
  const open = useContext(GalleryContext);

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => open?.(photo.src)}
        aria-label={`Powiększ zdjęcie: ${photo.alt}`}
        className={`block w-full cursor-zoom-in ${priority ? '' : 'photo-reveal'}`}
      >
        <Photograph
          photo={photo}
          sizes={sizes}
          ratio={ratio}
          priority={priority}
          alt=""
        />
      </button>
      {caption && (
        <figcaption className="mt-3 type-note text-lupek">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}
