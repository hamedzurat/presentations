<script lang="ts">
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';
  import { getContext, onMount, type Component } from 'svelte';
  import { SvelteURL } from 'svelte/reactivity';
  import type { Writable } from 'svelte/store';

  import { goto } from '$app/navigation';

  import { presentationThemeKey, type PresentationTheme, type PresentationThemeState } from './presentation-theme.js';
  import { clampSlide, slideFromHash } from './slide-navigation.js';

  type SlideDefinition = {
    id: string;
    name: string;
    component: Component;
    theme?: Partial<PresentationTheme>;
  };

  let {
    slides,
  }: {
    slides: readonly SlideDefinition[];
  } = $props();

  const themeState = getContext<Writable<PresentationThemeState>>(presentationThemeKey);
  let currentSlide = $state(0);
  let slidePosition = $state([1]);
  const activeSlide = $derived(slides[currentSlide]);
  const CurrentSlide = $derived(activeSlide.component);

  $effect(() => {
    themeState.update((state) => ({
      ...state,
      active: { ...state.defaults, ...activeSlide.theme },
      slideName: activeSlide.name,
    }));
  });

  function goToSlide(index: number, updateHash = true) {
    currentSlide = clampSlide(index, slides.length);
    slidePosition = [currentSlide + 1];

    if (updateHash && typeof window !== 'undefined') {
      const url = new SvelteURL(window.location.href);
      url.hash = slides[currentSlide].id;
      void goto(url.href, { replaceState: true, reset: false });
    }
  }

  function syncSlideFromHash() {
    const index = slideFromHash(window.location.hash, slides);
    if (index >= 0) goToSlide(index, false);
  }

  onMount(() => {
    const index = slideFromHash(window.location.hash, slides);
    goToSlide(index >= 0 ? index : 0, index < 0);
    window.addEventListener('hashchange', syncSlideFromHash);
    return () => window.removeEventListener('hashchange', syncSlideFromHash);
  });

  function handleKeydown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (
      event.target instanceof HTMLElement &&
      event.target.closest(
        'input, textarea, select, button, [role="button"], [role="slider"], [contenteditable="true"], [role="dialog"]',
      )
    )
      return;

    if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      goToSlide(currentSlide - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(slides.length - 1);
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="flex min-h-0 flex-1 flex-col gap-4">
  <section
    aria-label={`Slide ${currentSlide + 1}`}
    aria-roledescription="slide"
    class="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)]"
  >
    {#key currentSlide}
      <CurrentSlide />
    {/key}
  </section>

  <footer
    class="neoretro-clr neoretro-border neoretro-shadow flex h-16 shrink-0 items-center justify-between gap-3 rounded p-2 text-sm sm:gap-5"
    data-color={$themeState.footerColor}
  >
    <Badge
      color={$themeState.footerBadgeColor}
      class="h-9 shrink-0 gap-1.5 px-3 font-mono text-sm tabular-nums"
      aria-live="polite"
    >
      <span>{String(currentSlide + 1).padStart(2, '0')}</span>
      <span aria-hidden="true">/</span>
      <span>{String(slides.length).padStart(2, '0')}</span>
    </Badge>

    <Slider
      color={$themeState.rangeColor}
      min={1}
      max={slides.length}
      step={1}
      bind:value={slidePosition}
      onValueChange={(value) => goToSlide(value[0] - 1)}
      aria-label="Choose slide"
      class="mx-1 min-w-12 flex-1 sm:mx-3"
    />

    <div class="flex shrink-0 items-center gap-2">
      <Button
        color={$themeState.footerButtonColor}
        size="sm"
        aria-label="Previous slide"
        disabled={currentSlide === 0}
        onclick={() => goToSlide(currentSlide - 1)}
      >
        <ChevronLeft aria-hidden="true" />
        <span class="hidden sm:inline">Previous</span>
      </Button>
      <Button
        color={$themeState.footerButtonColor}
        size="sm"
        aria-label="Next slide"
        disabled={currentSlide === slides.length - 1}
        onclick={() => goToSlide(currentSlide + 1)}
      >
        <span class="hidden sm:inline">Next</span>
        <ChevronRight aria-hidden="true" />
      </Button>
    </div>
  </footer>
</div>
