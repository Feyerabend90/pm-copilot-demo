import { useEffect, useState } from 'react';
import { Deliverable } from '@/types/deliverable';
import { X, Edit2, Save } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

interface DeliverableViewerProps {
    deliverable: Deliverable | null;
    onClose: () => void;
    onUpdate: (content: string) => void;
}

export function DeliverableViewer({ deliverable, onClose, onUpdate }: DeliverableViewerProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState('');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (deliverable) {
            setIsVisible(true);
            setEditContent(deliverable.content);
            setIsEditing(false);
        } else {
            setIsVisible(false);
        }
    }, [deliverable]);

    const handleSave = () => {
        if (onUpdate && deliverable) {
            onUpdate(editContent);
        }
        setIsEditing(false);
    };

    return (
        <>
            <div
                className={cn(
                    "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300",
                    deliverable ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            <div
                className={cn(
                    "fixed top-0 right-0 h-full w-full md:w-[600px] lg:w-[800px] bg-[#1a1a1a] border-l border-gray-800 shadow-2xl z-50 transform transition-transform duration-300 flex flex-col",
                    deliverable ? "translate-x-0" : "translate-x-full"
                )}
            >
                {deliverable && (
                    <>
                        <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-[#1a1a1a]">
                            <div>
                                <h2 className="text-lg font-semibold text-white truncate max-w-[300px] sm:max-w-[400px]">
                                    {deliverable.title}
                                </h2>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <span className="bg-gray-800 px-2 py-0.5 rounded text-gray-400 capitalize">
                                        {deliverable.type.replace('-', ' ')}
                                    </span>
                                    <span>
                                        {new Date(deliverable.createdAt).toLocaleDateString('en-US')}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {isEditing ? (
                                    <button
                                        onClick={handleSave}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded-md text-sm transition-colors"
                                    >
                                        <Save size={16} />
                                        Save
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-sm transition-colors"
                                    >
                                        <Edit2 size={16} />
                                        Edit
                                    </button>
                                )}
                                <button
                                    onClick={onClose}
                                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto">
                            <div className="max-w-none p-6 md:p-8">
                                {isEditing ? (
                                    <textarea
                                        value={editContent}
                                        onChange={(e) => setEditContent(e.target.value)}
                                        className="w-full h-[calc(100vh-200px)] bg-[#0f0f0f] text-gray-200 p-6 rounded-lg border border-gray-800 font-mono text-sm leading-relaxed focus:ring-2 focus:ring-blue-500/50 outline-none resize-none"
                                        placeholder="Edit markdown content..."
                                    />
                                ) : (
                                    <div className="prose prose-invert prose-blue max-w-none prose-headings:font-bold prose-headings:text-gray-100 prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-white">
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{deliverable.content}</ReactMarkdown>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="p-4 border-t border-gray-800 bg-[#1a1a1a] text-xs text-gray-500 flex justify-between">
                            <span className="truncate max-w-[200px] sm:max-w-md">Input: "{deliverable.userInput}"</span>
                            {deliverable.updatedAt && (
                                <span>Edited: {new Date(deliverable.updatedAt).toLocaleString('en-US')}</span>
                            )}
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
