'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
type Inputs = Record<string, string | number>;
type State = {
  collapsed: boolean;
  width: number;
  focus: boolean;
  font: number;
  tabs: string[];
  inputs: Record<number, Inputs>;
  shared: Inputs;
  setCollapsed: (v: boolean) => void;
  setWidth: (v: number) => void;
  setFocus: (v: boolean) => void;
  setFont: (v: number) => void;
  visit: (id: string) => void;
  close: (id: string) => void;
  setInputs: (id: number, v: Inputs) => void;
  setShared: (v: Inputs) => void;
};
export const useWorkspace = create<State>()(
  persist(
    (set) => ({
      collapsed: false,
      width: 282,
      focus: false,
      font: 15,
      tabs: [],
      inputs: {},
      shared: {},
      setCollapsed: (v) => set({ collapsed: v }),
      setWidth: (v) => set({ width: Math.max(220, Math.min(420, v)) }),
      setFocus: (v) => set({ focus: v }),
      setFont: (v) => set({ font: Math.max(12, Math.min(22, v)) }),
      visit: id => set(s => ({
    tabs: s.tabs.includes(id)
        ? s.tabs
        : [...s.tabs, id].slice(-20)
})),
      close: (id) => set((s) => ({ tabs: s.tabs.filter((x) => x !== id) })),
      setInputs: (id, v) => set((s) => ({ inputs: { ...s.inputs, [id]: v } })),
      setShared: (v) => set({ shared: v }),
    }),
    {
      name: 'systemcraft-modular-workspace',
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
