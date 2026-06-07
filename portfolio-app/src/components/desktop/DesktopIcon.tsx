import React from 'react';
import styles from './DesktopIcon.module.css';

interface DesktopIconProps {
    title: string;
    icon: React.ReactNode;
    selected?: boolean;
    onSelect?: () => void;
    onDoubleClick: () => void;
}

export default function DesktopIcon({ title, icon, selected = false, onSelect, onDoubleClick }: DesktopIconProps) {
    return (
        <div
            className={`${styles.iconContainer} ${selected ? styles.selected : ''}`}
            role="button"
            tabIndex={0}
            onClick={(e) => {
                e.stopPropagation();
                onSelect?.();
            }}
            onDoubleClick={onDoubleClick}
            onFocus={() => onSelect?.()}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onDoubleClick();
                }
            }}
        >
            <div className={styles.iconWrapper}>
                {icon}
            </div>
            <div className={styles.iconTitle} title={title}>
                {title}
            </div>
        </div>
    );
}
