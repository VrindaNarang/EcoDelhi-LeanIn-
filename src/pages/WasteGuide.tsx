import { useState } from 'react';
import { Navbar2 } from '../components/Navbar2';
import { Camera, RefreshCw, CheckCircle, Info, Upload } from 'lucide-react';
import { storage } from '../lib/storage';

export function WasteGuide() {
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [analysis, setAnalysis] = useState<{ type: string; bin: string; color: string; advice: string } | null>(null);

    const analyzeImage = (filename: string) => {
        const name = filename.toLowerCase();
        let result;

        if (name.includes('plastic')) {
            result = { type: 'Plastic Item', bin: 'Blue Bin', color: 'bg-blue-100 text-blue-800', advice: 'Wash and crush before recycling.' };
        } else if (name.includes('paper') || name.includes('cardboard')) {
            result = { type: 'Paper/Cardboard', bin: 'Blue Bin', color: 'bg-blue-100 text-blue-800', advice: 'Keep dry and flat.' };
        } else if (name.includes('metal') || name.includes('can')) {
            result = { type: 'Metal', bin: 'Blue Bin', color: 'bg-blue-100 text-blue-800', advice: 'Rinse thoroughly.' };
        } else if (name.includes('organic') || name.includes('food') || name.includes('fruit') || name.includes('veg')) {
            result = { type: 'Organic Waste', bin: 'Green Bin', color: 'bg-green-100 text-green-800', advice: 'Great for composting!' };
        } else {
            result = { type: 'Unknown Waste', bin: 'General Waste (Black)', color: 'bg-gray-100 text-gray-800', advice: 'If unsure, check local guidelines or throw in black bin.' };
        }

        setAnalysis(result);
        storage.addPoints(10, `scanned waste item: ${result.type}`);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setCapturedImage(reader.result as string);
                analyzeImage(file.name);
            };
            reader.readAsDataURL(file);
        }
    };

    const reset = () => {
        setCapturedImage(null);
        setAnalysis(null);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar2 />
            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Waste Guide</h1>
                    <p className="text-gray-600">Scan items to know exactly how to dispose of them.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Camera Section */}
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg relative aspect-[3/4] md:aspect-auto md:h-[500px] flex items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50">
                        {!capturedImage ? (
                            <div className="text-center p-6">
                                <Upload className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Waste Photo</h3>
                                <p className="text-sm text-gray-500 mb-6">Select an image from your gallery</p>

                                <label className="cursor-pointer bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors inline-flex items-center gap-2">
                                    <Camera className="w-5 h-5" /> Select Image
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageUpload}
                                    />
                                </label>
                            </div>
                        ) : (
                            <div className="relative w-full h-full">
                                <img src={capturedImage} alt="Captured" className="w-full h-full object-contain bg-black" />
                                <div className="absolute bottom-6 left-0 right-0 flex justify-center">
                                    <button
                                        onClick={reset}
                                        className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-lg font-semibold text-gray-800 hover:bg-gray-100"
                                    >
                                        <RefreshCw className="w-5 h-5" /> Upload Another
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Analysis Result */}
                    <div className="flex flex-col justify-center space-y-6">
                        {analysis ? (
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center gap-3 mb-4">
                                    <CheckCircle className="w-8 h-8 text-green-500" />
                                    <h2 className="text-2xl font-bold text-gray-900">Analysis Complete</h2>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm text-gray-500 font-medium">Detected Item</label>
                                        <p className="text-xl font-semibold text-gray-900">{analysis.type}</p>
                                    </div>

                                    <div>
                                        <label className="text-sm text-gray-500 font-medium">Recommended Bin</label>
                                        <div className={`mt-1 inline-flex items-center px-4 py-2 rounded-lg font-bold ${analysis.color}`}>
                                            {analysis.bin}
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <div className="flex gap-2">
                                            <Info className="w-5 h-5 text-gray-500 flex-shrink-0" />
                                            <p className="text-sm text-gray-600">{analysis.advice}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 text-center text-gray-500">
                                <Camera className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Scan</h3>
                                <p>Point your camera at any waste item to get instant disposal advice.</p>
                            </div>
                        )}

                        {/* Educational Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                                <p className="font-bold text-green-800 mb-1">Green Bin</p>
                                <p className="text-xs text-green-700">Food waste, leaves, organic matter</p>
                            </div>
                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                <p className="font-bold text-blue-800 mb-1">Blue Bin</p>
                                <p className="text-xs text-blue-700">Plastic, paper, clean glass, metal</p>
                            </div>
                            <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                                <p className="font-bold text-red-800 mb-1">Red Bin</p>
                                <p className="text-xs text-red-700">Batteries, e-waste, medical waste</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                                <p className="font-bold text-gray-800 mb-1">Black Bin</p>
                                <p className="text-xs text-gray-700">Non-recyclable trash</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
