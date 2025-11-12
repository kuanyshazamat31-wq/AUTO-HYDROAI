
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DataPoint } from '../types';
import { Widget } from './Widget';
import { BarChartIcon } from './icons/BarChartIcon';

interface AnalyticsWidgetProps {
    history: DataPoint[];
}

export const AnalyticsWidget: React.FC<AnalyticsWidgetProps> = ({ history }) => {
    return (
        <Widget title="Analytics & Statistics" icon={<BarChartIcon className="w-6 h-6" />}>
            <div className="space-y-6">
                <div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-2">pH Fluctuations (Last 24 Hours)</h4>
                    <div className="h-48">
                         <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={history} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis domain={[5, 7.5]} stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false}/>
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.8)', border: '1px solid #475569', borderRadius: '0.5rem' }} />
                                <Line type="monotone" dataKey="ph" stroke="#22d3ee" strokeWidth={2} dot={false} activeDot={{ r: 6 }} name="pH" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div>
                     <h4 className="text-sm font-semibold text-slate-300 mb-2">Temperature Trends (Last 24 Hours)</h4>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={history} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false}/>
                                <YAxis domain={[15, 35]} stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false}/>
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.8)', border: '1px solid #475569', borderRadius: '0.5rem' }} />
                                <Legend wrapperStyle={{fontSize: "14px"}}/>
                                <Line type="monotone" dataKey="waterTemp" stroke="#34d399" strokeWidth={2} dot={false} name="Water" />
                                <Line type="monotone" dataKey="airTemp" stroke="#f87171" strokeWidth={2} dot={false} name="Air" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                 <div className="p-3 text-center bg-slate-900/50 rounded-lg border border-slate-700">
                    <p className="text-sm text-slate-400">Time until next solution change: <span className="font-bold text-green-400">5 days</span></p>
                </div>
            </div>
        </Widget>
    );
};
