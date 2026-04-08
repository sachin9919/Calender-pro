'use client';

import React, { useState } from 'react';
import { Save, Trash2, FileText } from 'lucide-react';

interface NotesSectionProps {
    notes: string;
    onNotesChange: (notes: string) => void;
    theme: 'light' | 'dark';
}

export default function NotesSection({
    notes,
    onNotesChange,
    theme,
}: NotesSectionProps) {
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = () => {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    const handleClear = () => {
        if (confirm('Are you sure you want to clear all notes?')) {
            onNotesChange('');
        }
    };

    return (
        <div className={`rounded-2xl backdrop-blur-xl border overflow-hidden ${theme === 'dark' ? 'border-purple-500/20 bg-slate-800/50' : 'border-purple-200/30 bg-white/50'
            }`}>
            <div className={`p-6 space-y-4 ${theme === 'dark' ? 'bg-slate-800/50' : 'bg-white/50'
                }`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-green-600/30' : 'bg-green-500/20'
                            }`}>
                            <FileText size={20} className={theme === 'dark' ? 'text-green-300' : 'text-green-600'} />
                        </div>
                        <div>
                            <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'
                                }`}>
                                Quick Notes
                            </h3>
                            <p className={`text-xs ${theme === 'dark' ? 'text-purple-300/50' : 'text-purple-600/50'
                                }`}>
                                Capture your thoughts
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={handleSave}
                            className={`p-2 rounded-lg transition-all hover:scale-110 ${isSaved
                                ? 'bg-green-600 text-white'
                                : theme === 'dark'
                                    ? 'bg-green-600/30 hover:bg-green-600/50 text-green-300'
                                    : 'bg-green-500/20 hover:bg-green-500/30 text-green-600'
                                }`}
                            title="Save notes"
                        >
                            <Save size={18} />
                        </button>

                        <button
                            onClick={handleClear}
                            className={`p-2 rounded-lg transition-all hover:scale-110 ${theme === 'dark'
                                ? 'bg-red-600/30 hover:bg-red-600/50 text-red-300'
                                : 'bg-red-500/20 hover:bg-red-500/30 text-red-600'
                                }`}
                            title="Clear notes"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>

                <textarea
                    value={notes}
                    onChange={(e) => onNotesChange(e.target.value)}
                    placeholder="Write your thoughts, reminders, and goals... (auto-saved)"
                    className={`
            w-full h-40 sm:h-48 p-4 rounded-xl border-2 resize-none
            transition-all duration-200 focus:outline-none focus:ring-2
            placeholder:text-sm
            ${theme === 'dark'
                            ? 'bg-slate-900/50 border-slate-600/30 text-white placeholder-slate-400 focus:ring-purple-500/50 focus:border-purple-500/50'
                            : 'bg-white/50 border-purple-200/30 text-gray-900 placeholder-purple-400/50 focus:ring-purple-500/50 focus:border-purple-500/50'
                        }
          `}
                />

                <div className="flex items-center justify-between">
                    <div className={`text-xs font-medium ${theme === 'dark' ? 'text-purple-300/50' : 'text-purple-600/50'
                        }`}>
                        {notes.length} characters
                    </div>
                    {notes.length > 0 && (
                        <div className={`text-xs px-2 py-1 rounded-full ${theme === 'dark' ? 'bg-purple-600/20 text-purple-300' : 'bg-purple-500/20 text-purple-600'
                            }`}>
                            ✓ Saved locally
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
