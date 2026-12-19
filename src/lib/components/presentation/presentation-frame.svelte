<script lang="ts">
  import { BackgroundPattern } from '#lib/components/ui/background-pattern/index.js';
  import { ThemePicker } from '#lib/components/ui/style/index.js';
  import type { Color } from '#lib/utils.ts';
  import { setContext, untrack, type Snippet } from 'svelte';
  import { writable } from 'svelte/store';

  import type { PresentationThemeState } from './presentation-theme.js';
  import { presentationThemeKey } from './presentation-theme.js';

  let {
    presentation,
    children,
  }: {
    presentation: {
      title: string;
      colors: {
        header: Color;
        footer: Color;
        range: Color;
        footerBadge: Color;
        footerButton: Color;
      };
    };
    children?: Snippet;
  } = $props();

  const themeState = writable<PresentationThemeState>(
    untrack(() => {
      const defaults = { pattern: 'grid' as const };
      return {
        defaults,
        active: defaults,
        headerColor: presentation.colors.header,
        footerColor: presentation.colors.footer,
        rangeColor: presentation.colors.range,
        footerBadgeColor: presentation.colors.footerBadge,
        footerButtonColor: presentation.colors.footerButton,
        folderName: presentation.title,
        slideName: '',
      };
    }),
  );
  setContext(presentationThemeKey, themeState);
</script>

<main class="bg-background text-foreground relative isolate flex h-dvh min-h-0 flex-col overflow-hidden p-4">
  <BackgroundPattern pattern={$themeState.active.pattern} size={24} class="text-bright-black" aria-hidden="true" />

  <div class="relative z-10 flex min-h-0 flex-1 flex-col gap-4">
    <header
      class="neoretro-clr neoretro-border neoretro-shadow flex h-16 shrink-0 items-center justify-between gap-4 rounded p-2"
      data-color={$themeState.headerColor}
    >
      <h1 class="my-auto flex min-w-0 flex-1 items-center gap-2 text-sm leading-normal sm:text-base">
        <span class="min-w-0 truncate font-semibold">{$themeState.folderName}</span>
        {#if $themeState.slideName}
          <span aria-hidden="true" class="shrink-0">/</span>
          <span class="min-w-0 truncate font-normal">{$themeState.slideName}</span>
        {/if}
      </h1>
      <ThemePicker />
    </header>

    <div class="flex min-h-0 flex-1 flex-col">
      {@render children?.()}
    </div>
  </div>
</main>
