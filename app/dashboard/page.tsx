"use client";
import React, { useState, useEffect } from "react";
import { Header } from "@/components/landing/Header";
import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { NeuralNetwork } from "@/components/animations/NeuralNetwork";
import { PageTransition } from "@/components/animations/PageTransition";
import { FocusScoreMeter } from "@/components/dashboard/FocusScoreMeter";
import { CognitiveLoadBar } from "@/components/dashboard/CognitiveLoadBar";
import { AISuggestionCard } from "@/components/dashboard/AISuggestionCard";
import { TaskCard } from "@/components/dashboard/TaskCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { useNeuroStore } from "@/store/taskStore";
import { Plus, Zap, History, LayoutPanelLeft, Sparkles } from "lucide-react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import confetti from "canvas-confetti";

export default function DashboardPage() {
    const {
        tasks,
        signals,
        decisions,
        uiState,
        addTask,
        toggleTask,
        deleteTask,
        runAI,
        trackInteraction
    } = useNeuroStore();

    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [items, setItems] = useState(tasks);

    useEffect(() => {
        runAI();
        trackInteraction('task_view');
    }, []);

    useEffect(() => {
        setItems(tasks);
    }, [tasks]);

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        addTask(newTaskTitle);
        setNewTaskTitle("");
        trackInteraction('task_drag');
    };

    const handleToggleTask = (id: string) => {
        toggleTask(id);
        const task = items.find(t => t.id === id);
        if (task && !task.completed) {
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 },
                colors: ['#00d4ff', '#a855f7', '#06ffa5', '#ffffff']
            });
        }
    };

    const visibleTasks = uiState.density === 'minimal'
        ? items.filter(t => !t.completed).slice(0, 3)
        : items;

    return (
        <PageTransition>
            <main className="relative min-h-screen text-white bg-[#0a0a0f] overflow-x-hidden">
                <ParticleBackground />
                <NeuralNetwork />
                <Header />

                <div className="pt-24 px-6 md:px-12 pb-12 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* SIDEBAR: Cognitive Insights */}
                    <aside className="lg:col-span-3 space-y-6">
                        <GlassCard className="!bg-white/[0.02]">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
                                <Zap className="w-4 h-4" /> Live Insights
                            </h3>

                            <div className="flex justify-center mb-8">
                                <FocusScoreMeter score={signals.focusScore} />
                            </div>

                            <CognitiveLoadBar load={signals.loadScore} />

                            <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                                <div className="flex justify-between text-xs">
                                    <span className="text-white/40">Switching Rate</span>
                                    <span className="font-mono text-neuro-bright-cyan">{signals.switchingRate} / hr</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-white/40">Velocity</span>
                                    <span className="font-mono text-neuro-focus-green">{signals.completionVelocity} tasks / hr</span>
                                </div>
                            </div>
                        </GlassCard>

                        <GlassCard className="!bg-white/[0.02]">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                                <History className="w-4 h-4" /> Interaction Rhythm
                            </h3>
                            <div className="h-24 w-full flex items-end gap-1 px-1">
                                {[40, 70, 45, 90, 65, 30, 80, 50, 60, 40].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        className="flex-1 bg-gradient-to-t from-neuro-bright-cyan/20 to-neuro-bright-cyan/60 rounded-t-sm"
                                    />
                                ))}
                            </div>
                        </GlassCard>
                    </aside>

                    {/* MAIN: Task Board */}
                    <div className="lg:col-span-6 space-y-6">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                <h1 className="text-3xl font-bold tracking-tight">System <span className="neuro-gradient-text">Adaptive</span></h1>
                                <p className="text-sm text-white/40">Interface adjusting to {uiState.density} load mode.</p>
                            </motion.div>

                            <motion.form
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                onSubmit={handleAddTask}
                                className="w-full md:w-auto flex items-center gap-2"
                            >
                                <input
                                    type="text"
                                    value={newTaskTitle}
                                    onChange={(e) => setNewTaskTitle(e.target.value)}
                                    placeholder="New adaptive task..."
                                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-neuro-bright-cyan/50 w-full md:w-64 transition-all"
                                />
                                <AnimatedButton className="!px-3 !py-2.5" onClick={() => { }}>
                                    <Plus className="w-5 h-5" />
                                </AnimatedButton>
                            </motion.form>
                        </div>

                        <div className="space-y-4">
                            <Reorder.Group
                                axis="y"
                                values={items}
                                onReorder={setItems}
                                className="space-y-4"
                            >
                                <AnimatePresence mode="popLayout">
                                    {visibleTasks.map((task) => (
                                        <TaskCard
                                            key={task.id}
                                            task={task}
                                            onToggle={handleToggleTask}
                                            onDelete={deleteTask}
                                            isMinimal={uiState.density === 'minimal'}
                                        />
                                    ))}
                                </AnimatePresence>
                            </Reorder.Group>

                            {visibleTasks.length === 0 && (
                                <div className="py-20 text-center space-y-4 border-2 border-dashed border-white/5 rounded-3xl">
                                    <LayoutPanelLeft className="w-12 h-12 text-white/10 mx-auto" />
                                    <p className="text-white/20 text-sm">No adaptive signals detected. Add a task to begin.</p>
                                </div>
                            )}

                            {uiState.density === 'minimal' && tasks.length > visibleTasks.length && (
                                <button className="w-full py-4 text-xs font-bold uppercase tracking-widest text-white/20 hover:text-white/40 transition-colors">
                                    + {tasks.length - visibleTasks.length} More tasks hidden for focus optimization
                                </button>
                            )}
                        </div>
                    </div>

                    {/* RIGHT: AI Suggestions */}
                    <aside className="lg:col-span-3 space-y-6">
                        <div className="flex items-center gap-2 mb-2 px-1">
                            <span className="p-1 px-2 rounded-md bg-neuro-bright-cyan/20 text-[10px] font-bold text-neuro-bright-cyan uppercase tracking-tighter">AI Online</span>
                            <h3 className="text-sm font-bold text-white/80">Neuro Intelligence</h3>
                        </div>

                        <div className="space-y-4">
                            <AnimatePresence mode="popLayout">
                                {decisions.map((decision, i) => (
                                    <AISuggestionCard
                                        key={i}
                                        decision={decision}
                                        onDismiss={() => { }}
                                        onAccept={() => runAI()}
                                    />
                                ))}
                            </AnimatePresence>

                            {decisions.length === 0 && (
                                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] text-center space-y-3">
                                    <Sparkles className="w-6 h-6 text-white/10 mx-auto" />
                                    <p className="text-xs text-white/20">The engine is monitoring your rhythms. Suggestions will appear as we detect patterns.</p>
                                </div>
                            )}
                        </div>

                        {/* Focus Mode Quick Toggle */}
                        <GlassCard className={`!p-4 border-l-4 ${uiState.focusModeActive ? 'border-l-neuro-focus-green bg-neuro-focus-green/5' : 'border-l-white/10'}`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="text-xs font-bold">Focus Shield</h4>
                                    <p className="text-[10px] text-white/40">Hide all non-critical UI</p>
                                </div>
                                <div className="w-10 h-5 bg-white/10 rounded-full relative cursor-pointer p-1">
                                    <motion.div
                                        animate={{ x: uiState.focusModeActive ? 20 : 0 }}
                                        className={`w-3 h-3 rounded-full ${uiState.focusModeActive ? 'bg-neuro-focus-green' : 'bg-white/20'}`}
                                    />
                                </div>
                            </div>
                        </GlassCard>
                    </aside>

                </div>
            </main>
        </PageTransition>
    );
}
