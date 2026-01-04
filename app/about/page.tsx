"use client";
import React from "react";
import { Header } from "@/components/landing/Header";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { NeuralNetwork } from "@/components/animations/NeuralNetwork";
import { PageTransition } from "@/components/animations/PageTransition";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import Link from "next/link";
import { ShieldCheck, UserCheck, Heart, Medal } from "lucide-react";

export default function AboutPage() {
    return (
        <PageTransition>
            <main className="relative min-h-screen text-white">
                <ParticleBackground />
                <NeuralNetwork />
                <Header />

                <div className="pt-32 px-8 max-w-5xl mx-auto space-y-24 pb-32 text-center">
                    <section className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold text-purple-400"
                        >
                            <Medal className="w-3 h-3" />
                            <span>Microsoft Imagine Cup Finalist</span>
                        </motion.div>
                        <h1 className="text-4xl md:text-7xl font-bold tracking-tight">The Vision Behind <span className="neuro-gradient-text">NeuroFlow</span></h1>
                        <p className="text-white/60 text-xl max-w-3xl mx-auto leading-relaxed">
                            We believe productivity isn&apos;t about working harder. It&apos;s about creating workspaces that respect human biology.
                        </p>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-cyan-400">Why we built this.</h2>
                            <p className="text-white/60 leading-relaxed">
                                Modern tools are designed for machines, not minds. They treat every task as equal, every notification as urgent, and every user as an infinite resource.
                            </p>
                            <p className="text-white/60 leading-relaxed">
                                As software engineers and researchers, we saw the impact of this design failure firsthand: burnout, overwhelm, and the &quot;paralysis of choice.&quot; We built NeuroFlow AI to prove that productivity tools can—and should—adapt to us.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 flex gap-4">
                                <ShieldCheck className="w-6 h-6 text-cyan-400 mt-1" />
                                <div>
                                    <h4 className="font-bold mb-1">Ethical by Design</h4>
                                    <p className="text-sm text-white/50">NeuroFlow AI will never diagnose or label. We provide support, not clinical assessment.</p>
                                </div>
                            </div>
                            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 flex gap-4">
                                <UserCheck className="w-6 h-6 text-purple-400 mt-1" />
                                <div>
                                    <h4 className="font-bold mb-1">User Agency First</h4>
                                    <p className="text-sm text-white/50">You are always in control. Our AI suggests; you decide. No forced interventions.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Disclaimer Section */}
                    <section className="p-12 rounded-[40px] bg-red-500/5 border border-red-500/10 space-y-6">
                        <div className="flex justify-center flex-col items-center gap-4">
                            <Heart className="w-12 h-12 text-red-400" />
                            <h3 className="text-2xl font-bold">A Note on Human Well-being</h3>
                        </div>
                        <p className="text-sm text-white/60 max-w-2xl mx-auto leading-relaxed">
                            NeuroFlow AI is a productivity enhancement prototype. It is not a medical device. We do not diagnose, treat, or offer clinical support for neurodiverse conditions. Our goal is simply to create more adaptive interfaces that reduce cognitive friction for everyone.
                        </p>
                        <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">NeuroFlow AI Product Team • Microsoft Imagine Cup Project</p>
                    </section>

                    {/* Call to Action */}
                    <section className="space-y-12">
                        <h2 className="text-3xl md:text-5xl font-bold">Join the movement toward human-centric AI.</h2>
                        <Link href="/dashboard" className="inline-block">
                            <AnimatedButton className="px-16 py-6 text-2xl" onClick={() => { }}>Adapt Your Mind</AnimatedButton>
                        </Link>
                    </section>
                </div>
            </main>
        </PageTransition>
    );
}
