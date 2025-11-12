
export interface HydroponicsData {
    waterTemp: number;
    airTemp: number;
    ph: number;
    ec: number;
    waterLevel: number;
}

export interface DataPoint {
    time: string;
    ph: number;
    waterTemp: number;
    airTemp: number;
}

export interface ChatMessage {
    id: string;
    sender: 'user' | 'ai';
    text: string;
}
