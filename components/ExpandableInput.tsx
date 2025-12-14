'use client';

import { useRef, useEffect, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ExpandableInputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    value: string;
    onValueChange: (value: string) => void;
}

export function ExpandableInput({ className, value, onValueChange, ...props }: ExpandableInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const adjustHeight = () => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${Math.min(textarea.scrollHeight, 300)}px`;
        }
    };

    useEffect(() => {
        adjustHeight();
    }, [value]);

    return (
        <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            className={cn(
                "w-full bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500",
                "focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none transition-all",
                "min-h-[80px] max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent",
                className
            )}
            rows={3}
            {...props}
        />
    );
}
