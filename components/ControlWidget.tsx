
import React, { useState } from 'react';
import { Widget } from './Widget';
import { SlidersHorizontalIcon } from './icons/SlidersHorizontalIcon';
import { PowerIcon } from './icons/PowerIcon';
import { WindIcon } from './icons/WindIcon';
import { SunIcon } from './icons/SunIcon';
import { RecycleIcon } from './icons/RecycleIcon';
import { FlaskConicalIcon } from './icons/FlaskConicalIcon';

const ControlButton: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void; }> = ({ icon, label, active = false, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center justify-between w-full p-3 rounded-lg transition-all duration-300 ${
            active
                ? 'bg-green-500/20 text-green-300 shadow-md shadow-green-500/10'
                : 'bg-slate-700/50 hover:bg-slate-700 text-slate-300'
        }`}
    >
        <div className="flex items-center gap-3">
            {icon}
            <span className="font-medium">{label}</span>
        </div>
        <div className="flex items-center gap-2">
            <span className={`text-xs font-bold ${active ? 'text-green-400' : 'text-slate-400'}`}>
                {active ? 'ON' : 'OFF'}
            </span>
            <div className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors ${active ? 'bg-green-500' : 'bg-slate-600'}`}>
                <div className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${active ? 'translate-x-5' : ''}`} />
            </div>
        </div>
    </button>
);

const ActionButton: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; }> = ({ icon, label, onClick }) => (
    <button
        onClick={onClick}
        className="w-full text-center p-3 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-semibold transition-all flex items-center justify-center gap-2"
    >
        {icon}
        {label}
    </button>
);

export const ControlWidget: React.FC = () => {
    const [controls, setControls] = useState({
        compressor: true,
        lighting: true,
    });

    const toggleControl = (key: keyof typeof controls) => {
        setControls(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <Widget title="System Control" icon={<SlidersHorizontalIcon className="w-6 h-6" />}>
            <div className="space-y-4">
                <ControlButton
                    icon={<WindIcon className="w-5 h-5" />}
                    label="Compressor"
                    active={controls.compressor}
                    onClick={() => toggleControl('compressor')}
                />
                <ControlButton
                    icon={<SunIcon className="w-5 h-5" />}
                    label="Lighting"
                    active={controls.lighting}
                    onClick={() => toggleControl('lighting')}
                />
                <div className="pt-2 border-t border-slate-700/50" />
                <ActionButton
                    icon={<RecycleIcon className="w-5 h-5" />}
                    label="Start Drainage"
                    onClick={() => alert('Drainage cycle initiated (simulation).')}
                />
                <div className="grid grid-cols-2 gap-2">
                    <ActionButton
                        icon={<FlaskConicalIcon className="w-5 h-5" />}
                        label="Add Nutrients"
                        onClick={() => alert('Adding Nutrients A/B (5ml) (simulation).')}
                    />
                    <ActionButton
                        icon={<FlaskConicalIcon className="w-5 h-5" />}
                        label="Adjust pH"
                        onClick={() => alert('Adjusting pH Down (2ml) (simulation).')}
                    />
                </div>
            </div>
        </Widget>
    );
};
