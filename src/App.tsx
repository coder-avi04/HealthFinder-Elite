import { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { 
  Loader2
} from 'lucide-react';
import AuthPage from './pages/Auth';
import Dashboard from './pages/Dashboard';
import AiScanner from './pages/AiScanner';
import AiChatbot from './pages/AiChatbot';
import MedicineFinder from './pages/MedicineFinder';
import Plans from './pages/Plans';
import HospitalDashboard from './pages/HospitalDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ShellLayout from './components/layout/ShellLayout';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><ShellLayout><Dashboard /></ShellLayout></ProtectedRoute>} />
          <Route path="/scanner" element={<ProtectedRoute><ShellLayout><AiScanner /></ShellLayout></ProtectedRoute>} />
          <Route path="/chatbot" element={<ProtectedRoute><ShellLayout><AiChatbot /></ShellLayout></ProtectedRoute>} />
          <Route path="/meds" element={<ProtectedRoute><ShellLayout><MedicineFinder /></ShellLayout></ProtectedRoute>} />
          <Route path="/plans" element={<ProtectedRoute><ShellLayout><Plans /></ShellLayout></ProtectedRoute>} />
          <Route path="/hospital" element={<ProtectedRoute><ShellLayout><HospitalDashboard /></ShellLayout></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><ShellLayout><AdminDashboard /></ShellLayout></ProtectedRoute>} />

          <Route path="/" element={<Navigate to="/auth" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

