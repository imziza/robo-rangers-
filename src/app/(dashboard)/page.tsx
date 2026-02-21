'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity,
    ShieldCheck,
    Globe,
    Zap,
    TrendingUp,
    Microscope,
    Clock,
    ChevronRight,
    Search,
    Database,
    AlertCircle
} from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { createSupabaseBrowserClient } from '@/lib/supabase';
import styles from './page.module.css';

const INTEGRITY_METRICS = [
    { label: 'Neural Sync', value: 98.4, status: 'Stable' },
    { label: 'Archival Integrity', value: 92.1, status: 'Optimal' },
    { label: 'GPS Precision', value: 99.9, status: 'Locked' },
];

export default function PulseDashboard() {
    const supabase = createSupabaseBrowserClient();
    const [recentAnalyses, setRecentAnalyses] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            setIsLoading(true);
            try {
                const { data } = await supabase
                    .from('artifacts')
                    .select('id, title, status, created_at, confidence_score')
                    .order('created_at', { ascending: false })
                    .limit(5);
                setRecentAnalyses(data || []);
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    return (
        <div className={styles.container}>
            {/* --- Hero Welcome --- */}
            <header className={styles.header}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h1 className={styles.title}>Aletheon Pulse</h1>
                    <p className={styles.subtitle}>GLOBAL INTELLIGENCE & ARCHIVAL OPERATIONS</p>
                </motion.div>

                <div className={styles.systemStatus}>
                    <div className={styles.pulseDot} />
                    <span>SYSTEMS NOMINAL</span>
                </div>
            </header>

            <div className={styles.grid}>
                {/* --- Main Intelligence Feed --- */}
                <Panel className={styles.mainFeed} variant="glass">
                    <div className={styles.panelHeader}>
                        <Activity size={18} className={styles.panelIcon} />
                        <h2>Laboratory Feed</h2>
                        <span className={styles.liveBadge}>LIVE</span>
                    </div>

                    <div className={styles.feedContent}>
                        {isLoading ? (
                            <div className={styles.loading}>Initializing Feed...</div>
                        ) : recentAnalyses.length > 0 ? (
                            recentAnalyses.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={styles.feedItem}
                                >
                                    <div className={styles.feedIcon}>
                                        <Microscope size={16} />
                                    </div>
                                    <div className={styles.feedInfo}>
                                        <span className={styles.feedTitle}>{item.title}</span>
                                        <span className={styles.feedMeta}>
                                            {item.status.toUpperCase()} • {Math.round((item.confidence_score || 0) * 100)}% Integrity
                                        </span>
                                    </div>
                                    <div className={styles.feedTime}>
                                        <Clock size={12} />
                                        <span>{new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className={styles.emptyFeed}>
                                <AlertCircle size={32} strokeWidth={1} />
                                <p>No recent activity detected.</p>
                                <Button size="sm" variant="outline">Initiate Scan</Button>
                            </div>
                        )}
                    </div>
                </Panel>

                {/* --- Integrity Monitor --- */}
                <Panel className={styles.integrityPanel} variant="glass">
                    <div className={styles.panelHeader}>
                        <ShieldCheck size={18} className={styles.panelIcon} />
                        <h2>Platform Integrity</h2>
                    </div>

                    <div className={styles.metrics}>
                        {INTEGRITY_METRICS.map((metric, i) => (
                            <div key={metric.label} className={styles.metricItem}>
                                <div className={styles.metricLabel}>
                                    <span>{metric.label}</span>
                                    <span className={styles.metricStatus}>{metric.status}</span>
                                </div>
                                <div className={styles.metricTrack}>
                                    <motion.div
                                        className={styles.metricFill}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${metric.value}%` }}
                                        transition={{ duration: 1.5, delay: i * 0.2 }}
                                    />
                                </div>
                                <span className={styles.metricValue}>{metric.value}%</span>
                            </div>
                        ))}
                    </div>
                </Panel>

                {/* --- Global Nodes Mini-Atlas --- */}
                <Panel className={styles.nodesPanel} variant="glass">
                    <div className={styles.panelHeader}>
                        <Globe size={18} className={styles.panelIcon} />
                        <h2>Global Nodes</h2>
                        <Button variant="ghost" size="sm" className={styles.expandBtn}>
                            <ChevronRight size={14} />
                        </Button>
                    </div>

                    <div className={styles.miniMap}>
                        {/* CSS-based mini map placeholder */}
                        <div className={styles.mapGrid}>
                            {[...Array(12)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ opacity: [0.2, 0.5, 0.2] }}
                                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                                    className={styles.gridNode}
                                />
                            ))}
                        </div>
                        <div className={styles.mapOverlays}>
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className={styles.hotspot}
                                style={{ top: '30%', left: '45%' }}
                            />
                            <motion.div
                                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
                                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                                className={styles.hotspot}
                                style={{ top: '60%', left: '70%' }}
                            />
                        </div>
                        <div className={styles.mapLabel}>SECTOR 7 ACTIVE</div>
                    </div>

                    <div className={styles.nodeStats}>
                        <div className={styles.nodeStat}>
                            <TrendingUp size={14} />
                            <span>14 NEW FINDS</span>
                        </div>
                        <div className={styles.nodeStat}>
                            <Zap size={14} />
                            <span>3 EMERGENCY RESPONSES</span>
                        </div>
                    </div>
                </Panel>

                {/* --- Quick Actions --- */}
                <div className={styles.quickActions}>
                    <Button variant="primary" fullWidth leftIcon={<Search size={18} />}>Universal Search</Button>
                    <Button variant="outline" fullWidth leftIcon={<Database size={18} />}>Open Vault</Button>
                </div>
            </div>
        </div>
    );
}
