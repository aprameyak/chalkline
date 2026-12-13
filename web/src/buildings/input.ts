import type { Point2 } from './geometry.ts';
export type Pointer = {
    clientX: number;
    clientY: number;
};
export const CLICK_SLOP_PX = 5;
const ARROWS: Record<string, Point2> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
export function isClick(down: Pointer, up: Pointer): boolean {
    return Math.hypot(up.clientX - down.clientX, up.clientY - down.clientY) <= CLICK_SLOP_PX;
}
export function shareUnder(element: Element, pointer: Pointer): Point2 | null {
    const edges = element.getBoundingClientRect();
    if (edges.width === 0 || edges.height === 0) {
        return null;
    }
    return [(pointer.clientX - edges.left) / edges.width, (pointer.clientY - edges.top) / edges.height];
}
export function arrowOf(key: string): Point2 | null {
    return ARROWS[key] ?? null;
}
