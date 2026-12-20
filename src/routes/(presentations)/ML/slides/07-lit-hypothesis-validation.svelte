<script lang="ts">
  import PaperLink from '#lib/components/presentation/paper-link.svelte';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="cyan" class="relative h-full min-h-0 justify-center p-4 sm:col-span-8 sm:row-span-6 sm:p-6">
    <PaperLink href="https://arxiv.org/abs/2611.14946" title="LOHRE" />
    <Card.Header><Card.Title class="text-2xl sm:text-4xl">LOHRE (2026)</Card.Title></Card.Header>
    <Card.Content>
      <p class="text-base sm:text-xl">
        It runs a hypothesize, validate, and refine loop. Inferred data-structure layouts are tested by emulating the
        program on paired inputs. Structural accuracy on RealType is 57.85%. Without dynamic validation, it drops to
        19.28%.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://doi.org/10.1145/3728958" title="DecLLM" />
    <Card.Header><Card.Title>DecLLM (FSE 2025)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        It repairs decompiler output using static recompilation and runtime feedback. Off-the-shelf LLMs reach about 70%
        recompilation success.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="blue" class="relative h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-5">
    <PaperLink href="https://arxiv.org/abs/2608.27981" title="CHISEL" />
    <Card.Header><Card.Title>CHISEL (2026)</Card.Title></Card.Header>
    <Card.Content>
      <p>
        It recovers source code from Ghidra pseudo-C, guided by compiler and fuzzer feedback. Re-executability reaches
        79.8% on 120 functions.
      </p>
    </Card.Content>
  </Card.Root>
</div>
