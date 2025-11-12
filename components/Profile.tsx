
import React from 'react';
import { Widget } from './Widget';
import { UserCircleIcon } from './icons/UserCircleIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';
import { TrophyIcon } from './icons/TrophyIcon';
import { HeartIcon } from './icons/HeartIcon';

const InfoCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; }> = ({ title, icon, children }) => (
    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
        <div className="flex items-center gap-2 text-cyan-400 mb-2">
            {icon}
            <h4 className="font-semibold text-slate-300">{title}</h4>
        </div>
        <div className="text-slate-400 text-sm space-y-1">
            {children}
        </div>
    </div>
);

const InputField: React.FC<{ label: string; id: string; defaultValue: string; unit: string; }> = ({ label, id, defaultValue, unit }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-400 mb-1">{label}</label>
        <div className="flex items-center">
            <input
                type="text"
                id={id}
                defaultValue={defaultValue}
                className="w-full bg-slate-800 border border-slate-700 rounded-l-md p-2 text-slate-200 focus:ring-cyan-500 focus:border-cyan-500"
            />
            <span className="bg-slate-700 border border-l-0 border-slate-700 text-slate-400 px-3 py-2 rounded-r-md">{unit}</span>
        </div>
    </div>
);

export const Profile: React.FC = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Widget title="Developer Profile" icon={<UserCircleIcon className="w-6 h-6" />}>
                <div className="space-y-4">
                    <div className="text-center py-4">
                        <img src="https://picsum.photos/seed/kuanysh/128/128" alt="Developer" className="w-32 h-32 rounded-full mx-auto border-4 border-cyan-400/50" />
                        <h3 className="text-2xl font-bold mt-4 text-slate-100">Куваныш (Қуаныш) Азамат</h3>
                        <p className="text-slate-400">Born: September 22, 2011</p>
                    </div>
                    <InfoCard title="Education & Awards" icon={<ShieldCheckIcon className="w-5 h-5" />}>
                        <p><span className="font-semibold text-green-400">Current:</span> IQ ADVANCED Holder</p>
                        <p><span className="font-semibold text-cyan-400">Future:</span> GRANT IQHSB Grantee</p>
                    </InfoCard>
                    <InfoCard title="Sports Achievements" icon={<TrophyIcon className="w-5 h-5" />}>
                        <p className="font-semibold">Freestyle Wrestling (since Aug 24, 2024)</p>
                        <ul className="list-disc list-inside">
                            <li>Multiple city tournament champion & prize-winner.</li>
                            <li>Participant in national tournaments.</li>
                        </ul>
                    </InfoCard>
                     <InfoCard title="Family" icon={<HeartIcon className="w-5 h-5" />}>
                        <p><span className="font-semibold">Father:</span> Рахманов Болат</p>
                        <p><span className="font-semibold">Mother:</span> Кувандикова Гульжахан</p>
                        <p><span className="font-semibold">Brothers:</span> Куаныш Алмас, Куаныш Нурканат</p>
                    </InfoCard>
                </div>
            </Widget>
            <Widget title="System Settings" icon={<SettingsIcon className="w-6 h-6" />}>
                <div className="space-y-6">
                    <p className="text-sm text-slate-400">Set the target parameters for your hydroponics system. The AI will use these values for diagnostics and recommendations.</p>
                    <InputField label="Target pH" id="target-ph" defaultValue="6.0" unit="pH" />
                    <InputField label="Target EC" id="target-ec" defaultValue="1.8" unit="mS/cm" />
                    <InputField label="Maximum Water Temperature" id="max-water-temp" defaultValue="25" unit="°C" />
                     <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                        Save Settings
                    </button>
                </div>
            </Widget>
        </div>
    );
};
