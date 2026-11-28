"use client";

import React, { useEffect, useState } from 'react';
import VistaLayout from './VistaLayout';
import Taskbar from './Taskbar';
import DesktopIcon from './DesktopIcon';
import iconStyles from './DesktopIcon.module.css';
import WindowFrame from './WindowFrame';
import { XpIconFilterDefs } from './XpIcons';
import { useWindow } from './WindowManager';
import { useIsPhone, useMediaQuery } from '@/lib/useMediaQuery';

import { APPS } from '../../constants';

export default function Desktop() {
    const { windows, openWindow, activeWindowId, closeStartMenu } = useWindow();
    const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
    const isPhone = useIsPhone();
    const isTouchOnly = useMediaQuery('(hover: none)');

    useEffect(() => {
        // Open Welcome Center on load if no windows open
        if (windows.length === 0) {
            const welcome = APPS.find(a => a.id === 'welcome');
            if (welcome) openWindow(welcome.id, welcome.title, welcome.component, welcome.icon);
        }
    }, []); // Run once on mount

    useEffect(() => {
        // Listen for launch events from StartMenu
        const handleLaunch = (e: any) => {
            const { id } = e.detail;
            const app = APPS.find(a => a.id === id);
            if (app) {
                openWindow(app.id, app.title, app.component, app.icon);
            }
        };
        window.addEventListener('launch-app', handleLaunch);
        return () => window.removeEventListener('launch-app', handleLaunch);
    }, [openWindow]);

    return (
        <VistaLayout
            onBackgroundClick={() => {
                setSelectedIcon(null);
                closeStartMenu();
            }}
        >
            {/* Shared SVG filter used for the XP icon selection tint */}
            <XpIconFilterDefs />

            {/* Desktop Icons */}
            <div
                className={iconStyles.desktopGrid}
                onMouseDown={(e) => {
                    if (e.target === e.currentTarget) {
                        setSelectedIcon(null);
                        closeStartMenu();
                    }
                }}
            >
                {APPS.map(app => (
                    <DesktopIcon
                        key={app.id}
                        title={app.title}
                        icon={app.icon}
                        selected={selectedIcon === app.id}
                        onSelect={() => setSelectedIcon(app.id)}
                        onDoubleClick={() => openWindow(app.id, app.title, app.component, app.icon)}
                        openOnClick={isPhone || isTouchOnly}
                    />
                ))}
            </div>

            {/* Windows */}
            {windows.map(win => (
                <WindowFrame
                    key={win.id}
                    id={win.id}
                    title={win.title}
                    zIndex={win.zIndex}
                    isActive={activeWindowId === win.id}
                    isMaximized={win.isMaximized}
                    isMinimized={win.isMinimized}
                    initialPosition={win.defaultPosition}
                    initialSize={win.defaultSize}
                >
                    {win.component}
                </WindowFrame>
            ))}

            <Taskbar />
        </VistaLayout>
    );
}
