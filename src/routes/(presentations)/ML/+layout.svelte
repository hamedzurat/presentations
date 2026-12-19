<script lang="ts">
  import PresentationFrame from '#lib/components/presentation/presentation-frame.svelte';

  import type { LayoutProps } from './$types';
  import { presentation } from './presentation.js';

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <title>{presentation.title} · Zurat's Presentations</title>
  <meta name="description" content={presentation.description} />
  <meta property="og:site_name" content="Zurat's Presentations" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content={presentation.title} />
  <meta property="og:description" content={presentation.description} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={presentation.title} />
  <meta name="twitter:description" content={presentation.description} />
</svelte:head>

<PresentationFrame {presentation}>
  {@render children?.()}
</PresentationFrame>
