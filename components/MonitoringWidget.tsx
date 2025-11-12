import React from 'react';
import { HydroponicsData } from '../types';
import { ThermometerIcon } from './icons/ThermometerIcon';
import { DropletIcon } from './icons/DropletIcon';
import { ZapIcon } from './icons/ZapIcon';
import { BeakerIcon } from './icons/BeakerIcon';
import { TARGET_RANGES } from '../constants';
import { ActivityIcon } from './icons/ActivityIcon';
// FIX: Import the Widget component to resolve reference errors.
import { Widget } from './Widget';

interface MonitoringWidgetProps {
    data: HydroponicsData;
}

const ParameterDisplay: React.FC<{ icon: React.ReactNode; label: string; value: string | number; unit: string; statusColor?: string }> = ({ icon, label, value, unit, statusColor = 'text-green-400' }) => (
    <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-slate-900/50 border border-slate-700/60 transition-all">
        <div className="flex items-center gap-2 text-slate-400 text-sm">
            {icon}
            <span>{label}</span>
        </div>
        <div className="flex items-baseline mt-1">
            <span className={`text-3xl font-bold tracking-tighter ${statusColor}`} style={{ textShadow: `0 0 8px ${statusColor.replace('text-', 'var(--tw-color-')})` }}>{value}</span>
            <span className="text-lg text-slate-400 ml-1">{unit}</span>
        </div>
    </div>
);

export const MonitoringWidget: React.FC<MonitoringWidgetProps> = ({ data }) => {
    const getPhStatusColor = (ph: number) => {
        if (ph < TARGET_RANGES.ph.min || ph > TARGET_RANGES.ph.max) return 'text-yellow-400';
        return 'text-green-400';
    };

    const getWaterTempStatusColor = (temp: number) => {
        if (temp > TARGET_RANGES.waterTemp.max) return 'text-red-400';
        if (temp < TARGET_RANGES.waterTemp.min) return 'text-blue-400';
        return 'text-green-400';
    };

    return (
        <Widget title="Live Monitoring" icon={<ActivityIcon className="w-6 h-6" />}>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <ParameterDisplay
                    icon={<ThermometerIcon className="w-4 h-4" />}
                    label="Water Temp."
                    value={data.waterTemp}
                    unit="°C"
                    statusColor={getWaterTempStatusColor(data.waterTemp)}
                />
                <ParameterDisplay
                    icon={<ThermometerIcon className="w-4 h-4" />}
                    label="Air Temp."
                    value={data.airTemp}
                    unit="°C"
                />
                <ParameterDisplay
                    icon={<BeakerIcon className="w-4 h-4" />}
                    label="pH Level"
                    value={data.ph.toFixed(1)}
                    unit=""
                    statusColor={getPhStatusColor(data.ph)}
                />
                <ParameterDisplay
                    icon={<ZapIcon className="w-4 h-4" />}
                    label="EC / TDS"
                    value={data.ec}
                    unit="mS/cm"
                />
                 <ParameterDisplay
                    icon={<DropletIcon className="w-4 h-4" />}
                    label="Water Level"
                    value={data.waterLevel}
                    unit="%"
                    statusColor={data.waterLevel < 20 ? 'text-yellow-400' : 'text-cyan-400'}
                />
            </div>
        </Widget>
    );
};
