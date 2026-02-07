import React, { useState } from 'react';
import { Camera, MapPin, AlertTriangle, Send, X } from 'lucide-react';
import { Navbar2 } from '../components/Navbar2';
import { storage } from '../lib/storage';
import { useNavigate } from 'react-router-dom';

export function ReportIssue() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        location: '',
        type: 'Overflowing Bin',
        description: '',
        image: null as string | null
    });
    const [submitting, setSubmitting] = useState(false);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        // Simulate network delay
        setTimeout(() => {
            storage.addReport({
                location: formData.location,
                type: formData.type,
                description: formData.description,
                imageUrl: formData.image || undefined
            });
            setSubmitting(false);
            navigate('/community');
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar2 />

            <div className="max-w-2xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Report an Issue</h1>
                <p className="text-gray-600 mb-8">
                    Help us keep Delhi clean by reporting waste management issues in your area.
                    You'll earn 50 points for every verified report!
                </p>

                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Evidence Photo</label>
                        <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:bg-gray-50 transition-colors cursor-pointer relative">
                            {formData.image ? (
                                <div className="relative w-full">
                                    <img src={formData.image} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, image: null })}
                                        className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-gray-100"
                                    >
                                        <X className="w-5 h-5 text-gray-600" />
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-1 text-center">
                                    <Camera className="mx-auto h-12 w-12 text-gray-400" />
                                    <div className="flex text-sm text-gray-600">
                                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-green-600 hover:text-green-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-green-500">
                                            <span>Upload a file</span>
                                            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} required />
                                        </label>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                        <div className="relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <MapPin className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                required
                                className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border"
                                placeholder="Enter street address or landmark"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Issue Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Issue Type</label>
                        <div className="relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <AlertTriangle className="h-5 w-5 text-gray-400" />
                            </div>
                            <select
                                className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border bg-white"
                                value={formData.type}
                                onChange={e => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option>Overflowing Bin</option>
                                <option>Illegal Dumping</option>
                                <option>Missed Collection</option>
                                <option>Damaged Bin</option>
                                <option>Hazardous Waste</option>
                            </select>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <textarea
                            rows={4}
                            className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-lg p-2.5 border"
                            placeholder="Describe the issue details..."
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {submitting ? 'Submitting...' : (
                            <span className="flex items-center gap-2">
                                Submit Report <Send className="w-4 h-4" />
                            </span>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
