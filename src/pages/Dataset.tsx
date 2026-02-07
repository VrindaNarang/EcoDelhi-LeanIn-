import React, { useEffect, useState } from 'react';
import { Upload, Search, Filter, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { Navbar2 } from '../components/Navbar2';
import { api, WasteRecord } from '../services/api';

export function Dataset() {
    const [data, setData] = useState<WasteRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState<{ key: keyof WasteRecord; direction: 'asc' | 'desc' } | null>(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const ITEMS_PER_PAGE = 10;

    const fetchData = async () => {
        try {
            setLoading(true);
            const records = await api.getWasteData();
            setData(records);
        } catch (error) {
            console.error('Failed to fetch data', error);
            setMessage({ type: 'error', text: 'Failed to load data' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        try {
            setUploading(true);
            const result = await api.uploadData(file);
            setMessage({ type: 'success', text: `Uploaded: ${result.uploadedRows}, Cleaned: ${result.cleanedRows}` });
            fetchData(); // Refresh table
        } catch (error) {
            console.error('Upload failed', error);
            setMessage({ type: 'error', text: 'Upload failed' });
        } finally {
            setUploading(false);
        }
    };

    // Sorting
    const requestSort = (key: keyof WasteRecord) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Filtering & Search
    const filteredData = data.filter((item) => {
        const matchesSearch =
            item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.waste_type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterType === 'all' || item.waste_type === filterType;
        return matchesSearch && matchesFilter;
    });

    // Apply Sort
    const sortedData = React.useMemo(() => {
        if (!sortConfig) return filteredData;
        return [...filteredData].sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];

            if (typeof aValue === 'string' && typeof bValue === 'string') {
                return sortConfig.direction === 'asc'
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            }

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [filteredData, sortConfig]);

    // Pagination
    const totalPages = Math.ceil(sortedData.length / ITEMS_PER_PAGE);
    const currentData = sortedData.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar2 />

            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Waste Dataset</h1>
                        <p className="text-gray-600 mt-2">Manage and view collected waste management data</p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Upload Button */}
                        <label className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer transition-colors">
                            <Upload className="w-5 h-5" />
                            <span>{uploading ? 'Uploading...' : 'Upload CSV'}</span>
                            <input
                                type="file"
                                accept=".csv"
                                className="hidden"
                                onChange={handleFileUpload}
                                disabled={uploading}
                            />
                        </label>
                    </div>
                </div>

                {message && (
                    <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message.text}
                    </div>
                )}

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    {/* Controls */}
                    <div className="p-6 border-b border-gray-200 flex flex-col md:flex-row gap-4 justify-between">
                        <div className="flex items-center gap-4 flex-1">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search location or type..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <Filter className="text-gray-400 w-5 h-5" />
                                <select
                                    className="border border-gray-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                                    value={filterType}
                                    onChange={(e) => setFilterType(e.target.value)}
                                >
                                    <option value="all">All Types</option>
                                    <option value="plastic">Plastic</option>
                                    <option value="organic">Organic</option>
                                    <option value="metal">Metal</option>
                                    <option value="paper">Paper</option>
                                    <option value="ewaste">E-Waste</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th
                                        className="px-6 py-4 font-semibold text-gray-900 cursor-pointer hover:bg-gray-100"
                                        onClick={() => requestSort('date')}
                                    >
                                        <div className="flex items-center gap-2">Date <ArrowUpDown className="w-4 h-4 text-gray-400" /></div>
                                    </th>
                                    <th
                                        className="px-6 py-4 font-semibold text-gray-900 cursor-pointer hover:bg-gray-100"
                                        onClick={() => requestSort('location')}
                                    >
                                        <div className="flex items-center gap-2">Location <ArrowUpDown className="w-4 h-4 text-gray-400" /></div>
                                    </th>
                                    <th className="px-6 py-4 font-semibold text-gray-900">Waste Type</th>
                                    <th
                                        className="px-6 py-4 font-semibold text-gray-900 cursor-pointer hover:bg-gray-100"
                                        onClick={() => requestSort('weight_kg')}
                                    >
                                        <div className="flex items-center gap-2">Weight (kg) <ArrowUpDown className="w-4 h-4 text-gray-400" /></div>
                                    </th>
                                    <th className="px-6 py-4 font-semibold text-gray-900">Segregated</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {loading ? (
                                    <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Loading data...</td></tr>
                                ) : currentData.length === 0 ? (
                                    <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No records found.</td></tr>
                                ) : (
                                    currentData.map((record) => (
                                        <tr key={record.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-gray-600">{new Date(record.date).toLocaleDateString()}</td>
                                            <td className="px-6 py-4 text-gray-900 font-medium">{record.location}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                            ${record.waste_type === 'plastic' ? 'bg-blue-100 text-blue-800' :
                                                        record.waste_type === 'organic' ? 'bg-green-100 text-green-800' :
                                                            record.waste_type === 'metal' ? 'bg-gray-100 text-gray-800' :
                                                                record.waste_type === 'ewaste' ? 'bg-purple-100 text-purple-800' :
                                                                    'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {record.waste_type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{record.weight_kg}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                            ${record.segregated ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {record.segregated ? 'Yes' : 'No'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Showing <span className="font-medium">{Math.min(currentData.length, (currentPage - 1) * ITEMS_PER_PAGE + 1)}</span> to <span className="font-medium">{Math.min(filteredData.length, currentPage * ITEMS_PER_PAGE)}</span> of <span className="font-medium">{filteredData.length}</span> results
                        </div>
                        <div className="flex gap-2">
                            <button
                                className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                            >
                                <ChevronLeft className="w-5 h-5 text-gray-600" />
                            </button>
                            <button
                                className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages || totalPages === 0}
                            >
                                <ChevronRight className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
