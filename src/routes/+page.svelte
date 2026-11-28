<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { ThemePicker } from '#lib/components/ui/style/index.js';

  import { presentations } from './(presentations)/index.js';
</script>

<svelte:head>
  <title>Presentations by Zurat</title>
  <meta
    name="description"
    content="Explore presentation decks by Zurat, including a case study on modernizing public examination result processing."
  />
  <meta property="og:site_name" content="Zurat's Presentations" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Presentations by Zurat" />
  <meta
    property="og:description"
    content="Explore presentation decks by Zurat, including a case study on modernizing public examination result processing."
  />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="Presentations by Zurat" />
  <meta
    name="twitter:description"
    content="Explore presentation decks by Zurat, including a case study on modernizing public examination result processing."
  />
</svelte:head>

<div class="bg-background text-foreground min-h-dvh">
  <main class="mx-auto flex min-h-dvh w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:py-12">
    <Card.Root color="cyan" class="flex flex-row items-center justify-between gap-4 p-4 sm:p-6">
      <h1 class="my-auto flex items-center text-lg leading-normal font-black tracking-tight sm:text-2xl">
        Zurat's Presentations
      </h1>
      <ThemePicker />
    </Card.Root>

    <section aria-label="Presentations">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {#each presentations as presentation (presentation.href)}
          <Card.Root color={presentation.colors.catalog} class="h-full">
            <Card.Header class="flex flex-row items-start gap-3">
              <Avatar.Root class="neoretro-border neoretro-shadow size-12">
                <Avatar.Fallback seed={presentation.title} style="glyphs">
                  {presentation.title.slice(0, 1)}
                </Avatar.Fallback>
              </Avatar.Root>
              <div class="min-w-0 space-y-1">
                <Card.Title>{presentation.title}</Card.Title>
                <Card.Description>{presentation.description}</Card.Description>
              </div>
            </Card.Header>
            <Card.Footer class="mt-auto w-full">
              <Button color="white" href={presentation.href} class="w-full">Open presentation</Button>
            </Card.Footer>
          </Card.Root>
        {/each}
      </div>
    </section>
  </main>
</div>
