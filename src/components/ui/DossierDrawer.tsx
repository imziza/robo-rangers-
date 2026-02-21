'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    X,
    Shield,
    MapPin,
    Calendar,
    Hash,
    Layers,
    Cpu,
    ChevronRight,
    Maximize2
} from 'lucide-react';
import { Button } from './Button';
import { Panel } from './Panel';
import styles from './DossierDrawer.module.css';

interface DossierDrawerProps {
    artifact: any;
    isOpen: boolean;
    onClose: () => void;
    onFlyToAtlas: (lat: number, lng: number) => void;
    onViewFullReport: (id: string) => void;
}

export function DossierDrawer({ artifact, isOpen, onClose, onFlyToAtlas, onViewFullReport }: DossierDrawerProps) {
    if (!artifact) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className={styles.overlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.aside
                        className={styles.drawer}
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <header className={styles.header}>
                            <div className={styles.headerTop}>
                                <div className={styles.statusBadge}>
                                    <div className={styles.pulse} />
                                    <span>ACTIVE DOSSIER</span>
                                </div>
                                <button onClick={onClose} className={styles.closeBtn}>
                                    <X size={20} />
                                </button>
                            </div>
                            <h2 className={styles.title}>{artifact.title}</h2>
                            <p className={styles.subtitle}>ID: {artifact.id.slice(0, 8).toUpperCase()}</p>
                        </header>

                        <div className={styles.content}>
                            {/* --- Image Section --- */}
                            <div className={styles.imageWrapper}>
                                {artifact.images?.[0] ? (
                                    <img src={artifact.images[0].image_url} alt={artifact.title} className={styles.image} />
                                ) : (
                                    <div className={styles.imagePlaceholder}>
                                        <Layers size={48} strokeWidth={0.5} />
                                        <span>NO VISUAL DATA</span>
                                    </div>
                                )}
                                <div className={styles.imageOverlay}>
                                    <div className={styles.integrityBar}>
                                        <div
                                            className={styles.integrityFill}
                                            style={{ width: `${Math.round((artifact.confidence_score || 0) * 100)}%` }}
                                        />
                                    </div>
                                    <span className={styles.integrityLabel}>INTEGRITY: {Math.round((artifact.confidence_score || 0) * 100)}%</span>
                                </div>
                            </div>

                            {/* --- Data Grid --- */}
                            <div className={styles.dataGrid}>
                                <div className={styles.dataItem}>
                                    <Calendar size={14} />
                                    <div className={styles.dataText}>
                                        <span className={styles.label}>ERA</span>
                                        <span className={styles.value}>{artifact.era || 'Unclassified'}</span>
                                    </div>
                                </div>
                                <div className={styles.dataItem}>
                                    <Layers size={14} />
                                    <div className={styles.dataText}>
                                        <span className={styles.label}>MATERIAL</span>
                                        <span className={styles.value}>{artifact.material || 'Unknown'}</span>
                                    </div>
                                </div>
                                <div className={styles.dataItem}>
                                    <Hash size={14} />
                                    <div className={styles.dataText}>
                                        <span className={styles.label}>CLASSIFICATION</span>
                                        <span className={styles.value}>{artifact.classification || 'N/A'}</span>
                                    </div>
                                </div>
                                <div className={styles.dataItem}>
                                    <Shield size={14} />
                                    <div className={styles.dataText}>
                                        <span className={styles.label}>STATUS</span>
                                        <span className={styles.value} style={{ color: artifact.status === 'stable' ? 'var(--status-stable)' : 'var(--status-pending)' }}>
                                            {artifact.status.toUpperCase()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* --- Geospatial Data --- */}
                            <Panel variant="void" className={styles.geoPanel}>
                                <div className={styles.geoHeader}>
                                    <MapPin size={14} />
                                    <span>GEOSPATIAL COORDINATES</span>
                                </div>
                                <div className={styles.coords}>
                                    {artifact.latitude ? (
                                        <>
                                            <span>LAT: {artifact.latitude.toFixed(6)}°</span>
                                            <span>LNG: {artifact.longitude.toFixed(6)}°</span>
                                        </>
                                    ) : (
                                        <span className={styles.noCoords}>COORDINATES NOT INITIALIZED</span>
                                    )}
                                </div>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    fullWidth
                                    disabled={!artifact.latitude}
                                    onClick={() => onFlyToAtlas(artifact.latitude, artifact.longitude)}
                                    leftIcon={<Maximize2 size={14} />}
                                >
                                    Locate on Atlas
                                </Button>
                            </Panel>

                            {/* --- AI Insights Summary --- */}
                            <div className={styles.aiSummary}>
                                <div className={styles.aiHeader}>
                                    <Cpu size={14} />
                                    <span>SCHOLARLY HYPOTHESIS</span>
                                </div>
                                <p>
                                    {artifact.description || "Archival analysis suggests this specimen belongs to a period of significant cultural transition. Further spectrographic validation is required to confirm exact lineage."}
                                </p>
                            </div>
                        </div>

                        <footer className={styles.footer}>
                            <Button
                                variant="primary"
                                fullWidth
                                onClick={() => onViewFullReport(artifact.id)}
                                rightIcon={<ChevronRight size={18} />}
                            >
                                Open Full Report
                            </Button>
                        </footer>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
