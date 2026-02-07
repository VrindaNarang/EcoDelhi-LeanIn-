import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FAQ } from './pages/FAQ';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { Community } from './pages/Community';
import { Home } from './pages/Home';

import { Profile } from './pages/Profile';
import { Dataset } from './pages/Dataset';

import { ReportIssue } from './pages/ReportIssue';
import { WasteGuide } from './pages/WasteGuide';
import { AuthorityDashboard } from './pages/AuthorityDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dataset" element={<Dataset />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/community" element={<Community />} />
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/waste-guide" element={<WasteGuide />} />
        <Route path="/authority" element={<AuthorityDashboard />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </Router>
  );
}

export default App;