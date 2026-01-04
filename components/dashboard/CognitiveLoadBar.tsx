"use client";
import { motion } from "framer-motion";

interface CognitiveLoadBarProps {
    load: number;
}

export const CognitiveLoadBar = ({ load }: CognitiveLoadBarProps) => {
    const getZone = () => {
        if (load > 70) return { label: "High Overload", color: "bg-neuro-overload-red" };
        if (load > 40) return { label: "Elevated", color: "bg-neuro-alert-amber" };
        return { label: "Optimal Flow", color: "bg-neuro-focus-green" };
    };

    const zone = getZone();

    return (
        <div className="space-y-2">
            <div className="flex justify-between items-end">
                <span className="text-xs font-semibold text-white/40 uppercase tracking-widest">Cognitive Load</span>
                <span className={`text-[10px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded-full ${zone.color} text-white`}>
                    {zone.label}
                </span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden relative">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${load}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${zone.color} relative shadow-[0_0_10px_rgba(255,255,255,0.1)]`}
                >
                    {load > 70 && (
                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute inset-0 bg-white/20"
                        />
                    )}
                </motion.div>
            </div>
            {load > 70 && (
                <p className="text-[10px] text-neuro-overload-red animate-pulse flex items-center gap-1">
                    ⚠️ Triage recommended: System simplifying...
                </p>
            )}
        </div>
    );
};
