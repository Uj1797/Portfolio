import React from 'react';
import styles from './Vista.module.css';

interface VistaLayoutProps {
    children: React.ReactNode;
    /** Fired when the wallpaper itself is clicked, which clears the icon selection. */
    onBackgroundClick?: () => void;
}

export default function VistaLayout({ children, onBackgroundClick }: VistaLayoutProps) {
    return (
        <div className={styles.desktop}>
            <div className={styles.wallpaper} />
            <div
                className={styles.desktopContent}
                onMouseDown={(e) => {
                    if (e.target === e.currentTarget) onBackgroundClick?.();
                }}
            >
                {children}
            </div>
        </div>
    );
}
