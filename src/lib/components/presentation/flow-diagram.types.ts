import type { Color } from '#lib/utils.ts';

export type FlowNode = { id: string; label: string; color?: Color; decision?: boolean };
export type FlowEdge = { from: string; to: string; label?: string };
