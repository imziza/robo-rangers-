'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Lightbulb } from 'lucide-react';
import styles from './ScholarlyCoPilot.module.css';

const CONTEXT_TIPS: Record<string, string[]> = {
    '/vault': [
        "Use the Material Filter to narrow down specimens by composition.",
        "Click any artifact to open its detailed research dossier.",
        "High Integrity specimens (80%+) are ready for academic citation."
    ],
    '/atlas': [
        "Drag the Temporal Slider at the bottom to shift between eras.",
        "Beacon pulses indicate confirmed historical events in the current year.",
        "Toggle 'Ancient Site Plans' to overlay archaeological ruins on modern maps."
    ],
    '/analysis': [
        "Ensure your images are high-resolution for better spectrographic mapping.",
        "Adding field observations helps the AI generate more accurate hypotheses.",
        "Initialize GPS to link your findings to the global grid."
    ],
    '/': [
        "The Pulse Dashboard shows real-time platform activity and system health.",
        "Keep an eye on Archival Integrity to ensure global data sync.",
        "Quickly access the Laboratory to begin a new specimen analysis."
    ]
};

export function ScholarlyCoPilot() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [tipIndex, setTipIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 3000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        setTipIndex(0);
    }, [pathname]);

    const tips = CONTEXT_TIPS[pathname] || CONTEXT_TIPS['/'];
    const currentTip = tips[tipIndex % tips.length];

    return (
        <div className={styles.container}>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.speechBubble}
                        initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
                    >
                        <header className={styles.header}>
                            <div className={styles.title}>
                                <Lightbulb size={14} />
                                <span>SCHOLARLY CO-PILOT</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className={styles.closeBtn}>
                                <X size={14} />
                            </button>
                        </header>
                        <p className={styles.tipText}>{currentTip}</p>
                        <footer className={styles.footer}>
                            <button
                                className={styles.nextBtn}
                                onClick={() => setTipIndex(prev => prev + 1)}
                            >
                                Next Insight
                            </button>
                        </footer>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isVisible && (
                    <motion.button
                        className={`${styles.trigger} ${isOpen ? styles.active : ''}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <Sparkles size={20} />
                        {tips.length > 0 && !isOpen && (
                            <span className={styles.notificationDot} />
                        )}
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
