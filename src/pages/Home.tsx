import { Navbar2 } from '../components/Navbar2';
import { WasteHeatmap } from '../components/maps/WasteHeatmap';
import { ArrowRight, BarChart3, Map, Camera, Upload, ChevronRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

// Add CSS for animation
const styles = `
@keyframes scrollUp {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}
.animate-scroll {
  animation: scrollUp 15s linear infinite;
}
.animate-scroll:hover {
  animation-play-state: paused;
}
`;

export function Home() {
    return (
        <div className="min-h-screen bg-gray-50">
            <style>{styles}</style>
            <Navbar2 />

            {/* Hero Section */}
            <div className="relative bg-[#1a2e35] text-white overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-blue-900/90 z-10"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center z-0 opacity-40 transform scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80')" }}
                ></div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 py-24 md:py-32">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium text-green-300 mb-6 border border-white/10">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            Live Waste Intelligence Platform
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                            EcoDelhi Waste Intelligence Platform
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                            Track waste generation, empower communities, and build a cleaner Delhi.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/report-issue" className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-green-900/20 flex items-center justify-center gap-2">
                                Report Issue <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/dashboard" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold backdrop-blur-sm transition-all border border-white/10 flex items-center justify-center gap-2">
                                View Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats Overlay */}
            <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-30">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <StatCard label="Total Waste Tracked" value="12,450 kg" icon={BarChart3} color="text-blue-500" />
                    <StatCard label="Active Contributors" value="1,205" icon={Activity} color="text-green-500" />
                    <StatCard label="Issues Reported" value="342" icon={Camera} color="text-orange-500" />
                    <StatCard label="Datasets Uploaded" value="89" icon={Upload} color="text-purple-500" />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Quick Actions */}
                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <ActionCard
                                    to="/dataset"
                                    title="Upload Dataset"
                                    desc="Submit waste collection data"
                                    icon={Upload}
                                    color="bg-blue-50 text-blue-600 group-hover:bg-blue-500 group-hover:text-white"
                                />
                                <ActionCard
                                    to="/report-issue"
                                    title="Report Issue"
                                    desc="Snap & report waste dumps"
                                    icon={Camera}
                                    color="bg-red-50 text-red-600 group-hover:bg-red-500 group-hover:text-white"
                                />
                                <ActionCard
                                    to="/waste-guide"
                                    title="Open Waste Guide"
                                    desc="AI Identification tool"
                                    icon={Map}
                                    color="bg-green-50 text-green-600 group-hover:bg-green-500 group-hover:text-white"
                                />
                            </div>
                        </section>

                        {/* Recent Activity Preview */}
                        <section>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Community Pulse</h2>
                                <Link to="/community" className="text-green-600 font-medium hover:underline flex items-center gap-1">
                                    View All <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 overflow-hidden h-[300px] relative">
                                <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>
                                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none"></div>

                                <div className="animate-scroll">
                                    <div className="space-y-6 pb-6">
                                        <ActivityItem user="Amit Kumar" action="reported" target="Overflowing Bin in Rohini" time="2m ago" />
                                        <ActivityItem user="Priya Sharma" action="uploaded" target="South Delhi Audit CSV" time="45m ago" />
                                        <ActivityItem user="EcoTeam" action="reached" target="Community milestone" time="2h ago" />
                                        <ActivityItem user="Rahul" action="scanned" target="Plastic Bottle" time="3h ago" />
                                        <ActivityItem user="Anjali" action="joined" target="Clean Delhi Drive" time="5h ago" />
                                    </div>
                                    {/* Duplicate for seamless loop */}
                                    <div className="space-y-6 pt-6">
                                        <ActivityItem user="Amit Kumar" action="reported" target="Overflowing Bin in Rohini" time="2m ago" />
                                        <ActivityItem user="Priya Sharma" action="uploaded" target="South Delhi Audit CSV" time="45m ago" />
                                        <ActivityItem user="EcoTeam" action="reached" target="Community milestone" time="2h ago" />
                                        <ActivityItem user="Rahul" action="scanned" target="Plastic Bottle" time="3h ago" />
                                        <ActivityItem user="Anjali" action="joined" target="Clean Delhi Drive" time="5h ago" />
                                    </div>
                                </div>
                            </div>
                        </section>

                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">

                        {/* Map Preview */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-1 overflow-hidden">
                            <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                                <span className="font-bold text-gray-700 flex items-center gap-2">
                                    <Map className="w-4 h-4" /> Waste Generation Hotspots
                                </span>
                                <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">Live</span>
                            </div>
                            <div className="h-[400px] relative z-0">
                                <WasteHeatmap />
                            </div>
                        </div>

                        {/* Featured Resource */}
                        <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded mb-2 inline-block">Featured Guide</span>
                                <h3 className="text-xl font-bold mb-2">Delhi Waste Segregation Guide</h3>
                                <p className="text-emerald-50 text-sm mb-4">Complete compliance guide for households and societies.</p>
                                <a
                                    href="https://swachhbharatmission.gov.in"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-center py-3 bg-white text-emerald-600 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors"
                                >
                                    Read More
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon: Icon, color }: any) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all duration-200 hover:scale-[1.03]">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color.replace('text', 'bg').replace('500', '100')}`}>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <div>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
            </div>
        </div>
    );
}

function ActionCard({ to, title, desc, icon: Icon, color }: any) {
    return (
        <Link to={to} className={`block p-6 rounded-2xl border border-gray-100 transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg group ${color.split(' ')[0]} bg-opacity-50 hover:bg-opacity-100`}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-white shadow-sm group-hover:shadow-md`}>
                <Icon className={`w-6 h-6 ${color.split(' ')[1]}`} />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
            <p className="text-sm text-gray-500">{desc}</p>
        </Link>
    );
}

function ActivityItem({ user, action, target, time }: any) {
    return (
        <div className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-600 shrink-0">
                {user[0]}
            </div>
            <div>
                <p className="text-gray-800 text-sm leading-snug">
                    <span className="font-bold">{user}</span> {action} <span className="font-medium text-green-600">{target}</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">{time}</p>
            </div>
        </div>
    );
}