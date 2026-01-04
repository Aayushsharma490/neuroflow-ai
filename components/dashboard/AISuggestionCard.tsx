"use client";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, X } from "lucide-react";
import { AIDecision } from "@/lib/ai-engine/decisionEngine";

interface AISuggestionCardProps {
    decision: AIDecision;
    onDismiss: () => void;
    onAccept: () => void;
}

export const AISuggestionCard = ({ decision, onDismiss, onAccept }: AISuggestionCardProps) => {
    return (
        <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 50, opacity: 0 }}
            className={`p-4 rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md relative overflow-hidden group`}
        >
            <div className="absolute top-0 right-0 p-2">
                <button onClick={onDismiss} className="text-white/20 hover:text-white/60 transition-colors">
                    <X className="w-3 h-3" />
                </button>
            </div>

            <div className="flex gap-3">
                <div className="mt-1">
                    <div className="p-1.5 rounded-lg bg-neuro-bright-cyan/20">
                        <Sparkles className="w-4 h-4 text-neuro-bright-cyan" />
                    </div>
                </div>
                <div>
                    <h4 className="text-xs font-bold text-white mb-1">AI Recommendation</h4>
                    <p className="text-sm text-white/60 leading-tight mb-3">
                        {decision.message}
                    </p>
                    <button
                        onClick={onAccept}
                        className="flex items-center gap-2 text-xs font-semibold text-neuro-bright-cyan hover:gap-3 transition-all"
                    >
                        Apply Adaptation <ArrowRight className="w-3 h-3" />
                    </button>
                </div>
            </div>

            {decision.priority === 'high' && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-neuro-overload-red" />
            )}
        </motion.div>
    );
};
