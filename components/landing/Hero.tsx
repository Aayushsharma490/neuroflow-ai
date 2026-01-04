"use client";
import { motion } from "framer-motion";
import { AnimatedButton } from "../ui/AnimatedButton";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 px-8 flex flex-col items-center justify-center min-h-screen text-center overflow-hidden">
            {/* Background Glow */}
            <div className="glow-orb w-[500px] h-[500px] bg-neuro-bright-cyan/20 top-1/4 -left-64" />
            <div className="glow-orb w-[600px] h-[600px] bg-neuro-flow-purple/20 bottom-1/4 -right-64" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-neuro-bright-cyan mb-8"
            >
                <Sparkles className="w-3 h-3" />
                <span>Microsoft Imagine Cup Winner</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 max-w-4xl"
            >
                Work shouldn&apos;t feel like{" "}
                <span className="neuro-gradient-text">fighting your own mind.</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl"
            >
                NeuroFlow AI detects your cognitive rhythms in real-time and dynamically
                adapts your workflow to match your mental energy.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-4"
            >
                <Link href="/dashboard">
                    <AnimatedButton className="px-8 py-4 text-lg flex items-center gap-2">
                        Start Adapting Free <ChevronRight className="w-5 h-5" />
                    </AnimatedButton>
                </Link>
                <Link href="/product">
                    <AnimatedButton variant="secondary" className="px-8 py-4 text-lg">
                        Watch Experience
                    </AnimatedButton>
                </Link>
            </motion.div>

            {/* Floating Meta Stats */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 pt-10 border-t border-white/5"
            >
                {[
                    { label: "AI Efficiency", val: "94%" },
                    { label: "Cognitive Load reduction", val: "73%" },
                    { label: "Focus Improvement", val: "2x" },
                    { label: "Zero API Cost", val: "$0" },
                ].map((stat, i) => (
                    <div key={i} className="flex flex-col gap-1">
                        <span className="text-2xl font-bold text-white">{stat.val}</span>
                        <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">{stat.label}</span>
                    </div>
                ))}
            </motion.div>
        </section>
    );
};
