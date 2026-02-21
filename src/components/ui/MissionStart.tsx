'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Sparkles,
    Shield,
    Map as MapIcon,
    Microscope,
    X,
    ArrowRight
} from 'lucide-react';
import { Button } from './Button';
import styles from './MissionStart.module.css';

const STEPS = [
    {
        title: "Welcome to Aletheon",
        description: "You have been granted access to the world's most advanced AI-powered archaeological analysis platform. Secure your findings and unlock the secrets of the past.",
        icon: Shield,
        color: "var(--gold-primary)"
    },
    {
        title: "The Preservation Vault",
        description: "Digitize and store specimens with high-fidelity spectrographic data. Your vault is the foundation of your research.",
        icon: Sparkles,
        color: "#10b981"
    },
    {
        title: "Cinematic Arch-Atlas",
        description: "Visualize discoveries across time and space. Track civilizations from 3300 BCE to the Renaissance in immersive GIS.",
        icon: MapIcon,
        color: "#3b82f6"
    },
    {
        title: "AI Hypothesis Engine",
        description: "Leverage DeepSeek R1 to generate scholarly reports and archaeological predictions. Turn data into discovery.",
        icon: Microscope,
        color: "#8b5cf6"
    }
];

export function MissionStart() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const hasSeenOnboarding = localStorage.getItem('aletheon_onboarding_complete');
        if (!hasSeenOnboarding) {
            const timer = setTimeout(() => setIsOpen(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleNext = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            completeOnboarding();
        }
    };

    const completeOnboarding = () => {
        localStorage.setItem('aletheon_onboarding_complete', 'true');
        setIsOpen(false);
    };

    if (!isOpen) return null;

    const step = STEPS[currentStep];

    return (
        <div className={styles.overlay}>
            <motion.div
                className={styles.modal}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
            >
                <div className={styles.progressHeader}>
                    {STEPS.map((_, i) => (
                        <div
                            key={i}
                            className={`${styles.progressDot} ${i <= currentStep ? styles.active : ''}`}
                            style={{ backgroundColor: i <= currentStep ? step.color : undefined }}
                        />
                    ))}
                    <button onClick={completeOnboarding} className={styles.closeBtn}>
                        <X size={18} />
                    </button>
                </div>

                <div className={styles.content}>
                    <motion.div
                        key={currentStep}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -20, opacity: 0 }}
                        className={styles.stepContent}
                    >
                        <div className={styles.iconWrapper} style={{ backgroundColor: `${step.color}15`, color: step.color }}>
                            <step.icon size={48} strokeWidth={1.5} />
                        </div>
                        <h2 className={styles.title}>{step.title}</h2>
                        <p className={styles.description}>{step.description}</p>
                    </motion.div>
                </div>

                <footer className={styles.footer}>
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={handleNext}
                        rightIcon={currentStep === STEPS.length - 1 ? <Sparkles size={18} /> : <ArrowRight size={18} />}
                    >
                        {currentStep === STEPS.length - 1 ? "Initialize Systems" : "Next Module"}
                    </Button>
                </footer>
            </motion.div>
        </div>
    );
}
