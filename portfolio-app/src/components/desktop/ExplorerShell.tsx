import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styles from './ExplorerShell.module.css';
import { FaFolder, FaHome, FaClock, FaStar, FaDesktop, FaNetworkWired, FaDownload } from 'react-icons/fa';
import { useWindow } from './WindowManager';
import { APPS } from '../../constants';
import { XpMyComputer } from './XpIcons';
import { useIsPhone } from '@/lib/useMediaQuery';

interface ExplorerShellProps {
    title: string;
    children: React.ReactNode;
}

/** A single row of the navigation pane tree. */
interface NavNode {
    id: string;
    label: string;
    icon: React.ReactNode;
    children?: NavNode[];
    /** Rows without an action behave like the greyed out places in Explorer. */
    onOpen?: () => void;
}

const MIN_PANE = 150;
const MAX_PANE = 320;

function Chevron({ open }: { open: boolean }) {
    return (
        <svg
            className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
            viewBox="0 0 16 16"
            aria-hidden="true"
        >
            <path d="M6 3.5 L10.5 8 L6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function NavItem({
    node,
    depth,
    expanded,
    selectedId,
    onToggle,
    onSelect,
}: {
    node: NavNode;
    depth: number;
    expanded: Record<string, boolean>;
    selectedId: string | null;
    onToggle: (id: string) => void;
    onSelect: (node: NavNode) => void;
}) {
    const hasChildren = !!node.children?.length;
    const isOpen = hasChildren && expanded[node.id] !== false;
    const isSelected = selectedId === node.id;

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(node);
        } else if (e.key === 'ArrowRight' && hasChildren && !isOpen) {
            e.preventDefault();
            onToggle(node.id);
        } else if (e.key === 'ArrowLeft' && hasChildren && isOpen) {
            e.preventDefault();
            onToggle(node.id);
        }
    };

    return (
        <li role="none">
            <div
                role="treeitem"
                tabIndex={0}
                aria-expanded={hasChildren ? isOpen : undefined}
                aria-selected={isSelected}
                className={`${styles.navRow} ${isSelected ? styles.navRowSelected : ''} ${node.onOpen ? '' : styles.navRowStatic}`}
                style={{ paddingLeft: 6 + depth * 16 }}
                onClick={() => onSelect(node)}
                onKeyDown={handleKeyDown}
            >
                <span
                    className={styles.expander}
                    onClick={(e) => {
                        e.stopPropagation();
                        if (hasChildren) onToggle(node.id);
                    }}
                >
                    {hasChildren && <Chevron open={isOpen} />}
                </span>
                <span className={styles.navIcon}>{node.icon}</span>
                <span className={styles.navLabel}>{node.label}</span>
            </div>
            {hasChildren && isOpen && (
                <ul role="group" className={styles.navGroup}>
                    {node.children!.map((child) => (
                        <NavItem
                            key={child.id}
                            node={child}
                            depth={depth + 1}
                            expanded={expanded}
                            selectedId={selectedId}
                            onToggle={onToggle}
                            onSelect={onSelect}
                        />
                    ))}
                </ul>
            )}
        </li>
    );
}

export default function ExplorerShell({ title, children }: ExplorerShellProps) {
    const { openWindow, closeWindow } = useWindow();
    const isPhone = useIsPhone();
    const [expanded, setExpanded] = useState<Record<string, boolean>>({});
    const [paneWidth, setPaneWidth] = useState(200);
    const shellRef = useRef<HTMLDivElement>(null);
    const activePlaceRef = useRef<HTMLButtonElement>(null);
    const draggingRef = useRef(false);

    const openApp = useCallback((appId: string) => {
        const app = APPS.find((a) => a.id === appId);
        if (app) openWindow(app.id, app.title, app.component, app.icon);
    }, [openWindow]);

    const tree: NavNode[] = useMemo(() => [
        {
            id: 'quick-access',
            label: 'Quick access',
            icon: <FaStar className={styles.sideIcon} style={{ color: '#f0c020' }} />,
            children: [
                {
                    id: 'qa-desktop',
                    label: 'Desktop',
                    icon: <FaDesktop className={styles.sideIcon} style={{ color: '#4aa3ff' }} />,
                    onOpen: () => openApp('welcome'),
                },
                {
                    id: 'qa-recent',
                    label: 'Recent Items',
                    icon: <FaClock className={styles.sideIcon} style={{ color: '#b07cf0' }} />,
                },
                {
                    id: 'qa-downloads',
                    label: 'Downloads',
                    icon: <FaDownload className={styles.sideIcon} style={{ color: '#4aa3ff' }} />,
                },
            ],
        },
        {
            id: 'this-pc',
            label: 'This PC',
            icon: <XpMyComputer size={16} className={styles.sideIcon} />,
            children: APPS.map((app) => ({
                id: app.id,
                label: app.title,
                icon: React.isValidElement(app.icon)
                    ? React.cloneElement(app.icon as React.ReactElement<{ className?: string }>, { className: styles.sideIcon })
                    : <FaFolder className={styles.sideIcon} style={{ color: '#FBCC05' }} />,
                onOpen: () => openApp(app.id),
            })),
        },
        {
            id: 'network',
            label: 'Network',
            icon: <FaNetworkWired className={styles.sideIcon} style={{ color: '#8fa8bd' }} />,
        },
    ], [openApp]);

    // The window this shell is wrapping is the selected place in the tree.
    const selectedId = useMemo(
        () => APPS.find((a) => a.title === title)?.id ?? null,
        [title]
    );

    // Keep the current section's tab in view when the places bar overflows.
    useEffect(() => {
        activePlaceRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }, [selectedId]);

    /** Places bar: on phones, switch sections in place rather than stacking full screen windows. */
    const goToPlace = (appId: string) => {
        if (appId === selectedId) return;
        if (isPhone && selectedId) closeWindow(selectedId);
        openApp(appId);
    };

    const handleToggle = (id: string) =>
        setExpanded((prev) => ({ ...prev, [id]: prev[id] === false }));

    const handleSelect = (node: NavNode) => {
        if (node.onOpen) node.onOpen();
        else if (node.children?.length) handleToggle(node.id);
    };

    // Splitter drag, same as the divider between Explorer's panes.
    useEffect(() => {
        const onMove = (e: PointerEvent) => {
            if (!draggingRef.current || !shellRef.current) return;
            const left = shellRef.current.getBoundingClientRect().left;
            setPaneWidth(Math.min(MAX_PANE, Math.max(MIN_PANE, e.clientX - left)));
        };
        const onUp = () => {
            draggingRef.current = false;
            document.body.style.cursor = '';
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        return () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
        };
    }, []);

    return (
        <div className={styles.explorer}>
            <div className={styles.toolbar}>
                <div className={styles.navButtons}>
                    <button className={styles.backBtn}>←</button>
                    <button className={styles.forwardBtn}>→</button>
                </div>
                <div className={styles.addressBar}>
                    <FaFolder className={styles.addressIcon} style={{ color: '#FBCC05' }} />
                    <span className={styles.breadcrumb}>Computer ▸ {title}</span>
                </div>
                <div className={styles.searchBar}>
                    <input type="text" placeholder={`Search ${title}`} />
                </div>
            </div>
            {/* Replaces the navigation pane when the window is too narrow for it */}
            <nav className={styles.placesBar} aria-label="Sections">
                {APPS.map((app) => {
                    const isCurrent = app.id === selectedId;
                    return (
                        <button
                            key={app.id}
                            ref={isCurrent ? activePlaceRef : undefined}
                            type="button"
                            className={`${styles.place} ${isCurrent ? styles.placeActive : ''}`}
                            aria-current={isCurrent ? 'page' : undefined}
                            onClick={() => goToPlace(app.id)}
                        >
                            <span className={styles.placeIcon}>{app.icon}</span>
                            {app.title}
                        </button>
                    );
                })}
            </nav>
            <div className={styles.mainArea} ref={shellRef}>
                <aside className={styles.sidebar} style={{ width: paneWidth }}>
                    <ul role="tree" aria-label="Navigation pane" className={styles.navTree}>
                        {tree.map((node) => (
                            <NavItem
                                key={node.id}
                                node={node}
                                depth={0}
                                expanded={expanded}
                                selectedId={selectedId}
                                onToggle={handleToggle}
                                onSelect={handleSelect}
                            />
                        ))}
                    </ul>
                </aside>
                <div
                    className={styles.splitter}
                    onPointerDown={(e) => {
                        e.preventDefault();
                        draggingRef.current = true;
                        document.body.style.cursor = 'col-resize';
                    }}
                />
                <div className={styles.contentBody}>
                    {children}
                </div>
            </div>
            <footer className={styles.statusbar}>
                <span>{React.Children.count(children)} items</span>
            </footer>
        </div>
    );
}
