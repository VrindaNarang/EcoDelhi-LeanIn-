import { Link, useLocation } from 'react-router-dom';
import { storage } from '../lib/storage';

export function Navbar2() {
    const location = useLocation();

    return (
        <nav className="bg-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between h-16">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="text-2xl font-bold text-green-600 flex items-center gap-2">
                            EcoDelhi
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink to="/" text="Home" isActive={location.pathname === '/'} />
                        <NavLink to="/dashboard" text="Dashboard" isActive={location.pathname === '/dashboard'} />
                        <NavLink to="/dataset" text="Dataset" isActive={location.pathname === '/dataset'} />
                        <NavLink to="/community" text="Community" isActive={location.pathname === '/community'} />
                        <NavLink to="/profile" text="Profile" isActive={location.pathname === '/profile'} />
                        {/* Force re-check of role on render */}
                        {(storage.getUserRole() === 'govt_manager' || storage.getUserRole() === 'admin') && (
                            <NavLink to="/authority" text="Authorities" isActive={location.pathname === '/authority'} />
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:block text-right">
                            <p className="text-sm font-bold text-gray-900">{storage.getUserName()}</p>
                            <p className="text-xs text-gray-500 capitalize">{storage.getUserRole().replace('_', ' ')}</p>
                        </div>
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold border-2 border-green-200">
                            {storage.getUserName().charAt(0).toUpperCase()}
                        </div>
                        <button
                            onClick={() => storage.logout()}
                            className="text-sm font-medium text-red-600 hover:text-red-700 ml-2"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

function NavLink({ to, text, isActive }: { to: string, text: string, isActive?: boolean }) {
    return (
        <Link
            to={to}
            className={`text-sm font-medium transition-colors ${isActive ? 'text-green-600 font-bold' : 'text-gray-600 hover:text-green-600'}`}
        >
            {text}
        </Link>
    );
}