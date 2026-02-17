'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/components/ui/Toast';

interface AnalysisState {
    isAnalyzing: boolean;
    progress: number;
    currentPhase: string;
    artifactId?: string;
}

interface AnalysisContextType {
    analysis: AnalysisState;
    startAnalysis: (images: string[], notes: string, location: any, userId: string) => Promise<void>;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

const SCAN_PHASES = ['Initializing Sensors', 'Mapping Signature', 'Identifying Material', 'Cross-Referencing', 'Generating Hypothesis', 'Finalizing Report'];

export function AnalysisProvider({ children }: { children: React.ReactNode }) {
    const { showToast } = useToast();
    const [analysis, setAnalysis] = useState<AnalysisState>({
        isAnalyzing: false,
        progress: 0,
        currentPhase: ''
    });

    const startAnalysis = async (images: string[], notes: string, location: any, userId: string) => {
        setAnalysis({ isAnalyzing: true, progress: 0, currentPhase: SCAN_PHASES[0] });

        const startTime = Date.now();
        const expectedDuration = 15000; // 15 seconds expected

        const progressInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(99, Math.round((elapsed / expectedDuration) * 100));
            const phaseIndex = Math.min(Math.floor((progress / 100) * SCAN_PHASES.length), SCAN_PHASES.length - 1);

            setAnalysis(prev => ({
                ...prev,
                progress,
                currentPhase: SCAN_PHASES[phaseIndex]
            }));
        }, 500);

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ images, notes, location, userId })
            });

            const result = await response.json();

            if (response.ok) {
                clearInterval(progressInterval);
                setAnalysis({
                    isAnalyzing: false,
                    progress: 100,
                    currentPhase: 'Complete',
                    artifactId: result.artifactId
                });

                showToast(`Analysis Complete: ${result.report.title}`, 'success');

                // Add to local catalog for persistence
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
                localStorage.setItem(`report_${result.artifactId}`, JSON.stringify(result.report));
            } else {
                throw new Error(result.details || result.error);
            }
        } catch (error) {
            clearInterval(progressInterval);
            setAnalysis({ isAnalyzing: false, progress: 0, currentPhase: 'Failed' });
            alert(`Analysis Protocol Failed: ${error instanceof Error ? error.message : 'Unknown Error'}`);
        }
    };

    return (
        <AnalysisContext.Provider value={{ analysis, startAnalysis }}>
            {children}
        </AnalysisContext.Provider>
    );
}

export function useAnalysis() {
    const context = useContext(AnalysisContext);
    if (!context) throw new Error('useAnalysis must be used within AnalysisProvider');
    return context;
}
