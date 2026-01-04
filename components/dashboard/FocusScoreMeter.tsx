"use client";
import { motion } from "framer-motion";

interface FocusScoreMeterProps {
    score: number;
}

export const FocusScoreMeter = ({ score }: FocusScoreMeterProps) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const getColor = () => {
        if (score > 70) return "stroke-neuro-focus-green";
        if (score > 40) return "stroke-neuro-alert-amber";
        return "stroke-neuro-overload-red";
    };

    return (
        <div className="relative flex items-center justify-center w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
                <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    className="stroke-white/5"
                    strokeWidth="8"
                    fill="none"
                />
                <motion.circle
                    cx="64"
                    cy="64"
                    r={radius}
                    className={getColor()}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-2xl font-bold text-white"
                >
                    {Math.round(score)}
                </motion.span>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-semibold">Focus</span>
            </div>
        </div>
    );
};
