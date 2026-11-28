export function clampSlide(index: number, count: number): number {
  return Math.max(0, Math.min(count - 1, index));
}

export function slideFromHash(hash: string, slides: readonly { id: string }[]): number {
  try {
    hash = decodeURIComponent(hash.slice(1)).trim();
  } catch {
    return -1;
  }

  if (/^\d+$/.test(hash)) {
    const page = Number(hash);
    return page >= 1 && page <= slides.length ? page - 1 : -1;
  }
  return slides.findIndex((slide) => slide.id.toLowerCase() === hash.toLowerCase());
}
