<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import dagre from 'dagre';
  import { onMount } from 'svelte';

  import type { FlowEdge, FlowNode } from './flow-diagram.types.js';

  let { nodes, edges, direction = 'TB' }: { nodes: FlowNode[]; edges: FlowEdge[]; direction?: 'TB' | 'LR' } = $props();

  const CHAR_W = 8.5;
  const LINE_H = 24;
  const MIN_SCALE = 0.2;
  const MAX_SCALE = 3;
  const uid = `flow-${Math.random().toString(36).slice(2, 8)}`;

  // Node sizes are estimated from label length, then dagre places the nodes.
  const graph = $derived.by(() => {
    const g = new dagre.graphlib.Graph();
    g.setGraph({ rankdir: direction, nodesep: 40, ranksep: 70, marginx: 24, marginy: 24 });
    g.setDefaultEdgeLabel(() => ({}));
    const sizes: Record<string, { w: number; h: number }> = {};
    for (const n of nodes) {
      const w = Math.min(260, Math.max(150, n.label.length * CHAR_W + 40));
      const lines = Math.ceil((n.label.length * CHAR_W) / (w - 32));
      const h = Math.max(56, lines * LINE_H + 28);
      sizes[n.id] = { w, h };
      g.setNode(n.id, { width: w, height: h });
    }
    for (const e of edges) g.setEdge(e.from, e.to, {});
    dagre.layout(g);

    const { width, height } = g.graph();
    return {
      width: width ?? 0,
      height: height ?? 0,
      nodes: nodes.map((n) => {
        const p = g.node(n.id);
        const size = sizes[n.id];
        return { ...n, x: p.x - size.w / 2, y: p.y - size.h / 2, w: size.w, h: size.h };
      }),
      edges: edges.map((e) => {
        const pts = g.edge(e.from, e.to).points as { x: number; y: number }[];
        const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
        const mid = pts[Math.floor(pts.length / 2)];
        return { ...e, d, mx: mid.x, my: mid.y };
      }),
    };
  });

  // View state: the graph is drawn at (tx, ty) with the given scale, origin top-left.
  let viewport: HTMLDivElement | undefined = $state();
  let scale = $state(1);
  let tx = $state(0);
  let ty = $state(0);
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  function fit() {
    if (!viewport) return;
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    if (!vw || !vh || !graph.width || !graph.height) return;
    scale = Math.min(vw / graph.width, vh / graph.height, 1);
    tx = (vw - graph.width * scale) / 2;
    ty = (vh - graph.height * scale) / 2;
  }

  // Zoom around a point in viewport coordinates, keeping that point still under the cursor.
  function zoomAt(px: number, py: number, factor: number) {
    const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * factor));
    const ratio = next / scale;
    tx = px - (px - tx) * ratio;
    ty = py - (py - ty) * ratio;
    scale = next;
  }

  function zoomCenter(factor: number) {
    if (!viewport) return;
    zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, factor);
  }

  function onWheel(event: WheelEvent) {
    event.preventDefault();
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    zoomAt(event.clientX - rect.left, event.clientY - rect.top, event.deltaY < 0 ? 1.15 : 1 / 1.15);
  }

  function onPointerDown(event: PointerEvent) {
    window.getSelection()?.removeAllRanges();
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent) {
    if (!dragging) return;
    tx += event.clientX - lastX;
    ty += event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
  }

  function onPointerUp() {
    dragging = false;
  }

  onMount(() => {
    if (!viewport) return;
    const el = viewport;
    el.addEventListener('wheel', onWheel, { passive: false });
    fit();
    const observer = new ResizeObserver(() => fit());
    observer.observe(el);
    return () => {
      el.removeEventListener('wheel', onWheel);
      observer.disconnect();
    };
  });
</script>

<div class="relative size-full min-h-0 overflow-hidden">
  <div
    bind:this={viewport}
    class="absolute inset-0 cursor-grab touch-none select-none active:cursor-grabbing"
    role="application"
    aria-label="Diagram: drag to pan, scroll to zoom"
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
    onselectstart={(event) => event.preventDefault()}
    ondragstart={(event) => event.preventDefault()}
  >
    <div
      class="absolute top-0 left-0"
      style="width: {graph.width}px; height: {graph.height}px; transform-origin: 0 0; transform: translate({tx}px, {ty}px) scale({scale});"
    >
      <svg class="absolute top-0 left-0 overflow-visible" width={graph.width} height={graph.height} aria-hidden="true">
        <defs>
          <marker
            id="{uid}-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="8"
            markerHeight="8"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        {#each graph.edges as e (e.from + '->' + e.to)}
          <path d={e.d} fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#{uid}-arrow)" />
          {#if e.label}
            <text x={e.mx} y={e.my - 8} text-anchor="middle" font-size="16" font-weight="600" fill="currentColor">
              {e.label}
            </text>
          {/if}
        {/each}
      </svg>
      {#each graph.nodes as n (n.id)}
        <div
          class={[
            'neoretro-border neoretro-clr neoretro-shadow absolute flex items-center justify-center rounded px-4 text-center text-base leading-snug font-semibold',
            n.decision && 'border-dashed',
          ]}
          data-color={n.color ?? 'white'}
          style="left: {n.x}px; top: {n.y}px; width: {n.w}px; height: {n.h}px;"
        >
          {n.label}
        </div>
      {/each}
    </div>
  </div>
  <div class="absolute right-3 bottom-3 flex gap-2">
    <Button color="white" size="icon-sm" type="button" aria-label="Zoom in" onclick={() => zoomCenter(1.25)}>+</Button>
    <Button color="white" size="icon-sm" type="button" aria-label="Zoom out" onclick={() => zoomCenter(1 / 1.25)}>
      −
    </Button>
    <Button color="white" size="sm" type="button" onclick={fit}>Fit</Button>
  </div>
</div>
