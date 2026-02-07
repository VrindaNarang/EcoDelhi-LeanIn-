const API_URL = 'http://localhost:5000';

export interface WasteRecord {
    id: string;
    date: string;
    location: string;
    waste_type: string;
    weight_kg: number;
    segregated: boolean;
}

export interface AnalyticsData {
    [key: string]: number;
}

export const api = {
    // Upload CSV
    uploadData: async (file: File) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch(`${API_URL}/upload-waste-data`, {
            method: 'POST',
            body: formData,
        });
        return response.json();
    },

    // Get Table Data
    getWasteData: async (): Promise<WasteRecord[]> => {
        const response = await fetch(`${API_URL}/waste-data`);
        return response.json();
    },

    // Analytics
    getWasteByType: async (): Promise<AnalyticsData> => {
        const response = await fetch(`${API_URL}/analytics/waste-by-type`);
        return response.json();
    },

    getDailyWaste: async (): Promise<AnalyticsData> => {
        const response = await fetch(`${API_URL}/analytics/daily-waste`);
        return response.json();
    },

    getByLocation: async (): Promise<AnalyticsData> => {
        const response = await fetch(`${API_URL}/analytics/by-location`);
        return response.json();
    },

    getTotalWaste: async (): Promise<{ totalWeight: number; totalRecords: number }> => {
        const response = await fetch(`${API_URL}/analytics/total-waste`);
        return response.json();
    }
};
