import { createContext, useContext } from 'react';

interface ScrollContextValue {
  scrollEl: HTMLElement | null;
}

export const ScrollContext = createContext<ScrollContextValue>({
  scrollEl: null,
});

export function useScrollContainer(): HTMLElement | null {
  return useContext(ScrollContext).scrollEl;
}
