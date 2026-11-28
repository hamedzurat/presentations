<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'triangles',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="bright-blue" class="h-full min-h-0 justify-center p-4 sm:col-span-7 sm:row-span-6 sm:p-6">
    <Card.Header>
      <Card.Title class="text-2xl sm:text-4xl">Card colors</Card.Title>
    </Card.Header>
    <Card.Content>
      <p>Each card sets its own color. Header, footer, and range stay in the test folder palette.</p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="magenta" class="h-full min-h-0 justify-center p-4 sm:col-span-5 sm:row-span-3 sm:p-6">
    <Card.Header><Card.Title>Folder colors</Card.Title></Card.Header>
    <Card.Content><p>Magenta header · cyan footer · yellow range</p></Card.Content>
  </Card.Root>
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 sm:col-span-5 sm:row-span-3 sm:p-6">
    <Card.Header><Card.Title>Slide theme</Card.Title></Card.Header>
    <Card.Content><p>Pattern: triangles · card: bright blue</p></Card.Content>
  </Card.Root>
</div>
