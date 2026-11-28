<script lang="ts">
  import PresentationDeck from '#lib/components/presentation/presentation-deck.svelte';

  import { slides } from './slides/index.js';
</script>

<PresentationDeck {slides} />
