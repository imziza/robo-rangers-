'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sparkles,
    Shield,
    Zap,
    ArrowRight,
    Check,
    X,
    Microscope,
    Database,
    Map
} from 'lucide-react';
import { Button } from './Button';
import styles from './MissionStart.module.css';

const STEPS = [
    {
        title: 'Welcome to Aletheon',
        description: 'The world\'s most advanced AI-powered archaeological analysis platform. We secure the past to illuminate the future.',
        icon: Sparkles,
        color: 'var(--gold-primary)'
    },
    {
        title: 'The Preservation Vault',
        description: 'All your digital specimens are housed here with institutional-grade integrity monitoring and real-time synchronization.',
        icon: Database,
        color: 'var(--status-stable)'
    },
    {
        title: 'Artifact Laboratory',
        description: 'Our DeepSeek R1 engine performs multi-phase spectrographic analysis to generate scholarly hypotheses in seconds.',
        icon: Microscope,
        color: 'var(--status-verified)'
    },
    {
        title: 'Cinematic GIS Atlas',
        description: 'Visualize discoveries across space and time. Our Arch-Atlas provides immersive geospatial context for every find.',
        icon: Map,
        color: 'var(--status-pending)'
    }
];

export function MissionStart() {
    const [isVisible, setIsVisible] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const hasSeenOnboarding = localStorage.getItem('aletheon_onboarding_seen');
        if (!hasSeenOnboarding) {
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleDismiss = () => {
        localStorage.setItem('aletheon_onboarding_seen', 'true');
        setIsVisible(false);
    };

    const nextStep = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            handleDismiss();
        }
    };

    if (!isVisible) return null;

    const activeStep = STEPS[currentStep];

    return (
        <AnimatePresence>
            <div className={styles.overlay}>
                <motion.div
                    className={styles.modal}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                >
                    <button className={styles.closeBtn} onClick={handleDismiss}>
                        <X size={20} />
                    </button>

                    <div className={styles.content}>
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className={styles.stepContent}
                        >
                            <div className={styles.iconWrapper} style={{ backgroundColor: `${activeStep.color}15`, color: activeStep.color }}>
                                <activeStep.icon size={48} strokeWidth={1.5} />
                            </div>
                            <h2 className={styles.title}>{activeStep.title}</h2>
                            <p className={styles.description}>{activeStep.description}</p>
                        </motion.div>
                    </div>

                    <div className={styles.footer}>
                        <div className={styles.indicators}>
                            {STEPS.map((_, i) => (
                                <div
                                    key={i}
                                    className={`${styles.indicator} ${i === currentStep ? styles.active : ''}`}
                                />
                            ))}
                        </div>
                        <Button
                            variant="primary"
                            onClick={nextStep}
                            rightIcon={currentStep === STEPS.length - 1 ? <Check size={18} /> : <ArrowRight size={18} />}
                        >
                            {currentStep === STEPS.length - 1 ? 'Begin Mission' : 'Next Intelligence'}
                        </Button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
