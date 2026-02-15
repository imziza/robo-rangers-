export interface ScholarlyPerspective {
    scholarName: string;
    role: string;
    hypothesis: string;
}

export interface AIReport {
    title: string;
    classification: string;
    visualDescription: string;
    materialAnalysis: string;
    structuralInterpretation: string;
    symbolism: string;
    culturalContext: string;
    geographicSignificance: string;
    originHypothesis: string;
    comparativeAnalysis: string;
    confidenceScore: number;
    perspectives: ScholarlyPerspective[];
    spectrographicData: number[];
    image_url?: string;
    image_urls?: string[];
}
