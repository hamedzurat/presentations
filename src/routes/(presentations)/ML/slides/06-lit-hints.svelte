<script lang="ts">
  import PaperLink from '#lib/components/presentation/paper-link.svelte';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="magenta" class="relative h-full min-h-0 justify-center p-4 sm:col-span-12 sm:row-span-2 sm:p-6">
    <PaperLink href="https://arxiv.org/abs/2203.14465" title="STaR" />
    <Card.Header><Card.Title class="text-2xl sm:text-3xl">STaR (2022)</Card.Title></Card.Header>
    <Card.Content>
      <p class="text-base sm:text-lg">
        The model generates reasoning. When an answer is wrong, it regenerates the reasoning from the correct answer.
        This step is called rationalization. The model then trains on the correct reasoning. It matches a model 30×
        larger on CommonsenseQA.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="cyan" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <PaperLink href="https://cs224r.stanford.edu/spring_2025/projects/pdfs/224Final__1_.pdf" title="CS224R" />
    <Card.Header><Card.Title>CS224R (2025)</Card.Title></Card.Header>
    <Card.Content>
      <p>It trains on hinted solutions with the hints removed. The hint-free score rises from 0.37 to 0.42.</p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <PaperLink href="https://arxiv.org/abs/2602.04942" title="Privileged-info distillation" />
    <Card.Header><Card.Title>Privileged-info distillation (2026)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        A teacher sees privileged information, and a student does not. Both are trained together. The method beats SFT
        followed by RL.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="green" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <PaperLink href="https://arxiv.org/abs/2605.21127" title="Reasoning-trace collapse" />
    <Card.Header><Card.Title>Reasoning-trace collapse (2026)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        Answer-only fine-tuning suppresses reasoning traces, even when accuracy stays high. Loss masking reduces the
        effect.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="blue" class="relative h-full min-h-0 justify-center p-4 sm:col-span-12 sm:row-span-2 sm:p-6">
    <PaperLink href="https://arxiv.org/abs/2510.20975" title="REX86" />
    <Card.Header><Card.Title class="text-2xl sm:text-3xl">REX86 (ACSAC 2025)</Card.Title></Card.Header>
    <Card.Content>
      <p class="text-base sm:text-lg">
        It fine-tunes eight open coder models with LoRA, using 5,981 x86 examples. Qwen2.5-Coder-7B performs best.
      </p>
    </Card.Content>
  </Card.Root>
</div>
