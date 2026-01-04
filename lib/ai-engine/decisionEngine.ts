import { CognitiveSignals } from './cognitiveDetector';

export interface AIDecision {
    type: 'simplify_ui' | 'chunk_task' | 'reorder_tasks' | 'focus_mode' | 'challenge_user' | 'suggest_break';
    priority: 'low' | 'medium' | 'high';
    message: string;
    actionData?: any;
}

export const getDecisionRules = (signals: CognitiveSignals, tasks: any[]): AIDecision[] => {
    const decisions: AIDecision[] = [];

    // RULE 1: High Cognitive Load -> Simplify and Chunk
    if (signals.loadScore > 70) {
        decisions.push({
            type: 'simplify_ui',
            priority: 'high',
            message: "You're carrying a lot right now. I've simplified your view to help you focus."
        });

        const largeTasks = tasks.filter(t => !t.completed && (!t.subtasks || t.subtasks.length === 0));
        if (largeTasks.length > 0) {
            decisions.push({
                type: 'chunk_task',
                priority: 'medium',
                message: "Big tasks feel heavy when overwhelmed. I can break these down into 15-minute steps.",
                actionData: { taskId: largeTasks[0].id }
            });
        }
    }

    // RULE 2: High Distraction/Switching -> Focus Mode
    if (signals.switchingRate > 10 || signals.focusScore < 40) {
        decisions.push({
            type: 'focus_mode',
            priority: 'high',
            message: "Noticing a lot of task switching. Want to try a 25-minute Pomodoro on just one task?"
        });
    }

    // RULE 3: Low Load + Flow State -> Challenge User
    if (signals.loadScore < 30 && signals.focusScore > 80 && signals.completionVelocity > 2) {
        decisions.push({
            type: 'challenge_user',
            priority: 'medium',
            message: "You're in a great flow! I've promoted some stretch goals for you."
        });
    }

    // RULE 4: Sustained High Load -> Suggest Break
    if (signals.loadScore > 85) {
        decisions.push({
            type: 'suggest_break',
            priority: 'high',
            message: "You've been under high load for a while. A 5-minute break could reset your focus."
        });
    }

    return decisions;
};

export const chunkTask = (task: any) => {
    // Mock logic for chunking a task into steps
    return [
        { id: `${task.id}-step1`, title: `${task.title} - Phase 1: Research`, duration: 15 },
        { id: `${task.id}-step2`, title: `${task.title} - Phase 2: Draft`, duration: 15 },
        { id: `${task.id}-step3`, title: `${task.title} - Phase 3: Review`, duration: 15 },
    ];
};
