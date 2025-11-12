
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Profile } from './components/Profile';
import { AiChat } from './components/AiChat';
import { SparklesIcon } from './components/icons/SparklesIcon';

export type View = 'dashboard' | 'profile';

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>('dashboard');

    const renderView = () => {
        switch (currentView) {
            case 'dashboard':
                return <Dashboard />;
            case 'profile':
                return <Profile />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 bg-gradient-to-br from-slate-950 to-slate-900 text-slate-100 p-4 sm:p-6 lg:p-8">
            <Header currentView={currentView} setCurrentView={setCurrentView} />
            <main className="mt-6">
                {renderView()}
            </main>
            <AiChat />
        </div>
    );
};

export default App;
