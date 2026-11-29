<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'stars',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 place-items-center">
  <Card.Root color="white" class="grid size-full place-items-center">
    <h2 class="text-5xl font-black tracking-tight sm:text-8xl">Thank You</h2>
  </Card.Root>
</div>
