<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'isometric',
  };
</script>

<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const teamMembers = [
    { name: 'Hamed Zurat Bin Hashem', id: '0112330113', seed: '8888' },
    { name: 'Md. Tanvir Hassan', id: '0112330308', seed: 'cobalt-otter-8112' },
    { name: 'Shadman Siam Amin', id: '0112330737', seed: 'mint-badger-63' },
  ] as const;
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 sm:col-span-8 sm:row-span-4 sm:p-8">
    <Card.Header class="space-y-2">
      <Card.Title class="text-3xl font-black tracking-tight sm:text-6xl">Khata Drishti</Card.Title>
      <Card.Description class="text-base font-semibold sm:text-2xl">
        Digitizing Handwritten Examination Scripts
      </Card.Description>
    </Card.Header>
    <Card.Content>
      <p class="text-sm font-medium sm:text-lg">Drishti Labs Ltd. &amp; Padma Education Board</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-4 sm:p-6">
    <Card.Content class="space-y-2 text-center">
      <p class="text-4xl font-black tracking-tight">Group 3</p>
      <p class="text-2xl font-black tracking-tight">Section H</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="blue" class="h-full min-h-0 justify-center p-4 sm:col-span-12 sm:row-span-2 sm:p-5">
    <Card.Content>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {#each teamMembers as member (member.id)}
          <div class="flex items-center gap-4">
            <Avatar.Root class="neoretro-border neoretro-shadow size-16 sm:size-20">
              <Avatar.Fallback seed={member.seed} style="thumbs">
                {member.name.slice(0, 1)}
              </Avatar.Fallback>
            </Avatar.Root>
            <div class="min-w-0 space-y-1">
              <p class="text-base leading-tight font-bold sm:text-xl">{member.name}</p>
              <p class="font-mono text-sm sm:text-base">{member.id}</p>
            </div>
          </div>
        {/each}
      </div>
    </Card.Content>
  </Card.Root>
</div>
