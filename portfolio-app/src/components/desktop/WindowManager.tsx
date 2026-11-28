"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface WindowState {
    id: string;
    title: string;
    icon?: React.ReactNode;
    isOpen: boolean;
    isMinimized: boolean;
    isMaximized: boolean;
    zIndex: number;
    component: ReactNode;
    defaultSize?: { width: number; height: number };
    defaultPosition?: { x: number; y: number };
}

interface WindowContextType {
    windows: WindowState[];
    activeWindowId: string | null;
    openWindow: (id: string, title: string, component: ReactNode, icon?: React.ReactNode) => void;
    closeWindow: (id: string) => void;
    minimizeWindow: (id: string) => void;
    maximizeWindow: (id: string) => void;
    focusWindow: (id: string) => void;
    toggleStartMenu: () => void;
    closeStartMenu: () => void;
    isStartMenuOpen: boolean;
}

const WindowContext = createContext<WindowContextType | undefined>(undefined);

const TASKBAR_HEIGHT = 40;

/** The window that should take focus once `excludeId` closes or minimizes. */
function topmostVisible(list: WindowState[], excludeId: string): string | null {
    let top: WindowState | null = null;
    for (const w of list) {
        if (w.id === excludeId || w.isMinimized) continue;
        if (!top || w.zIndex > top.zIndex) top = w;
    }
    return top?.id ?? null;
}
/** Leaves the desktop icon column visible to the left of new windows. */
const ICON_COLUMN = 100;

/**
 * Size and place a new window so it fits the current viewport, cascading
 * each additional window a little further down and to the right.
 */
function initialGeometry(openCount: number) {
    const vw = typeof window === 'undefined' ? 1280 : window.innerWidth;
    const vh = (typeof window === 'undefined' ? 800 : window.innerHeight) - TASKBAR_HEIGHT;
    const width = Math.max(320, Math.min(1000, vw - ICON_COLUMN - 60));
    const height = Math.max(300, Math.min(720, vh - 60));
    const offset = (openCount % 6) * 24;
    return {
        size: { width, height },
        position: {
            x: Math.max(0, Math.min(ICON_COLUMN + offset, vw - width)),
            y: Math.max(0, Math.min(24 + offset, vh - height)),
        },
    };
}

export function WindowProvider({ children }: { children: ReactNode }) {
    const [windows, setWindows] = useState<WindowState[]>([]);
    const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
    const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
    const [highestZIndex, setHighestZIndex] = useState(10);

    const focusWindow = (id: string) => {
        setActiveWindowId(id);
        setWindows(prev => prev.map(w => {
            if (w.id === id) {
                return { ...w, zIndex: highestZIndex + 1, isMinimized: false };
            }
            return w;
        }));
        setHighestZIndex(prev => prev + 1);
        setIsStartMenuOpen(false); // Close start menu when clicking a window
    };

    const openWindow = (id: string, title: string, component: ReactNode, icon?: React.ReactNode) => {
        setWindows(prev => {
            const existing = prev.find(w => w.id === id);
            if (existing) {
                focusWindow(id);
                return prev.map(w => w.id === id ? { ...w, isOpen: true, isMinimized: false } : w);
            }
            const geometry = initialGeometry(prev.length);
            const newWindow: WindowState = {
                id,
                title,
                component,
                icon,
                isOpen: true,
                isMinimized: false,
                isMaximized: false,
                zIndex: highestZIndex + 1,
                defaultSize: geometry.size,
                defaultPosition: geometry.position,
            };
            setHighestZIndex(prevZ => prevZ + 1);
            setActiveWindowId(id);
            return [...prev, newWindow];
        });
    };

    const closeWindow = (id: string) => {
        setWindows(prev => prev.filter(w => w.id !== id));
        if (activeWindowId === id) {
            setActiveWindowId(topmostVisible(windows, id));
        }
    };

    const minimizeWindow = (id: string) => {
        setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
        if (activeWindowId === id) {
            setActiveWindowId(topmostVisible(windows, id));
        }
    };

    const maximizeWindow = (id: string) => {
        setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
        focusWindow(id);
    };

    const toggleStartMenu = () => {
        setIsStartMenuOpen(prev => !prev);
    };

    const closeStartMenu = () => setIsStartMenuOpen(false);

    // Escape dismisses the start menu, as it does on the real shell.
    useEffect(() => {
        if (!isStartMenuOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsStartMenuOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isStartMenuOpen]);

    return (
        <WindowContext.Provider value={{
            windows,
            activeWindowId,
            openWindow,
            closeWindow,
            minimizeWindow,
            maximizeWindow,
            focusWindow,
            toggleStartMenu,
            closeStartMenu,
            isStartMenuOpen
        }}>
            {children}
        </WindowContext.Provider>
    );
}

export function useWindow() {
    const context = useContext(WindowContext);
    if (context === undefined) {
        throw new Error('useWindow must be used within a WindowProvider');
    }
    return context;
}
