<script lang="ts">
  import PaperLink from '#lib/components/presentation/paper-link.svelte';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="blue" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-6 sm:p-6">
    <PaperLink href="https://arxiv.org/abs/2505.12668" title="Decompile-Bench" />
    <Card.Header><Card.Title class="text-2xl sm:text-4xl">Decompile-Bench (2025)</Card.Title></Card.Header>
    <Card.Content>
      <p class="text-base sm:text-xl">
        It contains 2M binary–source function pairs from permissively licensed GitHub projects. Fine-tuning on it gives
        about 20% higher re-executability than prior benchmarks.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://doi.org/10.1145/3520312.3534867" title="ExeBench" />
    <Card.Header><Card.Title>ExeBench (MAPS 2022)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        It pairs real GitHub C functions with input and output examples, so they can run. It has 700k executable
        functions. Missing dependencies are filled in.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="green" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://arxiv.org/abs/2604.27319" title="REBench" />
    <Card.Header><Card.Title>REBench (AIware 2026)</Card.Title></Card.Header>
    <Card.Content>
      <p>A benchmark for type and name recovery on stripped binaries. Complex tasks remain hard for LLMs.</p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="magenta" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://kevinkoo001.github.io/assets/pdf/fse24-r2i.pdf" title="R2I" />
    <Card.Header><Card.Title>R2I (FSE 2024)</Card.Title></Card.Header>
    <Card.Content>
      <p>A relative readability index built from 31 AST features. It tracks obfuscation and decompiler updates.</p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="white" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://aclanthology.org/2023.acl-long.754/" title="Self-Instruct" />
    <Card.Header><Card.Title>Self-Instruct (ACL 2023)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        GPT-3 writes its own instructions and filters them. Fine-tuning on the result gives a 33% gain on
        Super-NaturalInstructions.
      </p>
    </Card.Content>
  </Card.Root>
</div>
