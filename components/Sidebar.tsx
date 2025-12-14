import { Plus, FolderKanban } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Project } from '@/types/project';

interface SidebarProps {
    projects: Project[];
    activeProjectId: string | null;
    onSelectProject: (id: string) => void;
    onCreateProject: () => void;
}

export function Sidebar({ projects, activeProjectId, onSelectProject, onCreateProject }: SidebarProps) {
    return (
        <div className="w-64 bg-black border-r border-gray-800 flex flex-col h-screen fixed left-0 top-0">
            <div className="p-4 border-b border-gray-800">
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-1">
                    PM Copilot
                </h1>
                <p className="text-xs text-gray-500">AI Assistant for Product Managers</p>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
                <div className="text-xs font-semibold text-gray-500 mb-2 px-2 uppercase tracking-wider">Projects</div>
                {projects.map((project) => (
                    <button
                        key={project.id}
                        onClick={() => onSelectProject(project.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left group",
                            activeProjectId === project.id
                                ? "bg-gray-800 text-white"
                                : "text-gray-400 hover:bg-gray-900 hover:text-gray-200"
                        )}
                    >
                        <FolderKanban size={16} className={cn(
                            activeProjectId === project.id ? "text-blue-400" : "text-gray-600 group-hover:text-gray-500"
                        )} />
                        <div className="flex-1 truncate">
                            <div className="truncate font-medium">{project.name}</div>
                            <div className="text-[10px] text-gray-500 truncate">
                                {project.deliverables.length} deliverable{project.deliverables.length === 1 ? '' : 's'}
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            <div className="p-3 border-t border-gray-800">
                <button
                    onClick={onCreateProject}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                    <Plus size={16} />
                    New Project
                </button>
            </div>
        </div>
    );
}
