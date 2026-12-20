export interface LLMModel {
    model: string;
    provider?: string;
    simpleBench?: number | null; // Simple Bench
    valsIndex?: number | null; // Vals Index GDP-weighted benchmark, %
    fictionLiveBench?: number | null; // Fiction.LiveBench @ 60k tokens
    aiderBench?: number | null;  // Aider SWE
    aaUrl?: string;
    aaSetting?: string;
    AAIndex51?: number | null;
    AAIndex?: number | null; // v5.0.2, paired with the original cost and token totals
    webdevElo?: number | null; // Web Development Arena, ELO
    mcBenchElo?: number | null; // Minecraft Bench, ELO
    SWEBench?: number | null; // Software Engineering Bench Verified 500, %
    GPQAdiamond?: number | null; // Google-proof Q and A Diamond hard, %
    HumLastExam?: number | null; // Humanity's last exam, %
    VendingBench?: number | null; // Vending-Bench 2 average ending balance, USD
    ARCAGI2?: number | null; // ARC AGI 2 Benchmark, %
    snitchBench?: number | null; // SnitchBench Gov Snitch Rate, %
    bullshitBench?: number | null; // BullshitBench v2 clear pushback, all attempts, %
    vibeCodeBench?: number | null; // Vibe Code Bench v1.1.1 end-to-end web app dev, %
    context?: number;
    inputPrice?: number;
    outputPrice?: number;
    costAAIndex?: number; // Cost (USD) to run all evaluations in the Artificial Analysis Intelligence Index
    tokenUseAAIndex?: number; // Output Tokens Used to Run Artificial Analysis Intelligence Index, Millions
    outputSpeed?: number | null; // Output speed in tokens per second
    outputSpeedSource?: string;
    hasVision?: boolean;
    toolUse?: boolean;
    notes?: string;
    pricingUrl?: string;  // Changed from required to optional
    inputPriceCacheHit?: number;
    maxOutputTokens?: number;
    maxOutputTokensBeta?: number;
    modelUrl?: string;
    releaseDate?: string; // Model release date (ISO 8601, YYYY-MM-DD)
    developer: string;
    hasReasoning?: boolean; // Add the new property for thinking/reasoning mode
    parametersB?: number | null; // Model parameter count, billions
    parametersEstimated?: boolean; // Whether parameter count is estimated
}

export interface CalculatorState {
    inputTokens: number;
    outputTokens: number;
    isVisible: boolean;
}
