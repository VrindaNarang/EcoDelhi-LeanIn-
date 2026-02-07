import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { LineChart as LineChartIcon } from 'lucide-react';

interface BarGraphProps {
    data: {
        name: string;
        value: number;
    }[];
}

export const BarGraph: React.FC<BarGraphProps> = ({ data }) => {
    const chartData = data.map(item => ({
        month: item.name,
        'Total Waste': item.value
    }));

    return (
        <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
                <LineChartIcon className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-semibold text-gray-800">Waste Trends</h2>
            </div>
            <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="Total Waste"
                            stroke="#4ade80"
                            dot={{ fill: '#4ade80', r: 4 }}
                            strokeWidth={2}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};