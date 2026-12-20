<script lang="ts">
  import FlowDiagram from '#lib/components/presentation/flow-diagram.svelte';
  import type { FlowEdge, FlowNode } from '#lib/components/presentation/flow-diagram.types.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const nodes: FlowNode[] = [
    { id: 'A', label: 'Training dataset', color: 'blue' },
    { id: 'B', label: '~50% synthetic', color: 'magenta' },
    { id: 'C', label: '~50% real-world', color: 'green' },
    { id: 'D', label: 'Single concepts' },
    { id: 'E', label: '2–6 interacting concepts' },
    { id: 'F', label: 'Medium programs ~1K LOC' },
    { id: 'G', label: 'Large programs ~20K LOC' },
    { id: 'H', label: 'Open-source projects' },
    { id: 'I', label: 'Real-world libraries' },
    { id: 'J', label: 'Complex applications' },
    { id: 'K', label: 'Source programs', color: 'yellow' },
    { id: 'L', label: 'Compiled variants: GCC O0, Clang O3, GCC Oz, AVX2, inlining and LTO', color: 'cyan' },
  ];
  const edges: FlowEdge[] = [
    { from: 'A', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'B', to: 'D' },
    { from: 'B', to: 'E' },
    { from: 'B', to: 'F' },
    { from: 'B', to: 'G' },
    { from: 'C', to: 'H' },
    { from: 'C', to: 'I' },
    { from: 'C', to: 'J' },
    { from: 'D', to: 'K' },
    { from: 'E', to: 'K' },
    { from: 'F', to: 'K' },
    { from: 'G', to: 'K' },
    { from: 'H', to: 'K' },
    { from: 'I', to: 'K' },
    { from: 'J', to: 'K' },
    { from: 'K', to: 'L' },
  ];
</script>

<Card.Root color="white" class="h-full min-h-0 overflow-hidden p-0">
  <FlowDiagram {nodes} {edges} direction="LR" />
</Card.Root>
