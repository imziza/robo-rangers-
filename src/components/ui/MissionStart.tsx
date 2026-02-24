'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Microscope, Map, Database, ChevronRight, X, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { Panel } from './Panel';
import styles from './MissionStart.module.css';

const STEPS = [
    {
        title: 'Clearance Granted',
        content: 'Welcome, Scholar. Your access to the Aletheon Intelligence Hub is now active. We are securing the past to protect the future.',
        icon: Shield,
        color: 'var(--gold-primary)'
    },
    {
        title: 'Laboratory Protocol',
        content: 'The Artifact Laboratory utilizes DeepSeek R1 for spectrographic analysis. Ingest specimen imagery to generate high-fidelity digital reports.',
        icon: Microscope,
        color: '#3B82F6'
    },
    {
        title: 'Geospatial HUD',
        content: 'The Arch-Atlas provides a cinematic GIS interface. Track discovery sites and historical civilizations across the temporal stream.',
        icon: Map,
        color: '#22C55E'
    },
    {
        title: 'Digital Preservation',
        content: 'Your Preservation Vault synchronizes all digital specimens across institutional nodes. Maintain 99.9% archive integrity.',
        icon: Database,
        color: '#F59E0B'
    }
];

export function MissionStart() {
    const [isVisible, setIsVisible] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const hasSeenOnboarding = localStorage.getItem('aletheon_onboarding_complete');
        if (!hasSeenOnboarding) {
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const nextStep = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            completeOnboarding();
        }
    };

    const completeOnboarding = () => {
        setIsVisible(false);
        localStorage.setItem('aletheon_onboarding_complete', 'true');
    };

    if (!isVisible) return null;

    const StepIcon = STEPS[currentStep].icon;

    return (
        <div className={styles.overlay}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={styles.modal}
            >
                <div className={styles.terminalHeader}>
                    <div className={styles.terminalDots}>
                        <div className={styles.dot} />
                        <div className={styles.dot} />
                        <div className={styles.dot} />
                    </div>
                    <span className={styles.terminalTitle}>MISSION_BRIEFING.EXE</span>
                    <button className={styles.closeBtn} onClick={completeOnboarding}>
                        <X size={14} />
                    </button>
                </div>

                <div className={styles.content}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className={styles.stepContent}
                        >
                            <div className={styles.iconWrapper} style={{ color: STEPS[currentStep].color }}>
                                <StepIcon size={48} strokeWidth={1.5} />
                                <motion.div
                                    className={styles.iconGlow}
                                    style={{ backgroundColor: STEPS[currentStep].color }}
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                />
                            </div>

                            <h2 className={styles.stepTitle}>{STEPS[currentStep].title}</h2>
                            <p className={styles.stepText}>{STEPS[currentStep].content}</p>
                        </motion.div>
                    </AnimatePresence>

                    <div className={styles.footer}>
                        <div className={styles.progress}>
                            {STEPS.map((_, i) => (
                                <div
                                    key={i}
                                    className={`${styles.progressDot} ${i === currentStep ? styles.activeDot : ''}`}
                                />
                            ))}
                        </div>

                        <Button
                            variant="primary"
                            rightIcon={currentStep === STEPS.length - 1 ? <Sparkles size={16} /> : <ChevronRight size={16} />}
                            onClick={nextStep}
                        >
                            {currentStep === STEPS.length - 1 ? 'Begin Mission' : 'Continue'}
                        </Button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
