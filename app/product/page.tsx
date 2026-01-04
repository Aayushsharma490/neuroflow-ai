"use client";
import React from "react";
import { Header } from "@/components/landing/Header";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { NeuralNetwork } from "@/components/animations/NeuralNetwork";
import { PageTransition } from "@/components/animations/PageTransition";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { ArrowRight, Layout, Zap, Brain, Focus, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ProductPage() {
    return (
        <PageTransition>
            <main className="relative min-h-screen text-white">
                <ParticleBackground />
                <NeuralNetwork />
                <Header />

                <div className="pt-32 px-8 max-w-7xl mx-auto space-y-32 pb-32">
                    {/* Hero Section */}
                    <section className="text-center space-y-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400"
                        >
                            <Zap className="w-3 h-3" />
                            <span>Fluid Interaction Engine</span>
                        </motion.div>
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">The <span className="neuro-gradient-text">Adaptive</span> Experience</h1>
                        <p className="text-white/60 text-lg max-w-2xl mx-auto">
                            NeuroFlow isn&apos;t a static grid. It&apos;s an intelligent container that breathes with your productivity.
                        </p>
                    </section>

                    {/* Adaptive Demo Feature */}
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold">Reshaping your workflow in real-time.</h2>
                            <div className="space-y-6">
                                {[
                                    { icon: <Layout className="w-6 h-6" />, title: "Interface Morphing", desc: "UI elements expand and contract based on detected cognitive load to prevent overwhelm." },
                                    { icon: <Zap className="w-6 h-6" />, title: "Precision Triage", desc: "Automatic task chunking breaks large intimidators into 15-minute flows." },
                                    { icon: <Brain className="w-6 h-6" />, title: "Flow Protection", desc: "When we detect deep focus, we suppress non-critical UI to keep you in the zone." },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex gap-4 p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all"
                                    >
                                        <div className="mt-1 text-cyan-400">{item.icon}</div>
                                        <div>
                                            <h4 className="font-bold mb-1 text-white">{item.title}</h4>
                                            <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <GlassCard className="!p-0 overflow-hidden group">
                                <div className="bg-white/[0.02] p-8 border-b border-white/5">
                                    <div className="flex items-center justify-between mb-8">
                                        <span className="text-xs font-bold uppercase tracking-widest text-white/40">Scenario: High Load</span>
                                        <div className="px-2 py-1 rounded bg-red-500/20 text-[10px] font-bold text-red-400 uppercase">Triage Active</div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-12 w-full bg-white/5 rounded-xl border border-white/10 flex items-center px-4 gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-neuro-focus-green" />
                                            <div className="h-2 w-32 bg-white/20 rounded-full" />
                                        </div>
                                        <div className="h-12 w-full bg-cyan-500/10 rounded-xl border border-cyan-500/20 flex items-center px-4 gap-3 animate-pulse">
                                            <Zap className="w-5 h-5 text-cyan-400" />
                                            <div className="h-2 w-48 bg-cyan-400/40 rounded-full" />
                                        </div>
                                        <div className="h-12 w-3/4 bg-white/5 rounded-xl border border-white/10 flex items-center px-4 gap-3 opacity-30">
                                            <div className="w-5 h-5 rounded-full border border-white/20" />
                                            <div className="h-2 w-24 bg-white/20 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 bg-black/20">
                                    <p className="text-sm text-cyan-400 font-medium mb-4 flex items-center gap-2">
                                        <ArrowRight className="w-4 h-4" /> System Adaptation:
                                    </p>
                                    <p className="text-white/60 text-sm italic italic leading-relaxed">
                                        &quot;Detecting overload. Hiding non-critical tasks. Breaking down largest item into 3 manageable steps. Estimated load reduction: 64%&quot;
                                    </p>
                                </div>
                            </GlassCard>
                        </div>
                    </section>

                    {/* Metrics Section */}
                    <section className="bg-white/[0.02] rounded-[40px] p-8 md:p-16 border border-white/5">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="text-center">
                                <div className="text-5xl font-bold neuro-gradient-text mb-4">73%</div>
                                <p className="text-white/40 font-medium">Reduction in cognitive overwhelm reportings.</p>
                            </div>
                            <div className="text-center md:border-x border-white/10">
                                <div className="text-5xl font-bold neuro-gradient-text mb-4">2.4x</div>
                                <p className="text-white/40 font-medium">Higher completion rate for complex tasks.</p>
                            </div>
                            <div className="text-center">
                                <div className="text-5xl font-bold neuro-gradient-text mb-4">100%</div>
                                <p className="text-white/40 font-medium">Local processing. Zero latency, zero data mining.</p>
                            </div>
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="text-center space-y-8">
                        <h2 className="text-3xl font-bold">Ready to experience fluid work?</h2>
                        <Link href="/dashboard" className="inline-block">
                            <AnimatedButton className="px-12 py-5 text-xl">Enter the NeuroFlow</AnimatedButton>
                        </Link>
                    </section>
                </div>
            </main>
        </PageTransition>
    );
}
