'use client';

import { motion } from 'framer-motion';
import {
  Activity,
  Zap,
  Shield,
  Search,
  Users,
  TrendingUp,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import styles from './page.module.css';
import Link from 'next/link';

const STATS = [
  { label: 'Active Scans', value: '12', icon: Activity, color: 'var(--status-stable)' },
  { label: 'Integrity Rating', value: '98.4%', icon: Shield, color: 'var(--gold-primary)' },
  { label: 'Team Members', value: '8', icon: Users, color: 'var(--status-verified)' },
  { label: 'Discoveries', value: '1,240', icon: Zap, color: 'var(--status-pending)' },
];

const RECENT_ACTIVITY = [
  { id: 1, type: 'scan', title: 'Egyptian Funerary Mask', time: '2m ago', status: 'Complete' },
  { id: 2, type: 'discovery', title: 'Mayan Obsidian Blade', time: '15m ago', status: 'Verified' },
  { id: 3, type: 'team', title: 'Dr. Aris joined Research Team Gamma', time: '1h ago', status: 'Update' },
];

export default function DashboardPulse() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className={styles.title}>Aletheon Pulse</h1>
          <p className={styles.subtitle}>COMMAND CENTER & GLOBAL ACTIVITY MONITOR</p>
        </motion.div>

        <div className={styles.headerActions}>
          <div className={styles.statusPill}>
            <div className={styles.pulseDot} />
            SYSTEMS NOMINAL
          </div>
          <span className={styles.version}>v4.2.0-STABLE</span>
        </div>
      </header>

      <div className={styles.grid}>
        {/* Stats Section */}
        <section className={styles.statsSection}>
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Panel variant="glass" className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: stat.color }}>
                  <stat.icon size={20} />
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>{stat.label}</span>
                  <span className={styles.statValue}>{stat.value}</span>
                </div>
              </Panel>
            </motion.div>
          ))}
        </section>

        {/* Main Feed */}
        <div className={styles.mainFeed}>
          <Panel variant="glass" padding="lg" className={styles.feedPanel}>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>Intelligence Stream</h2>
              <TrendingUp size={16} className={styles.panelIcon} />
            </div>

            <div className={styles.activityList}>
              {RECENT_ACTIVITY.map((item, i) => (
                <motion.div
                  key={item.id}
                  className={styles.activityItem}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className={styles.activityDot} />
                  <div className={styles.activityContent}>
                    <span className={styles.activityTitle}>{item.title}</span>
                    <div className={styles.activityMeta}>
                      <span className={styles.activityTime}>
                        <Clock size={10} style={{ marginRight: 4 }} />
                        {item.time}
                      </span>
                      <span className={styles.activityStatus}>{item.status}</span>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className={styles.activityArrow} />
                </motion.div>
              ))}
            </div>

            <Button variant="outline" fullWidth className={styles.viewMoreBtn}>
              View Full Audit Log
            </Button>
          </Panel>
        </div>

        {/* Side Actions */}
        <aside className={styles.sideActions}>
          <Panel variant="glass" padding="lg" className={styles.actionPanel}>
            <h3 className={styles.actionTitle}>Quick Actions</h3>
            <div className={styles.actionGrid}>
              <Link href="/analysis" className={styles.actionItem}>
                <div className={styles.actionIcon}><Zap size={18} /></div>
                <span>New Scan</span>
              </Link>
              <Link href="/atlas" className={styles.actionItem}>
                <div className={styles.actionIcon}><Search size={18} /></div>
                <span>Explore Map</span>
              </Link>
              <Link href="/vault" className={styles.actionItem}>
                <div className={styles.actionIcon}><Shield size={18} /></div>
                <span>Vault</span>
              </Link>
            </div>
          </Panel>

          <Panel variant="glass" padding="lg" className={styles.discoveryPanel}>
            <div className={styles.discoveryHeader}>
              <h3 className={styles.actionTitle}>Global Discovery</h3>
              <div className={styles.liveBadge}>LIVE</div>
            </div>
            <p className={styles.discoveryText}>
              Significant anomalies detected in the **Giza Plateau** sector. Match confidence increasing.
            </p>
            <Button variant="primary" size="sm" fullWidth>
              Investigate Signal
            </Button>
          </Panel>
        </aside>
      </div>
    </div>
  );
}
