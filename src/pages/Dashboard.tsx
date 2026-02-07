import { Map, TrendingUp, Leaf } from 'lucide-react';
import { useEffect, useState } from 'react';

import { WasteHeatmap } from '../components/maps/WasteHeatmap';
import { Navbar2 } from '../components/Navbar2';
import { PieChart2 } from '../components/charts/PieChart';
import { BarGraph } from '../components/charts/BarGraph';
import { api } from '../services/api';

export function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalWaste: 0,
    activeAreas: 0,
    recyclingRate: 45, // Placeholder/Calculated later
    communityScore: 8.4
  });

  const [pieData, setPieData] = useState<any[]>([]);
  const [barData, setBarData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        // Parallel fetching
        const [totalWasteRes, wasteByType, dailyWaste, byLocation] = await Promise.all([
          api.getTotalWaste(),
          api.getWasteByType(),
          api.getDailyWaste(),
          api.getByLocation()
        ]);

        // Update Metrics
        setMetrics(prev => ({
          ...prev,
          totalWaste: totalWasteRes.totalWeight,
          activeAreas: Object.keys(byLocation).length
        }));

        // Format Pie Data (Waste by Type)
        /* 
           Expected format based on DataCenter.tsx: 
           [ { name: 'Plastic', value: 400 }, ... ]
        */
        const formattedPie = Object.entries(wasteByType).map(([name, value]) => ({
          name: name.charAt(0).toUpperCase() + name.slice(1),
          value
        }));
        setPieData(formattedPie);

        // Format Bar Data (Daily Waste / Monthly Trend)
        /*
           Expected format based on DataCenter.tsx:
           [ { name: 'Jan', value: 400 }, ... ]
           We will use date strings as names.
        */
        const formattedBar = Object.entries(dailyWaste).map(([date, value]) => ({
          name: new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
          value
        }));
        setBarData(formattedBar);

      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const displayMetrics = [
    { title: 'Total Waste', value: `${(metrics.totalWaste / 1000).toFixed(2)}`, unit: ' tons', change: '+14%' },
    { title: 'Recycling Rate', value: `${metrics.recyclingRate}`, unit: '%', change: '+5%' },
    { title: 'Active Areas', value: `${metrics.activeAreas}`, unit: ' zones', change: '+2' },
    { title: 'Community Score', value: `${metrics.communityScore}`, unit: '/10', change: '+0.6' }
  ];

  if (loading) {
    return (
      <div>
        <Navbar2 />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <p className="text-xl text-gray-500">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar2 />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-1">
              <Leaf className="w-8 h-8 text-green-600" />
              <h1 className="text-3xl font-bold text-gray-800">Waste Management Dashboard</h1>
            </div>
            <p className="mt-2 text-gray-600 ml-12">Overview of waste management metrics and trends</p>
          </div>

          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pass correct props format. PieChart2 expects 'data' prop. */}
              <PieChart2 data={pieData} />
              <BarGraph data={barData} />
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {displayMetrics.map((metric, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">{metric.title}</h3>
                <div className="mt-2 flex items-baseline">
                  <p className="text-3xl font-semibold text-gray-900">{metric.value}</p>
                  <p className="ml-2 text-sm text-gray-600">{metric.unit}</p>
                </div>
                <div className="mt-2">
                  <span className="text-sm font-medium text-green-600">{metric.change}</span>
                  <span className="text-sm text-gray-500"> from last month</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Grid - Heatmap & Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Heatmap */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Waste Generation Heatmap</h3>
                <Map className="w-5 h-5 text-gray-400" />
              </div>
              <WasteHeatmap />
            </div>

            {/* Performance Metrics */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Performance Metrics</h3>
                <TrendingUp className="w-5 h-5 text-gray-400" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-600">Collection Efficiency</h4>
                  <p className="text-2xl font-semibold text-green-600">92%</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-600">Processing Rate</h4>
                  <p className="text-2xl font-semibold text-blue-600">85%</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-600">Segregation Rate</h4>
                  <p className="text-2xl font-semibold text-purple-600">78%</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-600">Recovery Rate</h4>
                  <p className="text-2xl font-semibold text-yellow-600">65%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}