export interface Frame {
  /** Upright frames show the companion photograph, the others the cover. */
  upright: boolean;
  span: string;
  ratio: string;
  sizes: string;
}

/**
 * A 3:2 frame on eight columns is as tall as a 3:4 frame on four, so a narrow
 * and a wide photograph fill a whole row. The wide frame sets the height; the
 * narrow one stretches over the gutter. Both need a two-row subgrid (photograph
 * and caption) to share their top and bottom edges.
 */
export const narrowFrame: Frame = {
  upright: true,
  span: 'md:col-span-2 lg:col-span-4',
  ratio: 'aspect-[4/5] md:aspect-auto md:h-full',
  sizes: '(max-width: 767px) 92vw, 31vw',
};

export const wideFrame: Frame = {
  upright: false,
  span: 'md:col-span-4 lg:col-span-8',
  ratio: 'aspect-[3/2]',
  sizes: '(max-width: 767px) 92vw, 62vw',
};

/** A project left without a pair takes the whole row. */
export const fullFrame: Frame = {
  upright: false,
  span: '',
  ratio: 'aspect-[3/2] md:aspect-[16/9] lg:aspect-[2/1]',
  sizes: '92vw',
};
