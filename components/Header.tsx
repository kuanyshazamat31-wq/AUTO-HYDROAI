
import React from 'react';
import { View } from '../App';
import { LayoutDashboardIcon } from './icons/LayoutDashboardIcon';
import { UserIcon } from './icons/UserIcon';

interface HeaderProps {
    currentView: View;
    setCurrentView: (view: View) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
    const NavButton = ({ view, label, icon }: { view: View, label: string, icon: React.ReactNode }) => (
        <button
            onClick={() => setCurrentView(view)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                currentView === view
                    ? 'bg-cyan-400/20 text-cyan-300 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-400/30'
                    : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
            }`}
        >
            {icon}
            {label}
        </button>
    );

    return (
        <header className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
                    AUTO HYDRO AI
                </h1>
                <p className="text-sm text-slate-400 tracking-wider">The Future of Nutrient Control.</p>
            </div>
            <nav className="p-1.5 rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 flex items-center gap-2">
                <NavButton view="dashboard" label="Dashboard" icon={<LayoutDashboardIcon className="w-4 h-4" />} />
                <NavButton view="profile" label="Profile" icon={<UserIcon className="w-4 h-4" />} />
            </nav>
        </header>
    );
};
