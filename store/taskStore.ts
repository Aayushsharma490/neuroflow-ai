import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateCognitiveSignals, CognitiveSignals, InteractionSignal } from '../lib/ai-engine/cognitiveDetector';
import { getDecisionRules, AIDecision } from '../lib/ai-engine/decisionEngine';
import { applyUIAdaptations, UIState } from '../lib/ai-engine/adaptiveController';

export interface Task {
    id: string;
    title: string;
    completed: boolean;
    dueDate?: string;
    delayDays: number;
    subtasks?: Task[];
    isStretchGoal?: boolean;
}

interface NeuroStore {
    tasks: Task[];
    interactions: InteractionSignal[];
    signals: CognitiveSignals;
    decisions: AIDecision[];
    uiState: UIState;

    // Actions
    addTask: (title: string) => void;
    toggleTask: (id: string) => void;
    deleteTask: (id: string) => void;
    trackInteraction: (type: InteractionSignal['type']) => void;
    runAI: () => void;
}

export const useNeuroStore = create<NeuroStore>()(
    persist(
        (set, get) => ({
            tasks: [],
            interactions: [],
            signals: {
                loadScore: 0,
                focusScore: 100,
                switchingRate: 0,
                completionVelocity: 0,
                avgTaskDelay: 0,
            },
            decisions: [],
            uiState: {
                density: 'comfortable',
                showSuggestions: true,
                focusModeActive: false,
                accentColor: '--neuro-bright-cyan',
            },

            addTask: (title) => {
                const newTask: Task = {
                    id: Math.random().toString(36).substr(2, 9),
                    title,
                    completed: false,
                    delayDays: 0,
                };
                set((state) => ({ tasks: [...state.tasks, newTask] }));
                get().runAI();
            },

            toggleTask: (id) => {
                set((state) => ({
                    tasks: state.tasks.map((t) =>
                        t.id === id ? { ...t, completed: !t.completed } : t
                    ),
                }));
                get().trackInteraction('task_complete');
                get().runAI();
            },

            deleteTask: (id) => {
                set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }));
                get().runAI();
            },

            trackInteraction: (type) => {
                const newInteraction: InteractionSignal = {
                    timestamp: Date.now(),
                    type,
                };
                set((state) => ({
                    interactions: [...state.interactions, newInteraction].slice(-100), // Keep last 100
                }));
                if (type === 'app_switch' || type === 'task_view') {
                    get().runAI();
                }
            },

            runAI: () => {
                const { tasks, interactions } = get();
                const signals = calculateCognitiveSignals(tasks, interactions);
                const decisions = getDecisionRules(signals, tasks);
                const uiState = applyUIAdaptations(decisions);

                set({ signals, decisions, uiState });
            },
        }),
        {
            name: 'neuroflow-storage',
        }
    )
);
