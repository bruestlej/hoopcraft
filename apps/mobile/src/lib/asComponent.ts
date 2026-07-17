import type { ComponentType, ReactNode } from 'react';

/** Soften RN / SVG class component typing under React 19. */
export function asComponent<P>(Component: unknown): ComponentType<P & { children?: ReactNode }> {
  return Component as ComponentType<P & { children?: ReactNode }>;
}
