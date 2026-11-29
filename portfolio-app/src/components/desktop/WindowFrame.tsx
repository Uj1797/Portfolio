import React from 'react';
import { useWindow } from './WindowManager';
import { motion, useDragControls } from 'framer-motion';
import { useIsPhone } from '@/lib/useMediaQuery';
import styles from './WindowFrame.module.css';

interface WindowFrameProps {
    id: string;
    title: string;
    children: React.ReactNode;
    zIndex: number;
    isActive: boolean;
    isMaximized: boolean;
    isMinimized: boolean;
    initialPosition?: { x: number; y: number };
    initialSize?: { width: number; height: number };
}

import ExplorerShell from './ExplorerShell';

export default function WindowFrame({
    id,
    title,
    children,
    zIndex,
    isActive,
    isMaximized,
    isMinimized,
    initialPosition = { x: 100, y: 50 },
    initialSize = { width: 800, height: 600 }
}: WindowFrameProps) {
    const { closeWindow, minimizeWindow, maximizeWindow, focusWindow } = useWindow();
    const dragControls = useDragControls();
    // Phone screens are too small for floating windows: every window fills
    // the screen above the taskbar, and the taskbar switches between them.
    const isPhone = useIsPhone();
    const fillScreen = isMaximized || isPhone;

    if (isMinimized) return null;

    return (
        <motion.div
            // On phones only the active window is shown, so the translucent
            // title bars of full-screen windows beneath it don't bleed through.
            className={`${styles.window} ${isActive ? styles.active : ''} ${fillScreen ? styles.maximized : ''} ${isPhone && !isActive ? styles.phoneHidden : ''}`}
            style={{ zIndex }}
            initial={fillScreen ? false : { x: initialPosition.x, y: initialPosition.y, width: initialSize.width, height: initialSize.height }}
            animate={fillScreen
                ? { x: 0, y: 0, width: '100vw', height: 'calc(100dvh - 40px)' }
                : { width: initialSize.width, height: initialSize.height, x: initialPosition.x, y: initialPosition.y }
            }
            drag={!fillScreen}
            dragMomentum={false}
            dragListener={false}
            dragControls={dragControls}
            onPointerDown={() => focusWindow(id)}
        >
            <div
                className={styles.titleBar}
                onPointerDown={(e) => {
                    focusWindow(id);
                    if (!fillScreen) dragControls.start(e);
                }}
                onDoubleClick={() => {
                    if (!isPhone) maximizeWindow(id);
                }}
            >
                <div className={styles.titleText}>{title}</div>
                <div className={styles.controls} onDoubleClick={(e) => e.stopPropagation()}>
                    <button
                        type="button"
                        aria-label={`Minimize ${title}`}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
                        className={styles.minimize}
                    >–</button>
                    {!isPhone && (
                        <button
                            type="button"
                            aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => { e.stopPropagation(); maximizeWindow(id); }}
                            className={styles.maximize}
                        >□</button>
                    )}
                    <button
                        type="button"
                        aria-label={`Close ${title}`}
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
                        className={styles.close}
                    >✕</button>
                </div>
            </div>
            <div className={styles.content}>
                <ExplorerShell title={title}>
                    {children}
                </ExplorerShell>
            </div>
        </motion.div>
    );
}
