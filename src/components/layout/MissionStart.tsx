'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Database, Map as MapIcon, Microscope, Rocket, ChevronRight, X } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './MissionStart.module.css';

const STEPS = [
    {
        title: 'Welcome to Aletheon',
        description: 'Your high-fidelity workspace for modern archaeology. Let’s initialize your research terminal.',
        icon: Sparkles,
        color: 'var(--gold-primary)'
    },
    {
        title: 'The Preservation Vault',
        description: 'Securely digitize and archive digital specimens with institutional-grade integrity monitoring.',
        icon: Database,
        color: 'var(--status-verified)'
    },
    {
        title: 'Arch-Atlas GIS',
        description: 'Visualize discoveries across space and time with our cinematic temporal mapping system.',
        icon: MapIcon,
        color: 'var(--era-antiquity)'
    },
    {
        title: 'Artifact Laboratory',
        description: 'Leverage deep-learning models for spectrographic analysis and scholarly hypothesis generation.',
        icon: Microscope,
        color: 'var(--gold-secondary)'
    }
];

export function MissionStart() {
    const [isVisible, setIsVisible] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const hasOnboarded = localStorage.getItem('aletheon_onboarded');
        if (!hasOnboarded) {
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const nextStep = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            completeOnboarding();
        }
    };

    const completeOnboarding = () => {
        setIsVisible(false);
        localStorage.setItem('aletheon_onboarded', 'true');
    };

    if (!isVisible) return null;

    const StepIcon = STEPS[currentStep].icon;

    return (
        <AnimatePresence>
            {isVisible && (
                <div className={styles.overlay}>
                    <motion.div
                        className={styles.modal}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    >
                        <div className={styles.glow} style={{ backgroundColor: STEPS[currentStep].color }} />

                        <button className={styles.closeBtn} onClick={completeOnboarding}>
                            <X size={20} />
                        </button>

                        <div className={styles.progress}>
                            {STEPS.map((_, i) => (
                                <div
                                    key={i}
                                    className={`${styles.progressDot} ${i <= currentStep ? styles.active : ''}`}
                                    style={{ backgroundColor: i <= currentStep ? STEPS[currentStep].color : undefined }}
                                />
                            ))}
                        </div>

                        <div className={styles.content}>
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className={styles.stepContent}
                            >
                                <div className={styles.iconWrapper} style={{ color: STEPS[currentStep].color }}>
                                    <StepIcon size={48} strokeWidth={1.5} />
                                </div>
                                <h2 className={styles.title}>{STEPS[currentStep].title}</h2>
                                <p className={styles.description}>{STEPS[currentStep].description}</p>
                            </motion.div>
                        </div>

                        <footer className={styles.footer}>
                            <Button
                                variant="primary"
                                fullWidth
                                onClick={nextStep}
                                rightIcon={currentStep === STEPS.length - 1 ? <Rocket size={18} /> : <ChevronRight size={18} />}
                            >
                                {currentStep === STEPS.length - 1 ? 'Begin Mission' : 'Continue Integration'}
                            </Button>
                        </footer>

                        <div className={styles.scanline} />
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
