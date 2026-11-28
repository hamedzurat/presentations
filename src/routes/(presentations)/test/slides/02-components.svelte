<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'dots',
  };
</script>

<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import Progress from '#lib/components/ui/progress/progress.svelte';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-6 sm:p-6">
    <Card.Header>
      <Card.Title class="text-2xl sm:text-3xl">UI components</Card.Title>
      <Card.Description>Existing components, used directly in a slide.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-wrap gap-3">
      <Badge color="yellow">Badge</Badge>
      <Badge color="cyan">Status</Badge>
      <Badge color="green">Ready</Badge>
    </Card.Content>
  </Card.Root>

  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-3 sm:p-6">
    <Card.Header><Card.Title>Buttons</Card.Title></Card.Header>
    <Card.Content class="flex flex-wrap gap-3">
      <Button color="blue">Primary</Button>
      <Button color="white" size="sm">Secondary</Button>
    </Card.Content>
  </Card.Root>

  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-3 sm:p-6">
    <Card.Header><Card.Title>Progress</Card.Title></Card.Header>
    <Card.Content class="space-y-3">
      <Progress value={68} indicatorColor="magenta" trackColor="white" aria-label="Example progress" />
      <p>68% complete</p>
    </Card.Content>
  </Card.Root>
</div>
