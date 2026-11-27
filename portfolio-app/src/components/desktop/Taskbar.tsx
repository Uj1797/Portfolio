import React, { useState, useEffect } from 'react';
import { useWindow } from './WindowManager';
import StartMenu from './StartMenu';
import { StartOrb } from './XpIcons';
import styles from './Taskbar.module.css';

export default function Taskbar() {
    const { windows, activeWindowId, minimizeWindow, focusWindow, toggleStartMenu, isStartMenuOpen } = useWindow();
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        // Align ticks to the start of each second. The interval is created
        // inside the timeout, so both handles must be cleared on unmount.
        let timer: ReturnType<typeof setInterval> | undefined;
        const delay = 1000 - new Date().getMilliseconds();
        const timeout = setTimeout(() => {
            setCurrentTime(new Date());
            timer = setInterval(() => setCurrentTime(new Date()), 1000);
        }, delay);
        return () => {
            clearTimeout(timeout);
            if (timer) clearInterval(timer);
        };
    }, []);

    return (
        <div className={styles.taskbarContainer}>
            {isStartMenuOpen && <StartMenu />}
            <div className={styles.taskbar}>
                <button
                    type="button"
                    aria-label="Start"
                    aria-expanded={isStartMenuOpen}
                    className={`${styles.startBtn} ${isStartMenuOpen ? styles.startBtnActive : ''}`}
                    onClick={toggleStartMenu}
                >
                    <StartOrb className={styles.startOrb} />
                </button>

                <div className={styles.tasks}>
                    {windows.map(win => (
                        <button
                            key={win.id}
                            type="button"
                            title={win.title}
                            aria-label={win.title}
                            className={`${styles.taskBtn} ${activeWindowId === win.id && !win.isMinimized ? styles.activeTask : ''}`}
                            onClick={() => {
                                if (activeWindowId === win.id && !win.isMinimized) {
                                    minimizeWindow(win.id);
                                } else {
                                    focusWindow(win.id);
                                }
                            }}
                        >
                            {win.icon && <span className={styles.taskIcon}>{win.icon}</span>}
                            <span className={styles.taskTitle}>{win.title}</span>
                        </button>
                    ))}
                </div>

                <div className={styles.tray}>
                    <div className={styles.clock}>
                        {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                </div>
            </div>
        </div>
    );
}
