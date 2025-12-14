'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Sidebar } from '@/components/Sidebar';
import { TaskSelector } from '@/components/TaskSelector';
import { ExpandableInput } from '@/components/ExpandableInput';
import { DeliverableList } from '@/components/DeliverableList';
import { DeliverableViewer } from '@/components/DeliverableViewer';
import { CreateProjectModal } from '@/components/CreateProjectModal';
import { DeliverableType } from '@/types/deliverable';
import { Send, Loader2, Sparkles } from 'lucide-react';

export default function Home() {
  const {
    projects,
    activeProjectId,
    taskPrompts,
    setActiveProject,
    createProject,
    addDeliverable,
    updateDeliverable,
    getActiveProject
  } = useStore();

  const activeProject = getActiveProject();

  const [selectedTask, setSelectedTask] = useState<DeliverableType | null>(null);
  const [userInput, setUserInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedDeliverableId, setSelectedDeliverableId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Derived state to keep viewer in sync with store updates
  const selectedDeliverable = activeProject?.deliverables.find(d => d.id === selectedDeliverableId) || null;

  const handleCreateProject = (name: string, description: string) => {
    createProject(name, description);
  };

  const handleGenerate = async () => {
    if (!selectedTask || !userInput.trim() || !activeProjectId) return;

    setIsGenerating(true);
    try {
      const systemPrompt = taskPrompts[selectedTask];

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task: selectedTask,
          userInput,
          projectId: activeProjectId,
          systemPrompt
        }),
      });

      const data = await response.json();

      if (data.content) {
        const taskLabels: Record<string, string> = {
          'market-research': 'Market Research',
          'problem-framing': 'Problem Framing',
          'prd': 'PRD',
          'user-stories': 'User Stories',
          'prototyping-prompt': 'Prototyping Prompt',
          'feature-release': 'Release Comms'
        }

        // Generate a smart title
        const shortInput = userInput.slice(0, 40).replace(/\n/g, ' ');
        const title = `${taskLabels[selectedTask]}: ${shortInput}${userInput.length > 40 ? '...' : ''}`;

        addDeliverable(activeProjectId, {
          projectId: activeProjectId,
          type: selectedTask,
          title: title,
          content: data.content,
          userInput: userInput,
        });

        setUserInput('');
        setSelectedDeliverableId(null);
      } else {
        const errorMessage = data.error || 'Unknown error';
        const errorDetails = data.details || '';
        console.error('API Error:', errorMessage, errorDetails);
        alert(`Failed to generate content: ${errorMessage}\n${errorDetails}`);
      }
    } catch (error) {
      console.error(error);
      alert('Error connecting to generation service');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex bg-[#0f0f0f] min-h-screen text-gray-100 font-sans">
      <Sidebar
        projects={projects}
        activeProjectId={activeProjectId}
        onSelectProject={setActiveProject}
        onCreateProject={() => setIsModalOpen(true)}
      />

      <main className="flex-1 ml-64 p-6 md:p-10 max-w-5xl mx-auto w-full transition-all">
        {!activeProject ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 opacity-60 mt-20">
            <div className="p-6 bg-gray-900 rounded-full border border-gray-800">
              <Sparkles size={48} className="text-gray-600" />
            </div>
            <h2 className="text-xl font-medium text-gray-400">Select or create a project to begin</h2>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">{activeProject.name}</h1>
              {activeProject.description && (
                <p className="text-gray-500">{activeProject.description}</p>
              )}
            </div>

            {/* Task Selector */}
            <section>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">1. Select AI Task</h2>
              <TaskSelector
                selectedTask={selectedTask}
                onSelect={setSelectedTask}
              />
            </section>

            {/* Input Area */}
            <section className="relative group">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                2. Describe your request
              </h2>
              <div className="relative">
                <ExpandableInput
                  value={userInput}
                  onValueChange={setUserInput}
                  placeholder={selectedTask ? `Describe what you need for ${selectedTask}...` : "Select a task first..."}
                  disabled={!selectedTask || isGenerating}
                  className={!selectedTask ? "opacity-50 cursor-not-allowed" : ""}
                />

                <div className="absolute bottom-3 right-3">
                  <button
                    onClick={handleGenerate}
                    disabled={!selectedTask || !userInput.trim() || isGenerating}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 disabled:text-gray-500 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-lg shadow-blue-900/20 disabled:shadow-none"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Generate
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* Deliverables List */}
            <section className="pt-10 border-t border-gray-800">
              <DeliverableList
                deliverables={activeProject.deliverables}
                onSelectDeliverable={(d: any) => setSelectedDeliverableId(d.id)}
              />
            </section>
          </div>
        )}
      </main>

      <DeliverableViewer
        deliverable={selectedDeliverable}
        onClose={() => setSelectedDeliverableId(null)}
        onUpdate={(content: string) => {
          if (activeProjectId && selectedDeliverable) {
            updateDeliverable(activeProjectId, selectedDeliverable.id, content);
          }
        }}
      />

      <CreateProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProject}
      />
    </div>
  );
}
