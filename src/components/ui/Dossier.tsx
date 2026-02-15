'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Shield, Calendar, Microscope, Info, Share2, Download, Zap } from 'lucide-react';
import { Button } from './Button';
import { Panel } from './Panel';
import { useRouter } from 'next/navigation';
import styles from './Dossier.module.css';

interface Artifact {
    id: string;
    title: string;
    classification: string | null;
    material: string | null;
    era: string | null;
    status: 'stable' | 'critical' | 'pending';
    confidence_score: number | null;
    created_at: string;
    description?: string;
    latitude?: number;
    longitude?: number;
    images?: { image_url: string; is_primary: boolean }[];
}

interface DossierProps {
    artifact: Artifact | null;
    isOpen: boolean;
    onClose: () => void;
}

export function Dossier({ artifact, isOpen, onClose }: DossierProps) {
    const router = useRouter();

    if (!artifact) return null;

    const flyToSite = () => {
        if (artifact.latitude && artifact.longitude) {
            router.push(`/atlas?lat=${artifact.latitude}&lng=${artifact.longitude}&zoom=12`);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className={styles.backdrop}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Drawer */}
                    <motion.aside
                        className={styles.drawer}
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        <header className={styles.header}>
                            <div className={styles.headerTop}>
                                <span className={styles.idTag}>SPECIMEN ID: {artifact.id.slice(0, 12).toUpperCase()}</span>
                                <button onClick={onClose} className={styles.closeBtn}>
                                    <X size={20} />
                                </button>
                            </div>
                            <h2 className={styles.title}>{artifact.title}</h2>
                        </header>

                        <div className={styles.content}>
                            {/* Image Showcase */}
                            <div className={styles.imageSection}>
                                {artifact.images && artifact.images.length > 0 ? (
                                    <img
                                        src={artifact.images.find(img => img.is_primary)?.image_url || artifact.images[0].image_url}
                                        alt={artifact.title}
                                        className={styles.mainImage}
                                    />
                                ) : (
                                    <div className={styles.imagePlaceholder}>
                                        <Shield size={64} strokeWidth={0.5} />
                                        <span>Optical Data Missing</span>
                                    </div>
                                )}
                                <div className={styles.integrityBadge}>
                                    <Zap size={12} />
                                    {Math.round((artifact.confidence_score || 0) * 100)}% FIDELITY
                                </div>
                            </div>

                            {/* Quick Stats Grid */}
                            <div className={styles.statsGrid}>
                                <div className={styles.statItem}>
                                    <Calendar size={14} className={styles.statIcon} />
                                    <div>
                                        <span className={styles.statLabel}>Temporal Zone</span>
                                        <span className={styles.statValue}>{artifact.era || 'Unknown'}</span>
                                    </div>
                                </div>
                                <div className={styles.statItem}>
                                    <Microscope size={14} className={styles.statIcon} />
                                    <div>
                                        <span className={styles.statLabel}>Classification</span>
                                        <span className={styles.statValue}>{artifact.classification || 'Unclassified'}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Detailed Analysis */}
                            <section className={styles.section}>
                                <div className={styles.sectionHeader}>
                                    <Info size={16} />
                                    <h3>Scholarly Overview</h3>
                                </div>
                                <p className={styles.description}>
                                    {artifact.description || 'Formal analysis pending. This specimen exhibits characteristics consistent with regional craftsmanship of the specified period.'}
                                </p>
                            </section>

                            {/* Location Section */}
                            {(artifact.latitude && artifact.longitude) && (
                                <section className={styles.section}>
                                    <div className={styles.sectionHeader}>
                                        <MapPin size={16} />
                                        <h3>Discovery Site</h3>
                                    </div>
                                    <Panel variant="void" padding="sm" className={styles.locationCard}>
                                        <div className={styles.coords}>
                                            <span>LAT: {artifact.latitude.toFixed(4)}°</span>
                                            <span>LNG: {artifact.longitude.toFixed(4)}°</span>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            fullWidth
                                            onClick={flyToSite}
                                            leftIcon={<MapPin size={14} />}
                                            className={styles.flyBtn}
                                        >
                                            Fly to Discovery Site
                                        </Button>
                                    </Panel>
                                </section>
                            )}
                        </div>

                        <footer className={styles.footer}>
                            <Button
                                variant="primary"
                                fullWidth
                                onClick={() => router.push(`/report/${artifact.id}`)}
                                leftIcon={<Share2 size={16} />}
                            >
                                Open Full Report
                            </Button>
                            <div className={styles.footerActions}>
                                <button className={styles.actionBtn} title="Download Record">
                                    <Download size={18} />
                                </button>
                                <button className={styles.actionBtn} title="Share Specimen">
                                    <Share2 size={18} />
                                </button>
                            </div>
                        </footer>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
