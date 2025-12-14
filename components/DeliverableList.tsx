import { Deliverable } from '@/types/deliverable';
import { cn } from '@/lib/utils';
import { FileText, Calendar, ChevronRight } from 'lucide-react';

interface DeliverableListProps {
    deliverables: Deliverable[];
    onSelectDeliverable: (deliverable: Deliverable) => void;
}

export function DeliverableList({ deliverables, onSelectDeliverable }: DeliverableListProps) {
    if (deliverables.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500 border border-dashed border-gray-800 rounded-xl bg-gray-900/50">
                <p>No deliverables generated yet.</p>
                <p className="text-xs mt-1">Select a task above to start.</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Generated Deliverables</h2>
            {deliverables.map((deliverable) => (
                <button
                    key={deliverable.id}
                    onClick={() => onSelectDeliverable(deliverable)}
                    className="w-full bg-[#1a1a1a] hover:bg-[#222] border border-gray-800 hover:border-gray-700 rounded-xl p-4 transition-all text-left flex items-start gap-4 group"
                >
                    <div className="p-2.5 rounded-lg bg-gray-800 text-blue-400 group-hover:bg-blue-500/10 group-hover:text-blue-300 transition-colors">
                        <FileText size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="font-medium text-gray-200 truncate pr-2">{deliverable.title}</h3>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-800 text-gray-400 whitespace-nowrap border border-gray-700 capitalize">
                                {deliverable.type.replace('-', ' ')}
                            </span>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-2 mb-2">
                            {deliverable.content.slice(0, 150).replace(/[#*`\[\]]/g, '')}...
                        </p>
                        <div className="flex items-center text-[10px] text-gray-600">
                            <Calendar size={10} className="mr-1" />
                            {new Date(deliverable.createdAt).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </div>
                    </div>
                    <ChevronRight size={16} className="text-gray-600 group-hover:text-gray-400 self-center" />
                </button>
            ))}
        </div>
    );
}
