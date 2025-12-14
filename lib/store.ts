import { create } from 'zustand';
import { Project } from '@/types/project';
import { Deliverable, DeliverableType } from '@/types/deliverable';
import { getDemoProject } from './demoData';
import { DEFAULT_PROMPTS } from './prompts/index';

interface Store {
    projects: Project[];
    activeProjectId: string | null;
    taskPrompts: Record<DeliverableType, string>;

    setActiveProject: (id: string) => void;
    createProject: (name: string, description?: string) => Project;

    addDeliverable: (projectId: string, deliverable: Omit<Deliverable, 'id' | 'createdAt'>) => Deliverable;
    updateDeliverable: (projectId: string, deliverableId: string, content: string) => void;

    updateTaskPrompt: (task: DeliverableType, prompt: string) => void;
    resetTaskPrompt: (task: DeliverableType) => void;

    getActiveProject: () => Project | null;
}

export const useStore = create<Store>((set, get) => {
    // Initialize with demo project
    const demoProject = getDemoProject();

    return {
        projects: [demoProject],
        activeProjectId: demoProject.id,
        taskPrompts: { ...DEFAULT_PROMPTS },

        setActiveProject: (id) => set({ activeProjectId: id }),

        createProject: (name, description) => {
            const newProject: Project = {
                id: crypto.randomUUID(),
                name,
                description,
                createdAt: new Date(),
                deliverables: [],
            };
            set((state) => ({
                projects: [...state.projects, newProject],
                activeProjectId: newProject.id
            }));
            return newProject;
        },

        addDeliverable: (projectId, deliverableData) => {
            const newDeliverable: Deliverable = {
                id: crypto.randomUUID(),
                createdAt: new Date(),
                ...deliverableData,
            };

            set((state) => ({
                projects: state.projects.map((p) => {
                    if (p.id === projectId) {
                        return { ...p, deliverables: [newDeliverable, ...p.deliverables] };
                    }
                    return p;
                }),
            }));
            return newDeliverable;
        },

        updateDeliverable: (projectId, deliverableId, content) => {
            set((state) => ({
                projects: state.projects.map((p) => {
                    if (p.id === projectId) {
                        return {
                            ...p,
                            deliverables: p.deliverables.map((d) => {
                                if (d.id === deliverableId) {
                                    return { ...d, content, updatedAt: new Date() };
                                }
                                return d;
                            }),
                        };
                    }
                    return p;
                }),
            }));
        },

        updateTaskPrompt: (task, prompt) => {
            set((state) => ({
                taskPrompts: { ...state.taskPrompts, [task]: prompt }
            }));
        },

        resetTaskPrompt: (task) => {
            set((state) => ({
                taskPrompts: { ...state.taskPrompts, [task]: DEFAULT_PROMPTS[task] }
            }));
        },

        getActiveProject: () => {
            const { projects, activeProjectId } = get();
            return projects.find((p) => p.id === activeProjectId) || null;
        },
    };
});
