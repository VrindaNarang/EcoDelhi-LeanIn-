import { useState, useEffect } from 'react';
import { Trophy, Camera, Recycle, Share2, Heart, Bookmark, ArrowRight, Activity, Trash2, RotateCcw } from 'lucide-react';
import { Navbar2 } from '../components/Navbar2';
import { Link } from 'react-router-dom';
import { storage } from '../lib/storage';
import { Chatbot } from '../components/Chatbot';

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Vishy Sir', points: 2500, badge: '🏆 Champion', issues: 45, datasets: 12 },
  { rank: 2, name: 'Amit Kumar', points: 2350, badge: '🌟 Expert', issues: 38, datasets: 10 },
  { rank: 3, name: 'Neha Singh', points: 2200, badge: '🌱 Pioneer', issues: 35, datasets: 9 },
  { rank: 4, name: 'Rajesh Verma', points: 2100, badge: '💪 Warrior', issues: 30, datasets: 8 },
  { rank: 5, name: 'Meera Patel', points: 2000, badge: '🌿 Guardian', issues: 28, datasets: 7 },
];

const MOCK_ACTIVITY = [
  { user: 'Amit Kumar', action: 'uploaded a dataset', target: 'South Delhi Waste Audit', time: '2 mins ago', icon: Activity },
  { user: 'Priya Sharma', action: 'reported an issue', target: 'Overflowing Bin in Rohini', time: '15 mins ago', icon: AlertTriangleIcon },
  { user: 'Rahul Verma', action: 'completed', target: 'Waste Segregation Guide', time: '1 hour ago', icon: CheckCircleIcon },
];

function AlertTriangleIcon(props: any) { return <Activity {...props} />; } // Placeholder
function CheckCircleIcon(props: any) { return <Activity {...props} />; } // Placeholder

// Animated Counter Component
const CountUp = ({ end, duration = 2000, suffix = '' }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime: number;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = time - startTime;
      const percentage = Math.min(progress / duration, 1);
      setCount(Math.floor(end * percentage));
      if (percentage < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration]);
  return <span>{count.toLocaleString()}{suffix}</span>;
};

export function Community() {
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'all'>('all');
  const [showShareModal, setShowShareModal] = useState(false);
  const [leaderboard, setLeaderboard] = useState(MOCK_LEADERBOARD);
  const [activityFeed, setActivityFeed] = useState(MOCK_ACTIVITY);
  const userRole = storage.getUserRole();

  const stats = [
    { label: 'Total Waste Tracked', value: 12500, suffix: ' kg' },
    { label: 'Issues Reported', value: 342, suffix: '' },
    { label: 'Active Contributors', value: 1205, suffix: '' },
    { label: 'Datasets Uploaded', value: 89, suffix: '' },
  ];

  // Dynamic Activity Feed Effect
  useEffect(() => {
    const interval = setInterval(() => {
      const newActions = [
        { user: 'Sita Ram', action: 'uploaded a dataset', target: 'North Delhi Survey', time: 'Just now', icon: Activity },
        { user: 'John Doe', action: 'reported an issue', target: 'Broken Streetlight', time: 'Just now', icon: AlertTriangleIcon },
        { user: 'Green Warrior', action: 'completed', target: 'Recycling Quiz', time: 'Just now', icon: CheckCircleIcon },
        { user: 'Eco Club', action: 'joined', target: 'Yamuna Cleanup Drive', time: 'Just now', icon: Activity },
      ];
      const randomAction = newActions[Math.floor(Math.random() * newActions.length)];

      setActivityFeed(prev => {
        const newFeed = [...prev, randomAction];
        if (newFeed.length > 20) newFeed.shift(); // Keep list continuous but manageable
        return newFeed;
      });
    }, 3000); // Add new activity every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const handleShare = (_platform: string) => {
    // Platform-specific logic if needed, but for "Share Impact" generally:
    const text = "Join EcoDelhi and help track waste, report issues, and build a cleaner city!";
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setShowShareModal(false);
  };

  const handleDeleteUser = (name: string) => {
    if (confirm(`Are you sure you want to remove ${name} from the leaderboard?`)) {
      setLeaderboard(prev => prev.filter(user => user.name !== name));
    }
  };

  const handleResetPoints = () => {
    if (confirm('Are you sure you want to reset all points? This cannot be undone.')) {
      setLeaderboard(prev => prev.map(user => ({ ...user, points: 0 })));
    }
  };

  const topContributor = leaderboard.reduce((prev, current) => (prev.points > current.points) ? prev : current);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar2 />

      {/* Hero Section */}
      <div className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Community Impact Hub</h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto mb-10">
            Join thousands of eco-warriors in Delhi. Track waste, report issues, and climb the leaderboard.
          </p>

          {/* Animated Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 transition-all duration-200 hover:scale-[1.03]">
                <div className="text-3xl font-bold mb-1">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column: Leaderboard & Activity */}
          <div className="lg:col-span-1 space-y-8">

            {/* Contributor of the Week Card */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl shadow-sm border border-yellow-200 p-6 relative overflow-hidden transition-all duration-200 hover:scale-[1.03]">
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <Trophy className="w-24 h-24 text-yellow-600" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  <span className="text-xs font-bold text-yellow-700 uppercase tracking-wider">Contributor of the Week</span>
                </div>
                <div className="flex items-center gap-4 mt-3">
                  <div className="w-16 h-16 bg-yellow-200 rounded-full flex items-center justify-center text-2xl font-bold text-yellow-700 border-2 border-white shadow-sm">
                    {topContributor.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{topContributor.name}</h3>
                    <p className="text-sm text-yellow-800 font-medium">{topContributor.badge}</p>
                    <p className="text-xs text-gray-500 mt-1">Earned {topContributor.points} points this week!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Leaderboard Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:scale-[1.03]">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Trophy className="text-yellow-500 w-5 h-5" />
                  <h2 className="font-bold text-gray-800">Leaderboard</h2>
                </div>
                <div className="flex items-center gap-2">
                  {userRole === 'admin' && (
                    <button onClick={handleResetPoints} title="Reset Points" className="p-1 text-red-500 hover:bg-red-50 rounded">
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}
                  <div className="flex bg-gray-200 rounded-lg p-1 text-xs font-medium">
                    <button
                      onClick={() => setActiveTab('weekly')}
                      className={`px-2 py-1 rounded ${activeTab === 'weekly' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >Weekly</button>
                    <button
                      onClick={() => setActiveTab('all')}
                      className={`px-2 py-1 rounded ${activeTab === 'all' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >All Time</button>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {leaderboard.map((user) => (
                  <div key={user.rank} className="group p-4 hover:bg-gray-50 transition-colors cursor-pointer relative">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${user.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                          user.rank === 2 ? 'bg-gray-100 text-gray-700' :
                            'bg-orange-50 text-orange-700'
                          }`}>
                          {user.rank}
                        </span>
                        <div>
                          <p className="font-semibold text-gray-900 leading-tight">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.badge}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="font-bold text-green-600">{user.points.toLocaleString()}</div>
                        {userRole === 'admin' && (
                          <button
                            onClick={(e) => { e.preventDefault(); handleDeleteUser(user.name); }}
                            className="text-gray-400 hover:text-red-500 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Hover Card */}
                    <div className="absolute left-0 right-0 -bottom-16 bg-gray-800 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10 mx-4 hidden group-hover:block">
                      <div className="flex justify-between">
                        <span>Issues: {user.issues}</span>
                        <span>Datasets: {user.datasets}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all duration-200 hover:scale-[1.03]">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" /> Recent Activity
              </h3>
              <div className="space-y-4 h-[300px] overflow-hidden flex flex-col justify-end relative">
                {/* Gradient Fade Top */}
                <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>

                <div className="space-y-4 transition-all duration-500 ease-in-out">
                  {activityFeed.slice(-6).map((item, i) => ( // Show last 6 items for correct view
                    <div key={i} className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <div className="mt-1">
                        <item.icon className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="text-sm">
                        <p className="text-gray-800">
                          <span className="font-semibold">{item.user}</span> {item.action}
                          <span className="font-medium text-green-700"> {item.target}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content & Actions */}
          <div className="lg:col-span-2 space-y-6">

            {/* Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/report-issue" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 hover:scale-[1.03] hover:-translate-y-1 group">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-red-500 transition-colors">
                  <Camera className="w-6 h-6 text-red-600 group-hover:text-white" />
                </div>
                <h3 className="font-bold text-gray-900">Report Issue</h3>
                <p className="text-sm text-gray-500 mt-2">Spot a dump? Report it and earn 50 points.</p>
              </Link>

              <Link to="/waste-guide" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 hover:scale-[1.03] hover:-translate-y-1 group">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors">
                  <Recycle className="w-6 h-6 text-green-600 group-hover:text-white" />
                </div>
                <h3 className="font-bold text-gray-900">Waste Guide</h3>
                <p className="text-sm text-gray-500 mt-2">Scan items to learn how to recycle them.</p>
              </Link>

              <button onClick={() => handleShare('WhatsApp')} className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.03] hover:-translate-y-1 text-left">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold">Share Impact</h3>
                <p className="text-sm text-blue-100 mt-2">Inspire others by sharing your contribution.</p>
              </button>
            </div>

            {/* Points Rules Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all duration-200 hover:scale-[1.03]">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" /> Community Points Rules
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg text-center">
                  <div className="font-bold text-green-600 text-lg">+20 pts</div>
                  <div className="text-xs text-gray-600 font-medium">Report Issue</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg text-center">
                  <div className="font-bold text-blue-600 text-lg">+15 pts</div>
                  <div className="text-xs text-gray-600 font-medium">Upload Dataset</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg text-center">
                  <div className="font-bold text-purple-600 text-lg">+10 pts</div>
                  <div className="text-xs text-gray-600 font-medium">Complete Guide</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg text-center">
                  <div className="font-bold text-orange-600 text-lg">+5 pts</div>
                  <div className="text-xs text-gray-600 font-medium">Read Resource</div>
                </div>
              </div>
            </div>

            {/* Resources Scroll */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Educational Resources</h2>
              </div>

              {/* Horizontal Scroll Container */}
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
                <div className="min-w-[300px] snap-center">
                  <ResourceCard
                    title="Planet Rescue 101"
                    description="Comprehensive guide to circular economy."
                    likes={234}
                    tags={['Guide', 'Beginner']}
                    link="https://en.wikipedia.org/wiki/Circular_economy"
                  />
                </div>
                <div className="min-w-[300px] snap-center">
                  <ResourceCard
                    title="E-Waste Management"
                    description="How to safely dispose of electronics and batteries."
                    likes={189}
                    tags={['Safety', 'Electronics']}
                    link="https://cpcb.nic.in/e-waste/"
                  />
                </div>
                <div className="min-w-[300px] snap-center">
                  <ResourceCard
                    title="Composting at Home"
                    description="Turn your kitchen scraps into garden gold."
                    likes={456}
                    tags={['Organic', 'DIY']}
                    link="https://en.wikipedia.org/wiki/Compost"
                  />
                </div>
                <div className="min-w-[300px] snap-center">
                  <ResourceCard
                    title="Plastic Recycling"
                    description="Understanding types of plastic and how to recycle them."
                    likes={410}
                    tags={['Recycling', 'Plastic']}
                    link="https://en.wikipedia.org/wiki/Plastic_recycling"
                  />
                </div>
                <div className="min-w-[300px] snap-center">
                  <ResourceCard
                    title="Delhi Composting"
                    description="Official guidelines for local composting."
                    likes={220}
                    tags={['Local', 'Gov']}
                    link="https://mcdonline.nic.in"
                  />
                </div>
                <div className="min-w-[300px] snap-center">
                  <ResourceCard
                    title="Battery Disposal"
                    description="Safety rules for disposing of used batteries."
                    likes={150}
                    tags={['Safety', 'Hazardous']}
                    link="https://cpcb.nic.in"
                  />
                </div>
                <div className="min-w-[300px] snap-center">
                  <ResourceCard
                    title="Reduce Single-use"
                    description="Strategies to eliminate single-use plastics."
                    likes={567}
                    tags={['Lifestyle', 'Impact']}
                    link="https://unep.org"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Share Modal - Kept minimal as generic modal, but main button uses direct WA link */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-center mb-2">Share Your Impact</h3>
            <p className="text-gray-500 text-center mb-6 text-sm">"I contributed to EcoDelhi by tracking waste and reporting issues."</p>

            <div className="space-y-3">
              <button onClick={() => handleShare('WhatsApp')} className="w-full py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors">Share on WhatsApp</button>
              <button onClick={() => setShowShareModal(false)} className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}

      <Chatbot />
    </div>
  );
}

function ResourceCard({ title, description, likes, tags, link }: { title: string, description: string, likes: number, tags: string[], link: string }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(likes);

  const toggleLike = () => {
    setLiked(!liked);
    setCount(c => liked ? c - 1 : c + 1);
  };

  const handleShare = () => {
    const text = `Check this resource on waste management: ${link}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 transition-all duration-200 hover:scale-[1.03] hover:border-green-300 group h-full flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-3">
          <div className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">
            {tags[0]}
          </div>
          <div className="flex gap-1">
            <button title="Share" onClick={handleShare} className="text-gray-400 hover:text-green-600">
              <Share2 className="w-4 h-4" />
            </button>
            <button title="Bookmark" className="text-gray-400 hover:text-gray-600">
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>
        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">{title}</h3>
        <p className="text-sm text-gray-500 mb-4">{description}</p>
      </div>

      <div className="flex items-center justify-between border-t border-gray-100 pt-4">
        <button
          onClick={toggleLike}
          className={`flex items-center gap-1 text-sm font-medium transition-colors ${liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
        >
          <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} /> {count}
        </button>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm text-green-600 font-medium hover:underline"
        >
          Read <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}