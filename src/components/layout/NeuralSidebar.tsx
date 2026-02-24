'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { createSupabaseBrowserClient } from '@/lib/supabase';
import {
    Database, Map as MapIcon, Microscope, Compass, Archive,
    Users, MessageSquare, Plus, LogOut, Sparkles, Pin, PinOff,
    Home, LayoutGrid
} from 'lucide-react';
import styles from './NeuralSidebar.module.css';

// --- Configuration ---
const NAV_ITEMS = [
    { id: 'home', href: '/', label: 'Aletheon Pulse', icon: Home },
    { id: 'vault', href: '/vault', label: 'Vault', icon: Database },
    { id: 'atlas', href: '/atlas', label: 'Arch-Atlas', icon: MapIcon },
    { id: 'analysis', href: '/analysis', label: 'Analysis', icon: Microscope },
    { id: 'discovery', href: '/discovery', label: 'Discovery', icon: Compass },
    { id: 'archive', href: '/archive', label: 'Archive', icon: Archive },
    { id: 'teams', href: '/teams', label: 'Teams', icon: Users },
    { id: 'messages', href: '/messages', label: 'Messages', icon: MessageSquare },
];

export function NeuralSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createSupabaseBrowserClient();
    const containerRef = useRef<HTMLDivElement>(null);

    // --- State: Modes & Persistence ---
    const [isStable, setIsStable] = useState(false);
    const [stackOrder, setStackOrder] = useState(NAV_ITEMS.map(i => i.id));
    const [isIdle, setIsIdle] = useState(false);

    // --- Physics: Gravity Wells ---
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Load preferences
    useEffect(() => {
        const savedMode = localStorage.getItem('neural_sidebar_stable');
        if (savedMode === 'true') setIsStable(true);

        const savedOrder = localStorage.getItem('neural_sidebar_order');
        if (savedOrder && !isStable) setStackOrder(JSON.parse(savedOrder));
    }, []);

    // Handle interaction to update Chrono-Stack
    const handleInteraction = (id: string) => {
        if (isStable) return; // Don't reorder in stable mode

        setStackOrder(prev => {
            const newOrder = [id, ...prev.filter(item => item !== id)];
            localStorage.setItem('neural_sidebar_order', JSON.stringify(newOrder));
            return newOrder;
        });
    };

    const toggleStableMode = () => {
        setIsStable(prev => {
            const next = !prev;
            localStorage.setItem('neural_sidebar_stable', String(next));
            if (next) {
                // When entering stable mode, reset to default NAV_ITEMS order
                setStackOrder(NAV_ITEMS.map(i => i.id));
            }
            return next;
        });
    };

    // Idle Timer for Breathing Effect
    useEffect(() => {
        let timeout: NodeJS.Timeout;
        const resetIdle = () => {
            setIsIdle(false);
            clearTimeout(timeout);
            timeout = setTimeout(() => setIsIdle(true), 3000);
        };

        window.addEventListener('mousemove', resetIdle);
        window.addEventListener('keypress', resetIdle);
        return () => {
            window.removeEventListener('mousemove', resetIdle);
            window.removeEventListener('keypress', resetIdle);
        };
    }, []);

    // Mouse Tracking for Gravity
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // Derived Nav Order
    const currentNavItems = isStable
        ? NAV_ITEMS
        : [...NAV_ITEMS].sort((a, b) => stackOrder.indexOf(a.id) - stackOrder.indexOf(b.id));

    return (
        <motion.aside
            ref={containerRef}
            className={styles.ribbonContainer}
            initial={false}
            animate={{ width: 80 }}
        >
            <div className={`${styles.ribbonBody} ${isIdle ? styles.breathing : ''}`}>
                <div className={styles.amoebaContainer}>
                    {/* Logo (Static Anchor) */}
                    <Link href="/" className={styles.logo}>
                        <Sparkles size={28} strokeWidth={1.5} />
                    </Link>

                    {/* Nav Items with Chrono-Stack & Gravity Logic */}
                    <div className={styles.navGroup}>
                        <AnimatePresence initial={false}>
                            {currentNavItems.map((item, index) => {
                                const isTop = index === 0;
                                const isBottom = index > 5;
                                const isActive = pathname === item.href || (item.id === 'home' && pathname === '/');

                                return (
                                    <GravityItem
                                        key={item.id}
                                        item={item}
                                        isActive={isActive}
                                        isTop={isTop}
                                        isBottom={isBottom}
                                        mouseX={mouseX}
                                        mouseY={mouseY}
                                        isStable={isStable}
                                        onClick={() => handleInteraction(item.id)}
                                    />
                                );
                            })}
                        </AnimatePresence>
                    </div>

                    {/* Footer Actions */}
                    <div className={styles.footer}>
                        <button
                            className={`${styles.modeToggle} ${isStable ? styles.activeMode : ''}`}
                            onClick={toggleStableMode}
                            title={isStable ? "Switch to Adaptive Chrono-Stack" : "Switch to Stable Navigation"}
                        >
                            {isStable ? <Pin size={18} /> : <PinOff size={18} />}
                        </button>

                        <div className={styles.footerDivider} />

                        <Link href="/analysis" className={styles.navItem} title="New Analysis">
                            <Plus size={20} />
                        </Link>
                        <button
                            onClick={async () => {
                                await supabase.auth.signOut();
                                router.push('/login');
                            }}
                            className={styles.navItem}
                            title="Sign Out"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </motion.aside>
    );
}

// --- Sub-Component: Gravity Item ---
function GravityItem({ item, isActive, isTop, isBottom, mouseX, mouseY, onClick, isStable }: any) {
    const ref = useRef<HTMLAnchorElement>(null);

    // Magnetic Pull Logic (More subtle now)
    const x = useTransform(mouseX, (val: number) => {
        if (!ref.current) return 0;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // @ts-ignore
        const dist = Math.sqrt(Math.pow(val - centerX, 2) + Math.pow(mouseY.get() - centerY, 2));

        if (dist < 120) { // Reduced Gravity Radius
            return (val - centerX) * 0.12; // Reduced Pull Strength
        }
        return 0;
    });

    const y = useTransform(mouseY, (val: number) => {
        if (!ref.current) return 0;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // @ts-ignore
        const dist = Math.sqrt(Math.pow(mouseX.get() - centerX, 2) + Math.pow(val - centerY, 2));

        if (dist < 120) {
            return (val - centerY) * 0.12;
        }
        return 0;
    });

    const springConfig = { damping: 20, stiffness: 200, mass: 0.1 }; // Smoother springs
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    let stackClass = styles.stackMid;
    if (!isStable) {
        if (isActive || isTop) stackClass = styles.stackTop;
        else if (isBottom) stackClass = styles.stackBottom;
    }

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{ x: springX, y: springY, zIndex: isActive ? 50 : 1 }}
        >
            <Link
                ref={ref}
                href={item.href}
                className={`${styles.navItem} ${stackClass} ${isActive ? styles.active : ''}`}
                onClick={onClick}
            >
                <item.icon size={20} strokeWidth={isActive ? 2 : 1.5} />
                <div className={styles.gravityRing} />
                <span className={styles.label}>{item.label}</span>

                {isActive && (
                    <motion.div
                        layoutId="activeGlow"
                        className={styles.activeGlow}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    />
                )}
            </Link>
        </motion.div>
    );
}
