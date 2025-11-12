
import { useState, useEffect } from 'react';
import { HydroponicsData, DataPoint } from '../types';

const MAX_HISTORY = 24;

const generateInitialData = (): HydroponicsData => ({
    waterTemp: 22.5,
    airTemp: 24.1,
    ph: 6.0,
    ec: 1.8,
    waterLevel: 85,
});

export const useHydroponicsData = () => {
    const [data, setData] = useState<HydroponicsData>(generateInitialData());
    const [history, setHistory] = useState<DataPoint[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setData(prevData => {
                const newPh = Math.max(5.0, Math.min(7.5, prevData.ph + (Math.random() - 0.5) * 0.1));
                const newWaterTemp = Math.max(15, Math.min(30, prevData.waterTemp + (Math.random() - 0.5) * 0.2));
                const newAirTemp = Math.max(18, Math.min(32, prevData.airTemp + (Math.random() - 0.5) * 0.3));
                const newEc = Math.max(0.5, Math.min(2.5, prevData.ec + (Math.random() - 0.5) * 0.05));
                const newWaterLevel = Math.max(0, Math.min(100, prevData.waterLevel - Math.random() * 0.1));

                return {
                    ph: parseFloat(newPh.toFixed(2)),
                    waterTemp: parseFloat(newWaterTemp.toFixed(1)),
                    airTemp: parseFloat(newAirTemp.toFixed(1)),
                    ec: parseFloat(newEc.toFixed(2)),
                    waterLevel: parseFloat(newWaterLevel.toFixed(0)),
                };
            });

            setHistory(prevHistory => {
                const now = new Date();
                const newPoint: DataPoint = {
                    time: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
                    ph: data.ph,
                    waterTemp: data.waterTemp,
                    airTemp: data.airTemp,
                };
                const newHistory = [...prevHistory, newPoint];
                return newHistory.length > MAX_HISTORY ? newHistory.slice(1) : newHistory;
            });

        }, 2000);

        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data]); // data is needed here to get the latest values for history

    return { data, history };
};
