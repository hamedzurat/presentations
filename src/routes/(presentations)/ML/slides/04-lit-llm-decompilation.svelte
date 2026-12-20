<script lang="ts">
  import PaperLink from '#lib/components/presentation/paper-link.svelte';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="magenta" class="relative h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-3 sm:p-6">
    <PaperLink href="https://aclanthology.org/2024.emnlp-main.203/" title="LLM4Decompile" />
    <Card.Header><Card.Title class="text-2xl sm:text-4xl">LLM4Decompile (EMNLP 2024)</Card.Title></Card.Header>
    <Card.Content>
      <p class="text-base sm:text-lg">
        It trains decompiler LLMs from 1.3B to 33B parameters. The Ref variant refines Ghidra output and beats the End
        variant by 16.2%.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="green" class="relative h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-3 sm:p-6">
    <PaperLink href="https://www.ndss-symposium.org/wp-content/uploads/2024-401-paper.pdf" title="DeGPT" />
    <Card.Header><Card.Title class="text-2xl sm:text-4xl">DeGPT (NDSS 2024)</Card.Title></Card.Header>
    <Card.Content>
      <p class="text-base sm:text-lg">
        Three LLM roles refine Ghidra output: a referee, an advisor, and an operator. Cognitive burden drops by 24.4%.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://arxiv.org/abs/2506.10125" title="D-LiFT" />
    <Card.Header><Card.Title>D-LiFT (2025)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        It scores readability only after an accuracy check. It improves 68.2% of the functions the native decompiler
        produces.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="blue" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://arxiv.org/abs/2505.16366" title="ReCopilot" />
    <Card.Header><Card.Title>ReCopilot (2025)</Card.Title></Card.Header>
    <Card.Content>
      <p>A binary-specific LLM for naming in decompiled pseudo-code. It improves recovery by 13% over baselines.</p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="white" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://arxiv.org/abs/2606.06838" title="Quantitative readability" />
    <Card.Header><Card.Title>Quantitative readability (2026)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        LLM agents refine decompiled C. A readability score counts only when the structure still matches the original.
      </p>
    </Card.Content>
  </Card.Root>
</div>
