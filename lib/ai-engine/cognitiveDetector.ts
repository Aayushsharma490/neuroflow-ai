export interface InteractionSignal {
  timestamp: number;
  type: 'task_view' | 'task_drag' | 'app_switch' | 'task_complete' | 'idle_detected';
  metadata?: any;
}

export interface CognitiveSignals {
  loadScore: number;
  focusScore: number;
  switchingRate: number; // switches per hour
  completionVelocity: number; // tasks per hour
  avgTaskDelay: number; // avg days since creation
}

export const calculateCognitiveSignals = (
  tasks: any[],
  interactions: InteractionSignal[]
): CognitiveSignals => {
  const now = Date.now();
  const oneHourAgo = now - 3600000;
  const recentInteractions = interactions.filter(i => i.timestamp > oneHourAgo);
  
  // 1. Task Switching Rate
  const switches = recentInteractions.filter(i => i.type === 'app_switch' || i.type === 'task_view').length;
  const switchingRate = switches; // Simplified for this prototype

  // 2. Completion Velocity
  const completions = recentInteractions.filter(i => i.type === 'task_complete').length;
  const completionVelocity = completions;

  // 3. Avg Task Delay
  const overdueTasks = tasks.filter(t => t.dueDate && new Date(t.dueDate).getTime() < now && !t.completed);
  const avgDelay = tasks.length > 0 
    ? tasks.reduce((acc, t) => acc + (t.delayDays || 0), 0) / tasks.length 
    : 0;

  // 4. Focus Score (0-100)
  // Decay Focus if switching is high, Boost if completions are consistent
  let focusScore = 100 - (switchingRate * 5);
  focusScore += (completionVelocity * 10);
  focusScore = Math.max(0, Math.min(100, focusScore));

  // 5. Cognitive Load Score (0-100)
  let loadScore = (tasks.filter(t => !t.completed).length * 10);
  loadScore += (overdueTasks.length * 20);
  loadScore += (switchingRate * 10);
  loadScore -= (completionVelocity * 15);
  loadScore = Math.max(0, Math.min(100, loadScore));

  return {
    loadScore,
    focusScore,
    switchingRate,
    completionVelocity,
    avgTaskDelay: avgDelay
  };
};
