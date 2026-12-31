'use client';
import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';
import { Slot } from '@radix-ui/react-slot';
import { PanelLeft } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/lib/utils';
type SidebarContextValue = {
    open: boolean;
    setOpen: (open: boolean) => void;
    toggleSidebar: () => void;
};
const SidebarContext = React.createContext<SidebarContextValue | null>(null);
export function useSidebar() {
    const value = React.useContext(SidebarContext);
    if (!value)
        throw Error('useSidebar must be used within SidebarProvider');
    return value;
}
// Adapted from the shadcn/ui Sidebar composition pattern to the approved workspace grid.
export function SidebarProvider({ children, ...props }: React.ComponentProps<'div'>) { const [open, setOpen] = React.useState(true); return <SidebarContext.Provider value={{ open, setOpen, toggleSidebar: () => setOpen(x => !x) }}><TooltipPrimitive.Provider delayDuration={200}><div {...props}>{children}</div></TooltipPrimitive.Provider></SidebarContext.Provider>; }
export const Sidebar = React.forwardRef<HTMLElement, React.ComponentProps<'aside'>>(({ className, ...props }, ref) => <aside ref={ref} data-sidebar="sidebar" aria-label="Reference navigation" className={cn(className)} {...props}/>);
Sidebar.displayName = 'Sidebar';
export const SidebarTrigger = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(({ onClick, ...props }, ref) => { const { toggleSidebar } = useSidebar(); return <Button ref={ref} variant="outline" size="icon" aria-label="Toggle navigation" onClick={e => { onClick?.(e); toggleSidebar(); }} {...props}><PanelLeft size={17}/></Button>; });
SidebarTrigger.displayName = 'SidebarTrigger';
export function SidebarGroup({ children, ...props }: React.ComponentProps<'div'>) { return <div data-sidebar="group" {...props}>{children}</div>; }
export function SidebarMenu({ children, ...props }: React.ComponentProps<'ul'>) { return <ul data-sidebar="menu" className="m-0 list-none space-y-1 p-0" {...props}>{children}</ul>; }
export function SidebarMenuButton({ asChild = false, ...props }: React.ComponentProps<'button'> & {
    asChild?: boolean;
}) { const Comp = asChild ? Slot : 'button'; return <Comp data-sidebar="menu-button" className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left hover:bg-white/10" {...props}/>; }
export const Collapsible = CollapsiblePrimitive.Root;
export const CollapsibleTrigger = CollapsiblePrimitive.Trigger;
export const CollapsibleContent = CollapsiblePrimitive.Content;
