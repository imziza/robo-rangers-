'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Activity,
    Shield,
    Globe,
    Zap,
    Clock,
    ArrowUpRight,
    Microscope,
    Database,
    AlertCircle
} from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import styles from './page.module.css';

const RECENT_ACTIVITY = [
    { id: 1, type: 'analysis', title: 'Sumerian Tablet #082', detail: 'Spectrographic match 98.4%', time: '2m ago' },
    { id: 2, type: 'vault', title: 'Egyptian Funerary Mask', detail: 'Archived in Sector G-4', time: '14m ago' },
    { id: 3, type: 'discovery', title: 'Smithsonian Cross-Ref', detail: '3 new similarity matches', time: '1h ago' },
    { id: 4, type: 'system', title: 'Global Node Sync', detail: 'London Institute connected', time: '3h ago' },
];

const METRICS = [
    { label: 'Platform Integrity', value: '99.9%', trend: '+0.1%', status: 'stable' },
    { label: 'Neural Throughput', value: '4.2 TB/s', trend: '+12%', status: 'stable' },
    { label: 'Archived Specimens', value: '12,842', trend: '+142', status: 'stable' },
    { label: 'Pending Hypotheses', value: '24', trend: '-2', status: 'pending' },
];

export default function DashboardPage() {
    const [greeting, setGreeting] = useState('Initializing');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 18) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');
    }, []);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={styles.subtitle}
                >
                    Aletheon Intelligence Hub
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={styles.title}
                >
                    {greeting}, Scholar
                </motion.h1>
            </header>

            <div className={styles.grid}>
                {/* Main Pulse View */}
                <div className={styles.pulseCard}>
                    <Panel variant="glass" padding="lg" className={styles.widget}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                <Activity size={14} />
                                Laboratory Pulse
                            </h2>
                            <Button variant="outline" size="sm" rightIcon={<ArrowUpRight size={14} />}>
                                Full Feed
                            </Button>
                        </div>

                        <div className={styles.feedList}>
                            {RECENT_ACTIVITY.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={styles.feedItem}
                                >
                                    <div className={styles.feedIcon}>
                                        {item.type === 'analysis' && <Microscope size={16} />}
                                        {item.type === 'vault' && <Database size={16} />}
                                        {item.type === 'discovery' && <Globe size={16} />}
                                        {item.type === 'system' && <Shield size={16} />}
                                    </div>
                                    <div className={styles.feedContent}>
                                        <span className={styles.feedTitle}>{item.title}</span>
                                        <span className={styles.feedMeta}>{item.detail}</span>
                                    </div>
                                    <span className={styles.feedTime}>{item.time}</span>
                                </motion.div>
                            ))}
                        </div>
                    </Panel>

                    <Panel variant="glass" padding="lg" className={styles.widget}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                <Globe size={14} />
                                Global Discovery Nodes
                            </h2>
                        </div>
                        <div className={styles.miniMap}>
                            <div className={styles.mapOverlay} />
                            {/* Mock Node Markers */}
                            <div className={styles.nodeMarker} style={{ top: '30%', left: '45%' }} />
                            <div className={styles.nodeMarker} style={{ top: '60%', left: '20%' }} />
                            <div className={styles.nodeMarker} style={{ top: '40%', left: '75%' }} />
                        </div>
                    </Panel>
                </div>

                {/* Sidebar Metrics */}
                <div className={styles.statusCard}>
                    <Panel variant="glass" padding="lg" className={styles.widget} style={{ display: 'flex', flexDirection: 'column' }}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                <Shield size={14} />
                                System Integrity
                            </h2>
                        </div>
                        <div className={styles.integrityGrid}>
                            {METRICS.map((metric, i) => (
                                <div key={metric.label} className={styles.integrityMetric}>
                                    <span className={styles.metricLabel}>{metric.label}</span>
                                    <div className={styles.metricValue}>{metric.value}</div>
                                    <div className={styles.metricSub}>
                                        <Zap size={10} />
                                        {metric.trend}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: 'auto', paddingTop: 'var(--space-4)' }}>
                             <Button variant="primary" fullWidth leftIcon={<Zap size={16} />}>
                                Optimize Systems
                            </Button>
                        </div>
                    </Panel>

                    <Panel variant="glass" padding="lg" className={styles.widget}>
                         <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>
                                <Clock size={14} />
                                Active Shifts
                            </h2>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--status-stable)' }} />
                                <span>Team Alpha: Giza Plateau</span>
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--status-pending)' }} />
                                <span>Team Beta: Mesoamerican Archive</span>
                            </div>
                        </div>
                    </Panel>
                </div>
            </div>
        </div>
    );
}
