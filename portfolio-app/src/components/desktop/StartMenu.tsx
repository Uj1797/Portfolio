import React from 'react';
import { useWindow } from './WindowManager';
import styles from './StartMenu.module.css';
import { APPS } from '../../constants';
import { XpFolder, XpGears, XpPrinter, XpRun } from './XpIcons';

/** Pull an app's icon from the shared registry so the menu never drifts
 *  from what is on the desktop and in the taskbar. */
const appIcon = (id: string) => APPS.find(a => a.id === id)?.icon ?? null;

const PROGRAMS = [
    { id: 'projects', title: 'Project Explorer', label: 'Projects' },
    { id: 'about', title: 'About Me', label: 'About Me' },
    { id: 'experience', title: 'Professional Experience', label: 'Experience' },
    { id: 'skills', title: 'System Performance', label: 'Skills' },
    { id: 'contact', title: 'Contact Support', label: 'Contact' },
];

export default function StartMenu() {
    const { toggleStartMenu } = useWindow();

    const handleLaunch = (id: string, title: string) => {
        // Desktop listens for this and resolves the id against APPS.
        toggleStartMenu();
        window.dispatchEvent(new CustomEvent('launch-app', { detail: { id, title } }));
    };

    return (
        <div className={styles.startMenu}>
            <div className={styles.leftPane}>
                <div className={styles.userItem}>
                    <div className={styles.userIcon}></div>
                    <span>Ujjwal Sharma</span>
                </div>
                <div className={styles.separator} />
                <ul className={styles.programsList}>
                    {PROGRAMS.map(item => (
                        <li key={item.id} onClick={() => handleLaunch(item.id, item.title)}>
                            <span className={styles.menuIcon}>{appIcon(item.id)}</span> {item.label}
                        </li>
                    ))}
                </ul>
                <div className={styles.searchBox}>
                    <input type="text" placeholder="Start Search" />
                    <button>🔍</button>
                </div>
            </div>
            <div className={styles.rightPane}>
                <ul>
                    <li onClick={() => handleLaunch('about', 'My Documents')}>
                        <span className={styles.menuIconSm}><XpFolder /></span> My Documents (About)
                    </li>
                    <li onClick={() => handleLaunch('projects', 'Recent Projects')}>
                        <span className={styles.menuIconSm}><XpFolder /></span> Recent Projects
                    </li>
                    <li onClick={() => handleLaunch('certificates', 'Certificates')}>
                        <span className={styles.menuIconSm}>{appIcon('certificates')}</span> Certificates
                    </li>
                    <div className={styles.separator} />
                    <li>
                        <span className={styles.menuIconSm}><XpGears /></span> Control Panel
                    </li>
                    <li>
                        <span className={styles.menuIconSm}><XpPrinter /></span> Printers
                    </li>
                    <div className={styles.separator} />
                    <li>
                        <span className={styles.menuIconSm}><XpRun /></span> Run...
                    </li>
                </ul>
            </div>
        </div>
    );
}
