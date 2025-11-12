
import React from 'react';

interface WidgetProps {
    children: React.ReactNode;
    className?: string;
    title: string;
    icon: React.ReactNode;
}

export const Widget: React.FC<WidgetProps> = ({ children, className = '', title, icon }) => {
    return (
        <div className={`
            bg-slate-800/30 backdrop-blur-xl
            border border-slate-700/50 rounded-2xl shadow-lg
            p-4 sm:p-6 transition-all duration-300
            hover:border-cyan-400/50 hover:shadow-cyan-500/10
            ${className}
        `}>
            <div className="flex items-center gap-3 mb-4">
                <div className="text-cyan-400">
                    {icon}
                </div>
                <h3 className="font-bold text-lg text-slate-200">{title}</h3>
            </div>
            {children}
        </div>
    );
};
