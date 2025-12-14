import { useState, useRef, useEffect } from 'react';
import { DeliverableType } from '@/types/deliverable';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import {
    Search,
    Lightbulb,
    FileText,
    ListTodo,
    Code,
    Megaphone,
    Settings,
    X,
    RotateCcw
} from 'lucide-react';

interface TaskOption {
    id: DeliverableType;
    label: string;
    description: string;
    icon: React.ElementType;
}

export const TASKS: TaskOption[] = [
    { id: 'market-research', label: 'Market Research', description: 'Plan research & analyze competitors', icon: Search },
    { id: 'problem-framing', label: 'Problem Framing', description: 'Define problems & hypotheses', icon: Lightbulb },
    { id: 'prd', label: 'PRD', description: 'Generate Product Requirements', icon: FileText },
    { id: 'user-stories', label: 'User Stories', description: 'Create stories & criteria', icon: ListTodo },
    { id: 'prototyping-prompt', label: 'Prototyping', description: 'Prompts for AI code agents', icon: Code },
    { id: 'feature-release', label: 'Release Comms', description: 'Release notes & strategy', icon: Megaphone },
];

interface TaskSelectorProps {
    selectedTask: DeliverableType | null;
    onSelect: (task: DeliverableType) => void;
}

export function TaskSelector({ selectedTask, onSelect }: TaskSelectorProps) {
    const { taskPrompts, updateTaskPrompt, resetTaskPrompt } = useStore();
    const [editingTask, setEditingTask] = useState<DeliverableType | null>(null);
    const [promptText, setPromptText] = useState('');

    // Initialize prompt text when opening edit modal
    useEffect(() => {
        if (editingTask) {
            setPromptText(taskPrompts[editingTask]);
        }
    }, [editingTask, taskPrompts]);

    const handleSavePrompt = () => {
        if (editingTask) {
            updateTaskPrompt(editingTask, promptText);
            setEditingTask(null);
        }
    };

    const handleResetPrompt = () => {
        if (editingTask) {
            resetTaskPrompt(editingTask);
            // We don't close modal, just update the text to show the reset value
            // But since we reset in store, we need to defer the text update
            // Or we can manually get default? Easier to let the useEffect sync, but useEffect depends on taskPrompts
        }
    };

    // Listen for reset effect
    useEffect(() => {
        if (editingTask) {
            setPromptText(taskPrompts[editingTask]);
        }
    }, [taskPrompts, editingTask]);


    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                {TASKS.map((task) => {
                    const Icon = task.icon;
                    const isSelected = selectedTask === task.id;
                    return (
                        <div
                            key={task.id}
                            className={cn(
                                "relative flex flex-col items-start p-4 rounded-xl border transition-all text-left group",
                                isSelected
                                    ? "bg-blue-600/20 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                                    : "bg-[#1a1a1a] border-gray-800 hover:border-gray-600 hover:bg-[#222]"
                            )}
                        >
                            <button
                                onClick={() => onSelect(task.id)}
                                className="w-full text-left"
                            >
                                <div className={cn(
                                    "p-2 rounded-lg mb-3 transition-colors inline-block",
                                    isSelected ? "bg-blue-500/20 text-blue-400" : "bg-gray-800 text-gray-400 group-hover:bg-gray-700 group-hover:text-gray-300"
                                )}>
                                    <Icon size={20} />
                                </div>
                                <span className={cn("block font-medium text-sm mb-1", isSelected ? "text-blue-100" : "text-gray-200")}>
                                    {task.label}
                                </span>
                                <span className="block text-xs text-gray-500 leading-relaxed">
                                    {task.description}
                                </span>
                            </button>

                            {/* Settings Gear */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setEditingTask(task.id);
                                }}
                                className="absolute top-3 right-3 p-1.5 text-gray-600 hover:text-white bg-transparent hover:bg-gray-700 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                                title="Customize Prompt"
                            >
                                <Settings size={14} />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Edit Prompt Modal */}
            {editingTask && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                        <div className="flex items-center justify-between p-4 border-b border-gray-800">
                            <div className="flex items-center gap-2">
                                <Settings size={18} className="text-blue-400" />
                                <h2 className="text-lg font-semibold text-white">
                                    Customize Prompt: <span className="text-blue-400">{TASKS.find(t => t.id === editingTask)?.label}</span>
                                </h2>
                            </div>
                            <button onClick={() => setEditingTask(null)} className="text-gray-500 hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 flex-1 overflow-y-auto">
                            <p className="text-sm text-gray-400 mb-3">
                                Edit the system prompt used for this task. The user input will be appended to this prompt.
                            </p>
                            <textarea
                                value={promptText}
                                onChange={(e) => setPromptText(e.target.value)}
                                className="w-full h-[300px] md:h-[400px] bg-[#0f0f0f] border border-gray-700 rounded-lg p-4 text-sm font-mono text-gray-300 leading-relaxed focus:ring-2 focus:ring-blue-500/50 outline-none resize-none"
                                placeholder="Enter system prompt..."
                            />
                        </div>

                        <div className="p-4 border-t border-gray-800 flex justify-between items-center bg-[#1a1a1a] rounded-b-xl">
                            <button
                                onClick={handleResetPrompt}
                                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
                                title="Reset to default prompt"
                            >
                                <RotateCcw size={14} />
                                Reset to Default
                            </button>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setEditingTask(null)}
                                    className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSavePrompt}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
