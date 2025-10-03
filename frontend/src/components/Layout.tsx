import { ReactNode, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { LogOut, User, FileText, Home, Settings, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import ApiService from '@/services/api';
import ThemeToggle from '@/components/ThemeToggle';
import ProfileEditor from '@/components/ProfileEditor';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { user, logout, isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      // Call API logout if user is authenticated
      if (isAuthenticated) {
        await ApiService.logout();
      }
      
      // Clear local state
      logout();
      
      toast({
        title: "Logged out successfully",
        description: "You have been logged out of your account.",
      });
      
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      
      // Even if API logout fails, clear local state
      logout();
      
      toast({
        title: "Logged out",
        description: "You have been logged out of your account.",
      });
      
      navigate('/');
    }
  };

  const isActiveRoute = (path: string) => {
    return location.pathname === path;
  };

  // Show loading state while auth is initializing
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, var(--neutral-50) 0%, var(--primary-50) 100%)' }}>
      {/* Modern Glass Morphism Header */}
      <header className="glass-card sticky top-0 z-50 mx-4 mt-4 mb-6">
        <div className="container-responsive">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Link to="/" className="flex items-center space-x-3 group hover-scale">
                <div className="p-2 rounded-xl shadow-lg group-hover:scale-110 transition-all duration-300" style={{ background: 'var(--gradient-primary)' }}>
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    DocuFlow
                  </span>
                  <p className="text-xs text-gray-500 -mt-1">Document Approval System</p>
                </div>
                <div className="sm:hidden">
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    DocuFlow
                  </span>
                </div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            {isAuthenticated && (
              <div className="md:hidden">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-muted-foreground"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </Button>
              </div>
            )}

            {/* Navigation Links */}
            {isAuthenticated && (
              <nav className="hidden md:flex items-center space-x-2">
                <Link
                  to="/"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover-lift ${
                    isActiveRoute('/') 
                      ? 'text-white shadow-lg' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                  }`}
                  style={isActiveRoute('/') ? { background: 'var(--gradient-primary)' } : {}}
                >
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </Link>
                
                {user?.role === 'student' && (
                  <Link
                    to="/student-dashboard"
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover-lift ${
                      isActiveRoute('/student-dashboard') 
                        ? 'text-white shadow-lg' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                    }`}
                    style={isActiveRoute('/student-dashboard') ? { background: 'var(--gradient-primary)' } : {}}
                  >
                    <FileText className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                )}
                
                {user?.role === 'faculty' && (
                  <Link
                    to="/faculty-dashboard"
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover-lift ${
                      isActiveRoute('/faculty-dashboard') 
                        ? 'text-white shadow-lg' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                    }`}
                    style={isActiveRoute('/faculty-dashboard') ? { background: 'var(--gradient-primary)' } : {}}
                  >
                    <FileText className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                )}

                {user?.role === 'admin' && (
                  <Link
                    to="/admin-dashboard"
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover-lift ${
                      isActiveRoute('/admin-dashboard') 
                        ? 'bg-veltech-gradient text-white shadow-veltech' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-white/50'
                    }`}
                  >
                    <FileText className="h-4 w-4" />
                    <span>Admin Dashboard</span>
                  </Link>
                )}
              </nav>
            )}

            {/* User Menu */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {isAuthenticated ? (
                <>
                  <ThemeToggle />
                  <div className="hidden sm:flex items-center space-x-3 text-sm">
                    <div className="p-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg">
                      <User className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <span className="text-foreground font-medium">{user?.name}</span>
                      <Badge variant="outline" className="text-xs ml-2 bg-veltech-gradient text-white border-0">
                        {user?.role}
                      </Badge>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsProfileOpen(true)}
                      className="flex items-center space-x-2 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-300"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Profile</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleLogout}
                      className="flex items-center space-x-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-300"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <ThemeToggle />
                  <Button asChild variant="outline" size="sm" className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-300">
                    <Link to="/login">Login</Link>
                  </Button>
                  <Button asChild size="sm" className="btn-veltech">
                    <Link to="/register">Register</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      {isAuthenticated && isMobileMenuOpen && (
        <div className="mobile-nav-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-nav" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-veltech-gradient rounded-lg">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{user?.name}</p>
                    <Badge variant="outline" className="text-xs bg-veltech-gradient text-white border-0">
                      {user?.role}
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-muted-foreground"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <nav className="p-4 space-y-2">
              <Link
                to="/"
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActiveRoute('/') 
                    ? 'bg-veltech-gradient text-white shadow-veltech' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-gray-100'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Home className="h-5 w-5" />
                <span>Home</span>
              </Link>
              
              {user?.role === 'student' && (
                <Link
                  to="/student-dashboard"
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActiveRoute('/student-dashboard') 
                      ? 'bg-veltech-gradient text-white shadow-veltech' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-gray-100'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FileText className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
              )}
              
              {user?.role === 'faculty' && (
                <Link
                  to="/faculty-dashboard"
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActiveRoute('/faculty-dashboard') 
                      ? 'bg-veltech-gradient text-white shadow-veltech' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-gray-100'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FileText className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
              )}

              {user?.role === 'admin' && (
                <Link
                  to="/admin-dashboard"
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActiveRoute('/admin-dashboard') 
                      ? 'bg-veltech-gradient text-white shadow-veltech' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-gray-100'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FileText className="h-5 w-5" />
                  <span>Admin Dashboard</span>
                </Link>
              )}
            </nav>
            
            <div className="p-4 border-t border-gray-200 space-y-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsProfileOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-300"
              >
                <Settings className="h-4 w-4" />
                <span>Profile</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-300"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content with Modern Container */}
      <main className="flex-1 px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Modern Footer */}
      <footer className="glass-card mx-4 mt-8 mb-4">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-2 rounded-xl shadow-lg" style={{ background: 'var(--gradient-primary)' }}>
                <FileText className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                DocuFlow
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              © 2024 Digital Document Approval System. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 px-4">
              Streamlining academic document approval processes with digital signatures and tracking.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Powered by Veltech University
            </p>
          </div>
        </div>
      </footer>

      {/* Profile Editor Modal */}
      <ProfileEditor 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
      />
    </div>
  );
};

export default Layout;