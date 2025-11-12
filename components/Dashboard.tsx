
import React from 'react';
import { MonitoringWidget } from './MonitoringWidget';
import { AnalyticsWidget } from './AnalyticsWidget';
import { ControlWidget } from './ControlWidget';
import { useHydroponicsData } from '../hooks/useHydroponicsData';

export const Dashboard: React.FC = () => {
    const { data, history } = useHydroponicsData();
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-3">
                <MonitoringWidget data={data} />
            </div>
            <div className="lg:col-span-2">
                <AnalyticsWidget history={history} />
            </div>
            <div className="lg:col-span-1">
                <ControlWidget />
            </div>
        </div>
    );
};
