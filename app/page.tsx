"use client";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { NeuralNetwork } from "@/components/animations/NeuralNetwork";
import { PageTransition } from "@/components/animations/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { Brain, Zap, Shield, Globe, Users, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <PageTransition>
      <main className="relative min-h-screen text-white">
        <ParticleBackground />
        <NeuralNetwork />
        <Header />
        <Hero />

        {/* Value Prop Section */}
        <section className="px-8 py-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <GlassCard delay={0.1}>
              <Brain className="w-12 h-12 text-neuro-bright-cyan mb-6" />
              <h3 className="text-2xl font-bold mb-4">Signal Detection</h3>
              <p className="text-white/60">AI monitors behavioral rhythms—typing speed, task delays, and switching patterns—to gauge cognitive load.</p>
            </GlassCard>
            <GlassCard delay={0.2}>
              <Shield className="w-12 h-12 text-neuro-flow-purple mb-6" />
              <h3 className="text-2xl font-bold mb-4">Ethical AI</h3>
              <p className="text-white/60">No diagnosis, no labels. Just rule-based decision intelligence that respects human agency and privacy.</p>
            </GlassCard>
            <GlassCard delay={0.3}>
              <Zap className="w-12 h-12 text-neuro-focus-green mb-6" />
              <h3 className="text-2xl font-bold mb-4">Adaptive Interface</h3>
              <p className="text-white/60">The UI literally reshapes itself to protect your flow, hiding distractions and chunking huge tasks automatically.</p>
            </GlassCard>
          </motion.div>
        </section>

        {/* Global Impact Section */}
        <section className="px-8 py-32 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Aligned with <span className="neuro-gradient-text">Global Goals</span></h2>
              <p className="text-lg text-white/60 leading-relaxed">
                NeuroFlow AI directly supports UN SDG 3 (Good Health and Well-being) and SDG 10 (Reduced Inequalities) by creating inclusive workspaces for neurodiverse minds.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400"><Globe className="w-5 h-5" /></div>
                  <span className="text-sm font-semibold">Inclusive Design</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400"><Users className="w-5 h-5" /></div>
                  <span className="text-sm font-semibold">Neurodiversity</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10 text-green-400"><Heart className="w-5 h-5" /></div>
                  <span className="text-sm font-semibold">Mental Well-being</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400"><Shield className="w-5 h-5" /></div>
                  <span className="text-sm font-semibold">Zero Data Mining</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-neuro-bright-cyan/20 to-neuro-flow-purple/20 blur-[100px] -z-10" />
              <GlassCard className="!p-12 text-center space-y-6">
                <div className="text-6xl font-black neuro-gradient-text tracking-tighter">SDG 10.2</div>
                <p className="font-bold text-white/80">Empower and promote social, economic and political inclusion of all.</p>
                <div className="h-1 w-20 bg-neuro-bright-cyan mx-auto rounded-full" />
                <p className="text-xs text-white/40 uppercase tracking-widest">NeuroFlow AI Vision 2025</p>
              </GlassCard>
            </div>
          </div>
        </section>

        <footer className="px-8 py-12 text-center text-white/20 text-xs border-t border-white/5 bg-[#05050a]">
          <p>© 2025 NeuroFlow AI. Built for Microsoft Imagine Cup. No APIs were harmed in the making of this AI.</p>
        </footer>
      </main>
    </PageTransition>
  );
}
