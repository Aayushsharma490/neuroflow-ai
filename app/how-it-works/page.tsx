"use client";
import React from "react";
import { Header } from "@/components/landing/Header";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { NeuralNetwork } from "@/components/animations/NeuralNetwork";
import { PageTransition } from "@/components/animations/PageTransition";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Search, Cpu, Workflow, Layers, ShieldCheck, Zap, ArrowRight } from "lucide-react";

export default function HowItWorksPage() {
    const steps = [
        {
            icon: <Search className="w-8 h-8" />,
            title: "1. Signal Detection",
            desc: "Our engine tracks background interaction patterns—not your content. It notices typing rhythm, task switching, and reaction times.",
            details: ["Inter-key latency", "Tab switching frequency", "Idle detection", "Completion velocity"]
        },
        {
            icon: <Cpu className="w-8 h-8" />,
            title: "2. Cognitive Scoring",
            desc: "Behavioral signals are fed into our rule-based AI that calculates a live Focus Score and Cognitive Load status.",
            details: ["Weighted decision logic", "Zero-cloud processing", "Pattern recognition", "Rhythm analysis"]
        },
        {
            icon: <Workflow className="w-8 h-8" />,
            title: "3. Interface Adaptation",
            desc: "The UI literally reshapes itself. Tabs disappear, tasks get chunked, and colors shift to match your neurological state.",
            details: ["UISimplify™ density engine", "Auto-chunking algorithm", "Priority reshuffling", "Focus Mode shield"]
        }
    ];

    return (
        <PageTransition>
            <main className="relative min-h-screen text-white">
                <ParticleBackground />
                <NeuralNetwork />
                <Header />

                <div className="pt-32 px-8 max-w-7xl mx-auto space-y-24 pb-32">
                    <section className="text-center space-y-6">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">How <span className="neuro-gradient-text">Ambient Intelligence</span> Works</h1>
                        <p className="text-white/60 text-lg max-w-3xl mx-auto">
                            NeuroFlow AI uses decision intelligence to create a two-way connection between your mind and your workspace.
                        </p>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, i) => (
                            <GlassCard key={i} delay={i * 0.1} className="relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-5">
                                    <Zap className="w-24 h-24" />
                                </div>
                                <div className="mb-8 p-4 rounded-2xl bg-cyan-500/10 w-fit text-cyan-400">
                                    {step.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed mb-8">
                                    {step.desc}
                                </p>
                                <div className="space-y-2">
                                    {step.details.map((detail, j) => (
                                        <div key={j} className="flex items-center gap-2 text-xs text-white/40">
                                            <div className="w-1 h-1 rounded-full bg-cyan-400" />
                                            {detail}
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        ))}
                    </section>

                    {/* Engine Logic Visualization */}
                    <section className="space-y-12">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold">The Rule-Based Engine</h2>
                            <p className="text-white/40 text-sm mt-3">No black boxes. Pure, explainable intelligence.</p>
                        </div>

                        <div className="max-w-4xl mx-auto glass-card p-12 border-cyan-500/10 bg-cyan-500/[0.02]">
                            <div className="space-y-12">
                                <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 w-full md:w-64">
                                        <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block mb-2">Input Signals</span>
                                        <p className="text-sm font-medium">15 Tasks + High Delay + Rapid Switch</p>
                                    </div>
                                    <ArrowRight className="w-8 h-8 text-cyan-500 hidden md:block" />
                                    <div className="p-6 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 w-full md:w-64">
                                        <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block mb-2">AI Logic</span>
                                        <p className="text-sm font-bold">IF Load &gt; 70 → TRASH TRIAGE</p>
                                    </div>
                                    <ArrowRight className="w-8 h-8 text-cyan-500 hidden md:block" />
                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 w-full md:w-64">
                                        <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold block mb-2">Adaptive Output</span>
                                        <p className="text-sm font-medium">Show Only 3 Tasks + Chunking Mode</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Tech Stack / Privacy */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 flex gap-6">
                            <ShieldCheck className="w-12 h-12 text-emerald-400 shrink-0" />
                            <div>
                                <h4 className="text-xl font-bold mb-2">Edge Computing</h4>
                                <p className="text-sm text-white/50 leading-relaxed">Our AI runs entirely on the Edge. Decisions are made in microseconds without ever hitting a central server or incurring API costs.</p>
                            </div>
                        </div>
                        <div className="p-8 rounded-3xl bg-purple-500/5 border border-purple-500/10 flex gap-6">
                            <Layers className="w-12 h-12 text-purple-400 shrink-0" />
                            <div>
                                <h4 className="text-xl font-bold mb-2">Explainable Logic</h4>
                                <p className="text-sm text-white/50 leading-relaxed">Unlike LLMs, NeuroFlow logic is traceable. You can audit every decision the system makes, ensuring you stay in total control of your data.</p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </PageTransition>
    );
}
