'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, FileText, Upload, Microscope } from 'lucide-react';
import { useAnalysis, SCAN_PHASES } from '@/providers/AnalysisProvider';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import styles from './page.module.css';

function AnalysisContent() {
    const router = useRouter();
    const { startAnalysis, isAnalyzing, progress, currentPhase, artifactId, error } = useAnalysis();
    const { showToast } = useToast();

    const [images, setImages] = useState<any[]>([]);
    const [notes, setNotes] = useState('');
    const [location, setLocation] = useState<any>(null);

    useEffect(() => {
        if (progress === 100 && artifactId) {
            const timeout = setTimeout(() => {
                router.push(`/report/${artifactId}`);
            }, 1500);
            return () => clearTimeout(timeout);
        }
    }, [progress, artifactId, router]);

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
                    showToast('Geospatial link established.', 'success');
                },
                (err) => {
                    console.error('GPS Error:', err);
                    showToast('Geospatial link failed. Check permissions.', 'error');
                }
            );
        } else {
            showToast('Device does not support satellite positioning.', 'error');
        }
    };

    const handleExecute = async () => {
        if (images.length === 0) return;
        await startAnalysis(images, notes, location);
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
                                exit={{ opacity: 0, scale: 0.95 }}
                                className={styles.inputStack}
                            >
                                <section className={styles.section}>
                                    <h2 className={styles.sectionTitle}>
                                        <Camera size={16} className={styles.inlineIcon} />
                                        01 OPTICAL CAPTURE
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
                                </section>

                                <section className={styles.section}>
                                    <h2 className={styles.sectionTitle}>
                                        <FileText size={16} className={styles.inlineIcon} />
                                        02 FIELD OBSERVATIONS
                                    </h2>
                                    <Textarea
                                        placeholder="INPUT STRATIGRAPHIC OBSERVATIONS..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        variant="dark"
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
                                            <Button variant="outline" fullWidth onClick={requestGPS}>
                                                INITIALIZE GEOSPATIAL LINK
                                            </Button>
                                        )}
                                    </div>
                                </section>

                                <Button
                                    variant="primary"
                                    fullWidth
                                    disabled={images.length === 0}
                                    onClick={handleExecute}
                                    leftIcon={<Microscope size={18} />}
                                >
                                    EXECUTE ANALYSIS
                                </Button>
                            </motion.div>
                        ) : (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={styles.scanningWrapper}>
                                <div className={styles.scannerDisk}>
                                    <div className={styles.scanLine} />
                                    <Microscope size={48} className={styles.scanningIcon} />
                                    <svg className={styles.scannerRing} viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="10 5" />
                                    </svg>
                                </div>
                                <div className={styles.scanningMeta}>
                                    <div className={styles.terminalHeader}>
                                        <span className={styles.terminalDot} />
                                        <span className={styles.terminalTitle}>ANALYSIS IN PROGRESS</span>
                                    </div>
                                    <h3 className={styles.phaseLabel}>PHASE {currentPhase + 1}: {SCAN_PHASES[currentPhase]}</h3>
                                    <div className={styles.progressBar}>
                                        <motion.div
                                            className={styles.progressFill}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${progress}%` }}
                                        />
                                    </div>
                                    <div className={styles.progressStats}>
                                        <span>SIGNAL: SECURE</span>
                                        <span>{Math.round(progress)}% COMPLETE</span>
                                    </div>
                                    <div className={styles.dataStream}>
                                        {Array(5).fill(0).map((_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: [0, 1, 0], x: 0 }}
                                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                                                className={styles.streamLine}
                                            >
                                                {`> 0x${Math.random().toString(16).slice(2, 10).toUpperCase()} - EXTRACTING METADATA...`}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                                {progress === 100 && (
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className={styles.completionNote}
                                    >
                                        ANALYSIS COMPLETE. REDIRECTING TO DOSSIER...
                                    </motion.p>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <aside className={styles.analysisSidebar}>
                    <div className={styles.analysisCard}>
                        <div className={styles.statusIndicator}>
                            <div className={styles.pulse} />
                            LAB STATUS: {isAnalyzing ? 'PROCESSING' : 'ACTIVE'}
                        </div>
                        <p className={styles.disclaimer}>
                            {isAnalyzing
                                ? 'The hypothesis engine is currently cross-referencing global antiquity databases. You may navigate away; analysis will continue in the background.'
                                : 'Initialize optical sensors and field observations to generate a high-fidelity digital specimen report. Our AI-driven hypothesis engine utilizes L-Band satellite data and spectrographic mapping.'}
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default function AnalysisPage() {
    return (
        <Suspense fallback={<div>Loading Laboratory...</div>}>
            <AnalysisContent />
        </Suspense>
    );
}
