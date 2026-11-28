<script lang="ts">
  import PresentationFrame from '#lib/components/presentation/presentation-frame.svelte';

  import type { LayoutProps } from './$types';
  import { presentation } from './presentation.js';

  let { children }: LayoutProps = $props();
</script>

<PresentationFrame {presentation}>
  {@render children?.()}
</PresentationFrame>
