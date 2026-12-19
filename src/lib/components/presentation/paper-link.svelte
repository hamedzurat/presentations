<script lang="ts">
  import ExternalLink from '@lucide/svelte/icons/external-link';
  import { Button } from '#lib/components/ui/button/index.js';

  let { href, title, class: className = '' }: { href: string; title: string; class?: string } = $props();
</script>

<Button
  color="white"
  size="icon-sm"
  {href}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={`Open paper: ${title}`}
  title="Open paper"
  class={`absolute top-3 right-3 ${className}`}
>
  <ExternalLink aria-hidden="true" />
</Button>
