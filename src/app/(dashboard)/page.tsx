'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Zap,
    Shield,
    Globe,
    Activity,
    ArrowRight,
    Microscope,
    Database,
    Clock,
    TrendingUp
} from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { createSupabaseBrowserClient } from '@/lib/supabase';
import styles from './page.module.css';

export default function DashboardHome() {
    const supabase = createSupabaseBrowserClient();
    const [recentArtifacts, setRecentArtifacts] = useState<any[]>([]);
    const [integrity, setIntegrity] = useState(98.4);
    const [activeLabs, setActiveLabs] = useState(3);

    useEffect(() => {
        const fetchRecent = async () => {
            const { data } = await supabase
                .from('artifacts')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(3);
            if (data) setRecentArtifacts(data);
        };
        fetchRecent();
    }, []);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h1 className={styles.title}>Aletheon Pulse</h1>
                    <p className={styles.subtitle}>CENTRAL INTELLIGENCE & PLATFORM INTEGRITY</p>
                </motion.div>
                <div className={styles.systemStatus}>
                    <div className={styles.statusItem}>
                        <span className={styles.statusLabel}>CORE STATUS</span>
                        <span className={styles.statusValue}>OPTIMAL</span>
                    </div>
                    <div className={styles.statusDivider} />
                    <div className={styles.statusItem}>
                        <span className={styles.statusLabel}>LATENCY</span>
                        <span className={styles.statusValue}>14MS</span>
                    </div>
                </div>
            </header>

            <div className={styles.grid}>
                {/* System Integrity Widget */}
                <Panel variant="glass" className={styles.integrityWidget}>
                    <div className={styles.widgetHeader}>
                        <Shield size={20} className={styles.widgetIcon} />
                        <h3>Platform Integrity</h3>
                    </div>
                    <div className={styles.integrityScore}>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={styles.scoreValue}
                        >
                            {integrity}%
                        </motion.span>
                        <div className={styles.integrityBar}>
                            <motion.div
                                className={styles.integrityFill}
                                initial={{ width: 0 }}
                                animate={{ width: `${integrity}%` }}
                            />
                        </div>
                    </div>
                    <p className={styles.widgetDesc}>All archival nodes are synchronized. No data degradation detected in the last 72 hours.</p>
                </Panel>

                {/* Laboratory Feed */}
                <Panel variant="glass" className={styles.feedWidget}>
                    <div className={styles.widgetHeader}>
                        <Activity size={20} className={styles.widgetIcon} />
                        <h3>Laboratory Feed</h3>
                    </div>
                    <div className={styles.feedList}>
                        {recentArtifacts.length > 0 ? (
                            recentArtifacts.map((art, i) => (
                                <motion.div
                                    key={art.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={styles.feedItem}
                                >
                                    <div className={styles.feedIcon}>
                                        <Microscope size={14} />
                                    </div>
                                    <div className={styles.feedContent}>
                                        <span className={styles.feedTitle}>{art.title}</span>
                                        <span className={styles.feedMeta}>Analysis Complete • {new Date(art.created_at).toLocaleTimeString()}</span>
                                    </div>
                                    <ArrowRight size={14} className={styles.feedArrow} />
                                </motion.div>
                            ))
                        ) : (
                            <div className={styles.emptyFeed}>No recent activity detected.</div>
                        )}
                    </div>
                    <Button variant="ghost" size="sm" fullWidth className={styles.viewMoreBtn}>
                        View All Activity
                    </Button>
                </Panel>

                {/* Mini Atlas / Global Nodes */}
                <Panel variant="glass" className={styles.atlasWidget}>
                    <div className={styles.widgetHeader}>
                        <Globe size={20} className={styles.widgetIcon} />
                        <h3>Global Discovery Nodes</h3>
                    </div>
                    <div className={styles.miniMap}>
                        {/* Simulated Map View */}
                        <div className={styles.mapGrid} />
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                className={styles.mapMarker}
                                style={{
                                    top: `${20 + Math.random() * 60}%`,
                                    left: `${20 + Math.random() * 60}%`
                                }}
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 1, 0.5]
                                }}
                                transition={{
                                    duration: 2 + Math.random() * 2,
                                    repeat: Infinity
                                }}
                            />
                        ))}
                    </div>
                    <div className={styles.atlasStats}>
                        <div className={styles.stat}>
                            <span className={styles.statLabel}>Active Excavations</span>
                            <span className={styles.statValue}>12</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statLabel}>Pending Sync</span>
                            <span className={styles.statValue}>4</span>
                        </div>
                    </div>
                </Panel>

                {/* Quick Actions */}
                <div className={styles.quickActions}>
                    <Button variant="primary" fullWidth leftIcon={<Microscope size={18} />} onClick={() => window.location.href='/analysis'}>
                        Initiate New Scan
                    </Button>
                    <Button variant="outline" fullWidth leftIcon={<Database size={18} />} onClick={() => window.location.href='/vault'}>
                        Access Vault
                    </Button>
                </div>
            </div>
        </div>
    );
}
