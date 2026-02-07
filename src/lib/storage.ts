
export type UserRole = 'user' | 'govt_manager' | 'admin';

export interface IssueReport {
    id: string;
    date: string;
    location: string;
    type: string;
    description: string;
    imageUrl?: string;
    status: 'pending' | 'in_progress' | 'resolved';
}

export interface UserPoints {
    total: number;
    history: { date: string, reason: string, points: number }[];
}

const STORAGE_KEYS = {
    REPORTS: 'ecodelhi_reports',
    POINTS: 'ecodelhi_points',
    LIKES: 'ecodelhi_likes',
    BOOKMARKS: 'ecodelhi_bookmarks',
    USER_ROLE: 'userRole'
};

export const storage = {
    // User Role
    getUserRole: (): UserRole => {
        return (localStorage.getItem(STORAGE_KEYS.USER_ROLE) as UserRole) || 'user';
    },
    setUserRole: (role: UserRole) => {
        localStorage.setItem(STORAGE_KEYS.USER_ROLE, role);
        window.location.reload(); // Simple reload to reflect changes
    },

    // Reports
    getReports: (): IssueReport[] => {
        const data = localStorage.getItem(STORAGE_KEYS.REPORTS);
        return data ? JSON.parse(data) : [];
    },
    addReport: (report: Omit<IssueReport, 'id' | 'date' | 'status'>) => {
        const reports = storage.getReports();
        const newReport: IssueReport = {
            ...report,
            id: Date.now().toString(),
            date: new Date().toISOString(),
            status: 'pending'
        };
        reports.unshift(newReport);
        localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
        storage.addPoints(50, `Reported issue: ${report.type}`);
        return newReport;
    },
    updateReportStatus: (id: string, status: IssueReport['status']) => {
        const reports = storage.getReports();
        const index = reports.findIndex(r => r.id === id);
        if (index !== -1) {
            reports[index].status = status;
            localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
        }
    },
    deleteReport: (id: string) => {
        const reports = storage.getReports();
        const filtered = reports.filter(r => r.id !== id);
        localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(filtered));
    },

    // Points
    getPoints: (): UserPoints => {
        const data = localStorage.getItem(STORAGE_KEYS.POINTS);
        return data ? JSON.parse(data) : { total: 0, history: [] };
    },
    addPoints: (amount: number, reason: string) => {
        const current = storage.getPoints();
        current.total += amount;
        current.history.unshift({ date: new Date().toISOString(), reason, points: amount });
        localStorage.setItem(STORAGE_KEYS.POINTS, JSON.stringify(current));
    },

    // Interactions
    toggleLike: (resourceId: string) => {
        const likes = JSON.parse(localStorage.getItem(STORAGE_KEYS.LIKES) || '[]');
        const index = likes.indexOf(resourceId);
        if (index === -1) likes.push(resourceId);
        else likes.splice(index, 1);
        localStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify(likes));
        return index === -1; // true if liked
    },
    isLiked: (resourceId: string) => {
        const likes = JSON.parse(localStorage.getItem(STORAGE_KEYS.LIKES) || '[]');
        return likes.includes(resourceId);
    },

    // Auth
    login: (role: UserRole, name: string) => {
        localStorage.setItem(STORAGE_KEYS.USER_ROLE, role);
        localStorage.setItem('ecodelhi_isLoggedIn', 'true');
        localStorage.setItem('ecodelhi_userName', name);
    },
    logout: () => {
        localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
        localStorage.removeItem('ecodelhi_isLoggedIn');
        localStorage.removeItem('ecodelhi_userName');
        window.location.href = '/login';
    },
    isAuthenticated: () => {
        return localStorage.getItem('ecodelhi_isLoggedIn') === 'true';
    },
    getUserName: () => {
        return localStorage.getItem('ecodelhi_userName') || 'User';
    }
};
