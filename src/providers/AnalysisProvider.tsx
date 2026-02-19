'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '@/lib/supabase';
import { useToast } from '@/components/ui/Toast';

interface AnalysisState {
    isAnalyzing: boolean;
    progress: number;
    currentPhase: number;
    artifactId: string | null;
    error: string | null;
}

interface AnalysisContextType extends AnalysisState {
    startAnalysis: (images: any[], notes: string, location: any) => Promise<void>;
    resetAnalysis: () => void;
}

const SCAN_PHASES = [
    'Initializing Sensors',
    'Mapping Signature',
    'Identifying Material',
    'Cross-Referencing',
    'Generating Hypothesis',
    'Finalizing Report'
];

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export function AnalysisProvider({ children }: { children: React.ReactNode }) {
    const supabase = createSupabaseBrowserClient();
    const { showToast } = useToast();
    const router = useRouter();

    const [state, setState] = useState<AnalysisState>({
        isAnalyzing: false,
        progress: 0,
        currentPhase: 0,
        artifactId: null,
        error: null
    });

    const resetAnalysis = useCallback(() => {
        setState({
            isAnalyzing: false,
            progress: 0,
            currentPhase: 0,
            artifactId: null,
            error: null
        });
    }, []);

    const startAnalysis = async (images: any[], notes: string, location: any) => {
        if (images.length === 0) return;

        setState(prev => ({ ...prev, isAnalyzing: true, progress: 0, currentPhase: 0, error: null }));

        showToast('Initiating archaeological scan...', 'success');

        const progressInterval = setInterval(() => {
            setState(prev => {
                if (prev.progress >= 98) return prev;
                const nextProgress = prev.progress + Math.random() * 2;
                const nextPhase = Math.min(Math.floor((nextProgress / 100) * SCAN_PHASES.length), SCAN_PHASES.length - 1);
                return { ...prev, progress: nextProgress, currentPhase: nextPhase };
            });
        }, 1000);

        try {
            const { data: { user } } = await supabase.auth.getUser();

            const imageBase64s = await Promise.all(images.map(img =>
                new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve((reader.result as string).split(',')[1]);
                    reader.onerror = reject;
                    reader.readAsDataURL(img.file);
                })
            ));

            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    images: imageBase64s,
                    notes,
                    location,
                    userId: user?.id
                })
            });

            const result = await response.json();

            if (response.ok) {
                // Persistent storage sync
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
                setState(prev => ({ ...prev, progress: 100, currentPhase: SCAN_PHASES.length - 1, artifactId: result.artifactId }));

                showToast('Analysis complete. Dossier generated.', 'success');

                // Optional: Auto-redirect if user is still on the analysis page
                // But we'll leave that to the page component
            } else {
                throw new Error(result.details || result.error);
            }
        } catch (error: any) {
            clearInterval(progressInterval);
            setState(prev => ({ ...prev, isAnalyzing: false, error: error.message }));
            showToast(`Analysis Failed: ${error.message}`, 'error');
        }
    };

    return (
        <AnalysisContext.Provider value={{ ...state, startAnalysis, resetAnalysis }}>
            {children}
        </AnalysisContext.Provider>
    );
}

export function useAnalysis() {
    const context = useContext(AnalysisContext);
    if (context === undefined) {
        throw new Error('useAnalysis must be used within an AnalysisProvider');
    }
    return context;
}

export { SCAN_PHASES };
