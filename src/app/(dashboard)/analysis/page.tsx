'use client';
import { useState, useCallback, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, FileText, Upload, Microscope, Shield, Zap, Info, Globe } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Input';
import { Panel } from '@/components/ui/Panel';
import styles from './page.module.css';

const SCAN_PHASES = [
    'Initializing Optical Sensors',
    'Mapping Spectrographic Signature',
    'Identifying Material Composition',
    'Cross-Referencing Global Antiquity Database',
    'Generating Scholarly Hypothesis',
    'Finalizing Digital Dossier'
];

const TERMINAL_MESSAGES = [
    'EXTRACTING METADATA',
    'CALIBRATING LENS',
    'SIGNAL: SECURE',
    'DECRYPTING SIGNATURE',
    'MAPPING COORDINATES',
    'ANALYTIC CORE ACTIVE',
    'VIRTUALIZING SPECIMEN',
    'SCHOLARLY LINK ESTABLISHED'
];

export default function AnalysisPage() {
    const router = useRouter();
    const supabase = createSupabaseBrowserClient();

    // UI State
    const [images, setImages] = useState<any[]>([]);
    const [notes, setNotes] = useState('');
    const [location, setLocation] = useState<any>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisProgress, setAnalysisProgress] = useState(0);
    const [currentPhase, setCurrentPhase] = useState(0);

    // Deterministic UX State (to avoid hydration mismatch)
    const [deterministicSeeds, setDeterministicSeeds] = useState<string[]>([]);

    useEffect(() => {
        // Initialize seeds only on client
        setDeterministicSeeds(
            Array(8).fill(0).map(() => Math.random().toString(16).slice(2, 10).toUpperCase())
        );
    }, []);

    useEffect(() => {
        if (isAnalyzing) {
            const phaseIndex = Math.min(
                Math.floor((analysisProgress / 100) * SCAN_PHASES.length),
                SCAN_PHASES.length - 1
            );
            setCurrentPhase(phaseIndex);
        }
    }, [analysisProgress, isAnalyzing]);

    const handleImageUpload = (e: any) => {
        const files = Array.from(e.target.files || []);
        const newImages = files.map((file: any) => ({
            id: Math.random().toString(36).substr(2, 9),
            file,
            preview: URL.createObjectURL(file)
        }));
        setImages(prev => [...prev, ...newImages]);
    };

    const removeImage = (id: string) => {
        setImages(prev => prev.filter(img => img.id !== id));
    };

    const requestGPS = () => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    });
                },
                (error) => {
                    console.error('GPS Error:', error);
                    alert('GEOSPATIAL LINK FAILED: Please ensure location permissions are granted.');
                }
            );
        } else {
            alert('GEOSPATIAL ERROR: This device does not support satellite positioning.');
        }
    };

    const startAnalysis = async () => {
        if (images.length === 0) return;
        setIsAnalyzing(true);
        setAnalysisProgress(0);

        // Controlled, non-random progress increments
        const progressInterval = setInterval(() => {
            setAnalysisProgress(prev => {
                if (prev >= 98) return prev;
                return prev + 1.5; // Steady, deterministic speed
            });
        }, 800);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            const imageBase64s = await Promise.all(images.map(img => new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve((reader.result as string).split(',')[1]);
                reader.onerror = reject;
                reader.readAsDataURL(img.file);
            })));

            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ images: imageBase64s, notes, location, userId: user?.id })
            });

            const result = await response.json();

            if (response.ok) {
                localStorage.setItem(`report_${result.artifactId}`, JSON.stringify(result.report));
                const artifactData = {
                    id: result.artifactId,
                    title: result.report.title,
                    classification: result.report.classification,
                    material: result.report.materialAnalysis,
                    era: result.report.culturalContext,
                    status: 'stable',
                    confidence_score: result.report.confidenceScore,
                    image_url: result.report.image_url,
                    created_at: new Date().toISOString()
                };

                const catalog = JSON.parse(localStorage.getItem('vault_catalog') || '[]');
                localStorage.setItem('vault_catalog', JSON.stringify([artifactData, ...catalog]));

                clearInterval(progressInterval);
                setAnalysisProgress(100);
                setTimeout(() => router.push(`/report/${result.artifactId}`), 1500);
            } else {
                throw new Error(result.details || result.error);
            }
        } catch (error: any) {
            alert(`Analysis Failed: ${error.message}`);
            setIsAnalyzing(false);
            clearInterval(progressInterval);
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Artifact Laboratory</h1>
                <p className={styles.subtitle}>HIGH-FIDELITY OPTICAL & SCHOLARLY ANALYSIS SYSTEM</p>
            </header>

            <div className={styles.content}>
                <div className={styles.mainPanel}>
                    <AnimatePresence mode="wait">
                        {!isAnalyzing ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className={styles.inputStack}
                            >
                                <Panel variant="glass" padding="lg" className={styles.section} style={{ marginBottom: '24px' }}>
                                    <h2 className={styles.sectionTitle}>
                                        <Camera size={16} className={styles.inlineIcon} />
                                        01 Optical Capture
                                    </h2>
                                    <div className={styles.uploadArea}>
                                        <input type="file" multiple accept="image/*" onChange={handleImageUpload} className={styles.fileInput} />
                                        <div className={styles.uploadLabel}>
                                            <div className={styles.uploadIcon}>
                                                <Upload size={32} />
                                            </div>
                                            <span className={styles.uploadText}>INGEST SPECIMEN IMAGERY</span>
                                            <span className={styles.uploadHint}>Drag and drop or click to browse</span>
                                        </div>
                                    </div>

                                    {images.length > 0 && (
                                        <div className={styles.imageGrid}>
                                            {images.map(img => (
                                                <div key={img.id} className={styles.imageItem}>
                                                    <img src={img.preview} alt="Specimen" />
                                                    <button className={styles.removeBtn} onClick={() => removeImage(img.id)}>×</button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </Panel>

                                <Panel variant="glass" padding="lg" className={styles.section}>
                                    <h2 className={styles.sectionTitle}>
                                        <FileText size={16} className={styles.inlineIcon} />
                                        02 Field Observations
                                    </h2>
                                    <Textarea
                                        placeholder="INPUT STRATIGRAPHIC OBSERVATIONS AND DISCOVERY CONTEXT..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        variant="dark"
                                        style={{ minHeight: '120px' }}
                                    />

                                    <div className={styles.locationBox}>
                                        {location ? (
                                            <div className={styles.locationGranted}>
                                                <div className={styles.pulse} />
                                                <div className={styles.locationDetails}>
                                                    <span className={styles.locationLabel}>L-BAND SATELLITE LINK ESTABLISHED</span>
                                                    <span className={styles.locationCoords}>LAT: {location.lat.toFixed(6)}° N | LNG: {location.lng.toFixed(6)}° E</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <Button variant="outline" fullWidth onClick={requestGPS} leftIcon={<Globe size={16} />}>
                                                INITIALIZE GEOSPATIAL LINK
                                            </Button>
                                        )}
                                    </div>
                                </Panel>

                                <div style={{ marginTop: '32px' }}>
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        disabled={images.length === 0}
                                        onClick={startAnalysis}
                                        leftIcon={<Microscope size={20} />}
                                    >
                                        EXECUTE SPECIMEN ANALYSIS
                                    </Button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={styles.scanningWrapper}>
                                <div className={styles.scannerDisk}>
                                    <div className={styles.scanLine} />
                                    <Microscope size={64} className={styles.scanningIcon} />
                                    <svg className={styles.scannerRing} viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                                    </svg>
                                </div>
                                <div className={styles.scanningMeta}>
                                    <div className={styles.terminalHeader}>
                                        <div className={styles.terminalDot} />
                                        <span className={styles.terminalTitle}>NEURAL ENGINE ACTIVE</span>
                                    </div>
                                    <h3 className={styles.phaseLabel}>PHASE {currentPhase + 1}: {SCAN_PHASES[currentPhase]}</h3>
                                    <div className={styles.progressBar}>
                                        <motion.div
                                            className={styles.progressFill}
                                            animate={{ width: `${analysisProgress}%` }}
                                        />
                                    </div>
                                    <div className={styles.progressStats}>
                                        <span>STATUS: CALCULATING HYPOTHESIS</span>
                                        <span>{Math.round(analysisProgress)}% FIDELITY</span>
                                    </div>
                                    <div className={styles.dataStream}>
                                        {deterministicSeeds.map((seed, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: [0, 1, 0], x: 0 }}
                                                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                                                className={styles.streamLine}
                                            >
                                                {`> 0x${seed} - ${TERMINAL_MESSAGES[i % TERMINAL_MESSAGES.length]}...`}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <aside className={styles.analysisSidebar}>
                    <Panel variant="glass" padding="lg" className={styles.analysisCard}>
                        <div className={styles.statusIndicator}>
                            <div className={styles.pulse} />
                            SYSTEM: READY
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <Shield size={20} className={styles.inlineIcon} />
                                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>End-to-end encrypted scholarly data transmission.</span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <Zap size={20} className={styles.inlineIcon} />
                                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Neural Hypothesis Engine powered by DeepSeek R1.</span>
                            </div>
                        </div>
                        <div style={{ marginTop: '12px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                            <p style={{ fontSize: '10px', color: 'var(--text-tertiary)', lineHeight: '1.6' }}>
                                <Info size={10} style={{ display: 'inline', marginRight: '4px' }} />
                                Tip: High-resolution images and detailed stratigraphic notes significantly improve classification confidence.
                            </p>
                        </div>
                    </Panel>
                </aside>
            </div>
        </div>
    );
}
