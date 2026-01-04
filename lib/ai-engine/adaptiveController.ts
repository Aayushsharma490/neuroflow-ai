import { AIDecision } from './decisionEngine';

export interface UIState {
    density: 'minimal' | 'comfortable' | 'compact';
    showSuggestions: boolean;
    focusModeActive: boolean;
    accentColor: string;
}

export const applyUIAdaptations = (decisions: AIDecision[]): UIState => {
    let state: UIState = {
        density: 'comfortable',
        showSuggestions: true,
        focusModeActive: false,
        accentColor: '--neuro-bright-cyan'
    };

    decisions.forEach(decision => {
        switch (decision.type) {
            case 'simplify_ui':
                state.density = 'minimal';
                state.accentColor = '--neuro-cosmic-blue';
                break;
            case 'focus_mode':
                state.focusModeActive = true;
                break;
            case 'challenge_user':
                state.accentColor = '--neuro-flow-purple';
                break;
        }
    });

    return state;
};
