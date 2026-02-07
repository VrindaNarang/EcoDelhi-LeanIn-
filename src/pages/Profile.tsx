import React, { useState, useEffect } from 'react';
import { User, Briefcase, Mail, Upload, Save, Calendar, Database } from 'lucide-react';
import { Navbar2 } from '../components/Navbar2';

// Define the shape of our user profile
interface UserProfile {
    name: string;
    email: string;
    organization: string;
    role: string;
    avatarUrl: string;
}

export function Profile() {
    // State for user profile
    const [profile, setProfile] = useState<UserProfile>({
        name: 'User Name',
        email: 'user@ecodelhi.org',
        organization: 'EcoDelhi Volunteers',
        role: 'Community Manager',
        avatarUrl: '' // Empty string implies default placeholder
    });

    // State for edit mode
    const [isEditing, setIsEditing] = useState(false);

    // Stats (mocked or loaded from somewhere)
    const stats = {
        datasetsUploaded: 12,
        totalRecords: 1540,
        lastUpload: '2023-10-25'
    };

    // Load from localStorage on mount
    useEffect(() => {
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
            try {
                setProfile(JSON.parse(savedProfile));
            } catch (e) {
                console.error('Failed to parse profile from localStorage', e);
            }
        }
    }, []);

    // Save to localStorage when profile changes
    const saveProfile = () => {
        localStorage.setItem('userProfile', JSON.stringify(profile));
        setIsEditing(false);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile(prev => ({ ...prev, avatarUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar2 />

            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">

                    {/* Header Background */}
                    <div className="h-32 bg-gradient-to-r from-green-500 to-emerald-600"></div>

                    <div className="px-8 pb-8">
                        <div className="relative flex justify-between items-end -mt-12 mb-6">

                            {/* Avatar */}
                            <div className="relative group">
                                <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-200 overflow-hidden flex items-center justify-center">
                                    {profile.avatarUrl ? (
                                        <img src={profile.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-12 h-12 text-gray-400" />
                                    )}
                                </div>
                                {isEditing && (
                                    <label className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Upload className="w-6 h-6 text-white" />
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                    </label>
                                )}
                            </div>

                            {/* Edit Button */}
                            <button
                                onClick={() => isEditing ? saveProfile() : setIsEditing(true)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${isEditing
                                    ? 'bg-green-600 text-white hover:bg-green-700'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {isEditing ? <><Save className="w-4 h-4" /> Save Changes</> : 'Edit Profile'}
                            </button>

                            {!isEditing && (
                                <button
                                    onClick={() => {
                                        const win = window.open('', '', 'width=800,height=600');
                                        if (win) {
                                            win.document.write(`
                                                <html>
                                                <head>
                                                    <title>Certificate of Contribution</title>
                                                    <style>
                                                        body { font-family: 'Helvetica', sans-serif; text-align: center; padding: 50px; background: #f9f9f9; }
                                                        .certificate { border: 10px solid #16a34a; padding: 50px; background: white; max-width: 800px; margin: 0 auto; position: relative; }
                                                        .header { font-size: 30px; font-weight: bold; color: #166534; margin-bottom: 10px; }
                                                        .sub-header { font-size: 20px; color: #555; margin-bottom: 40px; }
                                                        .content { font-size: 18px; line-height: 1.6; color: #333; }
                                                        .name { font-size: 32px; font-weight: bold; color: #15803d; margin: 20px 0; text-decoration: underline; }
                                                        .stats { margin-top: 30px; padding: 20px; background: #f0fdf4; border-radius: 10px; display: inline-block; }
                                                        .footer { margin-top: 50px; font-size: 14px; color: #777; }
                                                        .logo { font-size: 40px; margin-bottom: 20px; }
                                                        @media print { body { background: none; } .certificate { border: 5px solid #16a34a; } }
                                                    </style>
                                                </head>
                                                <body>
                                                    <div class="certificate">
                                                        <div class="logo">🌿</div>
                                                        <div class="header">ECODELHI</div>
                                                        <div class="sub-header">CERTIFICATE OF CONTRIBUTION</div>
                                                        
                                                        <div class="content">
                                                            This is to certify that
                                                            <div class="name">${profile.name}</div>
                                                            has been an active contributor to the EcoDelhi Waste Intelligence Platform.
                                                            <br/><br/>
                                                            Their dedication to waste tracking and community reporting helps build a cleaner, greener Delhi.
                                                        </div>

                                                        <div class="stats">
                                                            <strong>Organization:</strong> ${profile.organization}<br/>
                                                            <strong>Role:</strong> ${profile.role}<br/>
                                                            <strong>Date:</strong> ${new Date().toLocaleDateString()}
                                                        </div>

                                                        <div class="footer">
                                                            Authorized by EcoDelhi Team<br/>
                                                            www.ecodelhi.org
                                                        </div>
                                                    </div>
                                                    <script>window.print();</script>
                                                </body>
                                                </html>
                                            `);
                                            win.document.close();
                                        }
                                    }}
                                    className="ml-2 flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                >
                                    <Briefcase className="w-4 h-4" /> Certificate
                                </button>
                            )}
                        </div>

                        {/* Profile Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                            {/* Left Column: Details */}
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Full Name</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={profile.name}
                                            onChange={e => setProfile({ ...profile, name: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                                        />
                                    ) : (
                                        <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <Mail className="w-4 h-4 text-gray-400" />
                                        <span>{profile.email}</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Organization</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={profile.organization}
                                            onChange={e => setProfile({ ...profile, organization: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                                        />
                                    ) : (
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Briefcase className="w-4 h-4 text-gray-400" />
                                            <span>{profile.organization}</span>
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Role</label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={profile.role}
                                            onChange={e => setProfile({ ...profile, role: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
                                        />
                                    ) : (
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <User className="w-4 h-4 text-gray-400" />
                                            <span>{profile.role}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right Column: Stats */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Stats</h3>
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-blue-100 rounded-lg">
                                                <Database className="w-5 h-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Datasets Uploaded</p>
                                                <p className="font-semibold text-gray-900">{stats.datasetsUploaded}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-green-100 rounded-lg">
                                                <Save className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Total Waste Records</p>
                                                <p className="font-semibold text-gray-900">{stats.totalRecords}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-purple-100 rounded-lg">
                                                <Calendar className="w-5 h-5 text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Last Upload</p>
                                                <p className="font-semibold text-gray-900">{stats.lastUpload}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}