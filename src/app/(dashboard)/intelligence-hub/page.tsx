'use client';

import { motion } from 'framer-motion';
import {
    Activity,
    Brain,
    TrendingUp,
    Globe,
    Shield,
    Zap,
    Layers,
    Search,
    Cpu,
    Target
} from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import styles from './page.module.css';

const FORECAST_DATA = [
    { region: 'Nile Delta', probability: 82, trend: 'up', tag: 'High Potential' },
    { region: 'Mesopotamia', probability: 64, trend: 'stable', tag: 'Stable' },
    { region: 'Indus Valley', probability: 45, trend: 'down', tag: 'Dormant' },
    { region: 'Mesoamerica', probability: 76, trend: 'up', tag: 'Active' },
];

export default function IntelligenceHub() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.titleWrapper}>
                    <Brain className={styles.headerIcon} size={32} />
                    <div>
                        <h1 className={styles.title}>Intelligence Hub</h1>
                        <p className={styles.subtitle}>CROSS-DOMAIN ANALYTICS & DISCOVERY FORECASTING</p>
                    </div>
                </div>
                <div className={styles.systemStatus}>
                    <div className={styles.pulse} />
                    CORE COGNITION ACTIVE
                </div>
            </header>

            <div className={styles.grid}>
                {/* Discovery Forecasting */}
                <Panel variant="glass" padding="lg" className={styles.span2}>
                    <div className={styles.sectionHeader}>
                        <Target className={styles.sectionIcon} />
                        <h3>Discovery Forecasting</h3>
                    </div>
                    <div className={styles.forecastGrid}>
                        {FORECAST_DATA.map((item, i) => (
                            <div key={i} className={styles.forecastItem}>
                                <div className={styles.forecastHeader}>
                                    <span className={styles.regionName}>{item.region}</span>
                                    <span className={`${styles.trendTag} ${styles[item.trend]}`}>
                                        {item.trend === 'up' ? <TrendingUp size={12} /> : item.trend === 'down' ? <Activity size={12} /> : <Globe size={12} />}
                                        {item.tag}
                                    </span>
                                </div>
                                <div className={styles.probabilityBar}>
                                    <motion.div
                                        className={styles.probabilityFill}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.probability}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                    />
                                </div>
                                <span className={styles.probabilityText}>{item.probability}% Match Confidence</span>
                            </div>
                        ))}
                    </div>
                </Panel>

                {/* Platform Integrity */}
                <Panel variant="metal" padding="lg">
                    <div className={styles.sectionHeader}>
                        <Shield className={styles.sectionIcon} />
                        <h3>Archival Integrity</h3>
                    </div>
                    <div className={styles.integrityScore}>
                        <span className={styles.scoreValue}>98.4</span>
                        <span className={styles.scoreLabel}>FIDELITY INDEX</span>
                    </div>
                    <div className={styles.integrityStats}>
                        <div className={styles.integrityStat}>
                            <span className={styles.statVal}>1.2k</span>
                            <span className={styles.statLabel}>Digitized</span>
                        </div>
                        <div className={styles.integrityStat}>
                            <span className={styles.statVal}>42</span>
                            <span className={styles.statLabel}>Verified</span>
                        </div>
                    </div>
                </Panel>

                {/* Global Activity Feed */}
                <Panel variant="void" padding="lg" className={styles.span3}>
                    <div className={styles.sectionHeader}>
                        <Activity className={styles.sectionIcon} />
                        <h3>Global Discovery Stream</h3>
                    </div>
                    <div className={styles.activityStream}>
                        {[1, 2, 3, 4, 5].map((_, i) => (
                            <div key={i} className={styles.activityItem}>
                                <div className={styles.activityDot} />
                                <div className={styles.activityContent}>
                                    <span className={styles.activityTime}>{i * 2}h ago</span>
                                    <p className={styles.activityText}>
                                        New spectrographic signature detected in <strong>Sector {7 + i}</strong>. Cross-referencing with Arch-Atlas database.
                                    </p>
                                </div>
                                <Zap size={14} className={styles.activityIcon} />
                            </div>
                        ))}
                    </div>
                </Panel>

                {/* Cognitive Insights */}
                <Panel variant="glass" padding="lg">
                    <div className={styles.sectionHeader}>
                        <Cpu className={styles.sectionIcon} />
                        <h3>Cognitive Synthesis</h3>
                    </div>
                    <div className={styles.insightBox}>
                        <p className="font-academic italic text-lg leading-relaxed text-secondary">
                            "AI core identifies a 14% increase in stylistic overlap between Northern and Southern trade routes. Recommend immediate re-analysis of artifact group #42."
                        </p>
                    </div>
                </Panel>
            </div>
        </div>
    );
}
