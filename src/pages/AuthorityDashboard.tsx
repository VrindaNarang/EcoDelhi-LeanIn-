import { useState, useEffect } from 'react';
import { Navbar2 } from '../components/Navbar2';
import { storage, IssueReport, UserRole } from '../lib/storage';
import { Shield, Clock, CheckCircle, Trash2, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AuthorityDashboard() {
    const [role, setRole] = useState<UserRole>(storage.getUserRole());
    const [reports, setReports] = useState<IssueReport[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'resolved'>('all');

    useEffect(() => {
        const userRole = storage.getUserRole();
        setRole(userRole);
        if (userRole === 'govt_manager' || userRole === 'admin') {
            refreshReports();
        }
    }, []);

    const refreshReports = () => {
        setReports(storage.getReports());
    };

    const handleStatusUpdate = (id: string, newStatus: IssueReport['status']) => {
        storage.updateReportStatus(id, newStatus);
        refreshReports();
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this report?')) {
            storage.deleteReport(id);
            refreshReports();
        }
    };

    const filteredReports = reports.filter(r => filter === 'all' || r.status === filter);

    if (role === 'user') {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <Shield className="w-16 h-16 text-red-500 mb-4" />
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Restricted</h1>
                <p className="text-gray-500 mb-6">You do not have permission to view the Authority Dashboard.</p>
                <Link to="/" className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Return Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar2 />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Authority Dashboard</h1>
                        <p className="text-gray-500">Manage reported issues and track resolution status.</p>
                    </div>
                    <div className="flex gap-2 bg-white p-1 rounded-lg border border-gray-200">
                        {['all', 'pending', 'in_progress', 'resolved'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f as any)}
                                className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${filter === f
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {f.replace('_', ' ')}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid gap-6">
                    {filteredReports.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                            <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <h3 className="text-lg font-medium text-gray-900">No reports found</h3>
                            <p className="text-gray-500">Try adjusting your filters or wait for new reports.</p>
                        </div>
                    ) : (
                        filteredReports.map((report) => (
                            <div key={report.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col md:flex-row gap-6">
                                {report.imageUrl && (
                                    <img
                                        src={report.imageUrl}
                                        alt="Issue"
                                        className="w-full md:w-48 h-48 object-cover rounded-lg bg-gray-100"
                                    />
                                )}
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-2 ${report.status === 'resolved' ? 'bg-green-100 text-green-700' :
                                                report.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {report.status.replace('_', ' ')}
                                            </span>
                                            <h3 className="text-xl font-bold text-gray-900">{report.type}</h3>
                                        </div>
                                        <span className="text-sm text-gray-400">{new Date(report.date).toLocaleDateString()}</span>
                                    </div>

                                    <p className="text-gray-600 mb-2 flex items-center gap-2">
                                        <span className="font-medium text-gray-900">Location:</span> {report.location}
                                    </p>
                                    <p className="text-gray-600 mb-6">{report.description}</p>

                                    <div className="flex flex-wrap gap-3">
                                        {report.status !== 'pending' && (
                                            <button
                                                onClick={() => handleStatusUpdate(report.id, 'pending')}
                                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                                            >
                                                Mark Pending
                                            </button>
                                        )}
                                        {report.status !== 'in_progress' && (
                                            <button
                                                onClick={() => handleStatusUpdate(report.id, 'in_progress')}
                                                className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200 flex items-center gap-2"
                                            >
                                                <Clock className="w-4 h-4" /> Mark In Progress
                                            </button>
                                        )}
                                        {report.status !== 'resolved' && (
                                            <button
                                                onClick={() => handleStatusUpdate(report.id, 'resolved')}
                                                className="px-4 py-2 text-sm font-medium text-green-700 bg-green-100 rounded-lg hover:bg-green-200 flex items-center gap-2"
                                            >
                                                <CheckCircle className="w-4 h-4" /> Mark Resolved
                                            </button>
                                        )}

                                        {role === 'admin' && (
                                            <button
                                                onClick={() => handleDelete(report.id)}
                                                className="ml-auto px-4 py-2 text-sm font-medium text-red-700 bg-red-100 rounded-lg hover:bg-red-200 flex items-center gap-2"
                                            >
                                                <Trash2 className="w-4 h-4" /> Delete
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
