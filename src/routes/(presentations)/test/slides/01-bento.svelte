<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 sm:col-span-8 sm:row-span-4 sm:p-6">
    <Card.Header>
      <Card.Title class="text-2xl sm:text-4xl">Bento layout</Card.Title>
    </Card.Header>
    <Card.Content>
      <p>Five cards with different sizes. Edit each card and its grid span in this file.</p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <Card.Header><Card.Title>Wide</Card.Title></Card.Header>
    <Card.Content><p>8 × 4</p></Card.Content>
  </Card.Root>
  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <Card.Header><Card.Title>Small</Card.Title></Card.Header>
    <Card.Content><p>4 × 2</p></Card.Content>
  </Card.Root>
  <Card.Root color="blue" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <Card.Header><Card.Title>Small</Card.Title></Card.Header>
    <Card.Content><p>4 × 2</p></Card.Content>
  </Card.Root>
  <Card.Root color="green" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <Card.Header><Card.Title>Small</Card.Title></Card.Header>
    <Card.Content><p>4 × 2</p></Card.Content>
  </Card.Root>
</div>
