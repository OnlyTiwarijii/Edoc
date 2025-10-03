import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import ApiService from '@/services/api';
import { LogIn, User, Lock, Eye, EyeOff, Wifi, WifiOff, Shield, AlertTriangle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student' as 'student' | 'faculty'
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [showRoleMismatchAlert, setShowRoleMismatchAlert] = useState(false);
  const [roleMismatchMessage, setRoleMismatchMessage] = useState('');
  const [showLoginErrorAlert, setShowLoginErrorAlert] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState('');

  // Check server connection on component mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await fetch('http://localhost:5000/health');
        setIsConnected(response.ok);
      } catch {
        setIsConnected(false);
      }
    };
    
    checkConnection();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      console.log('🚀 Login attempt started');
      console.log('Login form data:', formData);
      
      // Use real API call
      const response = await ApiService.login(formData.email, formData.password);
      console.log('📥 Login response:', response);
      console.log('📥 Response type:', typeof response);
      console.log('📥 Response success:', response?.success);
      console.log('📥 Response data:', response?.data);
      console.log('📥 Full response object:', JSON.stringify(response, null, 2));
      
      // If we reach here, the API call was successful (no error thrown)
      // The API service only returns data if the response is ok
      if (response && response.success) {
        console.log('✅ API call successful, processing login...');
        const user = response.data.user;
        const token = response.data.token;
        
        console.log('👤 User data:', user);
        console.log('🔑 Token received:', token ? 'Yes' : 'No');
        
        // Check if user role matches the selected role
        if (user.role !== formData.role) {
          console.log('❌ Role mismatch:', `Expected ${formData.role}, got ${user.role}`);
          
          // Show role mismatch alert
          setRoleMismatchMessage(`Invalid access! This account is registered as ${user.role}. Please select the correct role (${user.role}) and try again.`);
          setShowRoleMismatchAlert(true);
          setIsLoading(false);
          return; // Exit early to prevent login
        }
        
        console.log('✅ Role validation passed');
        
        // Pass both user and token to login function
        login(user, token);
        
        toast({
          title: "Login successful!",
          description: `Welcome back, ${user.name}!`,
        });

        // Redirect based on role
        if (user.role === 'student') {
          navigate('/student-dashboard');
        } else if (user.role === 'faculty') {
          navigate('/faculty-dashboard');
        } else {
          navigate('/');
        }
      } else {
        // This should not happen if API service is working correctly
        console.log('❌ Unexpected response structure');
        console.log('❌ Response:', response);
        throw new Error('Unexpected response from server');
      }
      
    } catch (error) {
      console.error('❌ Login error:', error);
      console.error('Error details:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        error: error
      });
      
      // Show login error alert popup
      let errorMessage = "Invalid credentials. Please try again.";
      
      if (error instanceof Error) {
        errorMessage = error.message;
        
        // Handle specific error cases
        if (error.message.includes('Unable to connect to server')) {
          errorMessage = "Server connection failed. Please check if the backend server is running.";
        } else if (error.message.includes('Invalid credentials')) {
          errorMessage = "Invalid email or password. Please check your credentials and try again.";
        } else if (error.message.includes('Account is deactivated')) {
          errorMessage = "Your account has been deactivated. Please contact the administrator.";
        }
      }
      
      setLoginErrorMessage(errorMessage);
      setShowLoginErrorAlert(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    if (field === 'role') {
      // Clear email and password when role changes to prevent confusion
      setFormData(prev => ({ 
        ...prev, 
        role: value as 'student' | 'faculty',
        email: '',
        password: ''
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <Card className="w-full max-w-md card-modern shadow-strong animate-scale-in">
        <CardHeader className="text-center p-4 sm:p-6">
          <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-veltech-gradient rounded-2xl flex items-center justify-center mb-4 shadow-veltech animate-float">
            <LogIn className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
          </div>
          <CardTitle className="text-2xl sm:text-3xl font-bold text-gradient">Welcome Back</CardTitle>
          <CardDescription className="text-sm sm:text-base">
            Sign in to your DDAS account to continue
          </CardDescription>
          
          {/* Connection Status */}
          <div className="mt-4 flex items-center justify-center gap-2 text-sm">
            {isConnected === null ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                Checking connection...
              </div>
            ) : isConnected ? (
              <div className="flex items-center gap-2 text-green-600">
                <Wifi className="h-4 w-4" />
                Server connected
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-600">
                <WifiOff className="h-4 w-4" />
                Server disconnected
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="p-4 sm:p-6">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Role Selection */}
            <div className="space-y-2">
              <Label htmlFor="role" className="text-sm sm:text-base">I am a</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={formData.role === 'student' ? 'default' : 'outline'}
                  onClick={() => handleInputChange('role', 'student')}
                  className="flex-1 text-sm sm:text-base"
                >
                  <User className="h-4 w-4 mr-2" />
                  Student
                </Button>
                <Button
                  type="button"
                  variant={formData.role === 'faculty' ? 'default' : 'outline'}
                  onClick={() => handleInputChange('role', 'faculty')}
                  className="flex-1 text-sm sm:text-base"
                >
                  <User className="h-4 w-4 mr-2" />
                  Faculty
                </Button>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-amber-800 mb-1">
                      Important: Role Selection Required
                    </p>
                    <p className="text-xs text-amber-700">
                      You can only login with the role you registered with. Selecting the wrong role will show an error popup.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm sm:text-base">Email</Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                  className="pl-10 text-sm sm:text-base"
                />
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm sm:text-base">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  required
                  className="pl-10 pr-10 text-sm sm:text-base"
                />
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full btn-veltech h-10 sm:h-12 text-sm sm:text-lg font-semibold"
              disabled={isLoading || isConnected === false}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white mr-2"></div>
                  <span className="text-sm sm:text-base">Signing in...</span>
                </>
              ) : isConnected === false ? (
                <>
                  <WifiOff className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  <span className="text-sm sm:text-base">Server Offline</span>
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  <span className="text-sm sm:text-base">Sign In</span>
                </>
              )}
            </Button>
            
            {/* Server Disconnected Message */}
            {isConnected === false && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">
                  <strong>Server Connection Issue:</strong> The backend server is not responding. 
                  Please ensure the server is running on port 5000.
                </p>
              </div>
            )}
          </form>

          {/* Forgot Password Link */}
          <div className="mt-4 text-center">
            <Link 
              to="/forgot-password" 
              className="text-sm text-primary hover:underline font-medium"
            >
              Forgot your password?
            </Link>
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary hover:underline font-medium">
                Sign up
              </Link>
            </p>
            <div className="text-sm text-muted-foreground mt-2 p-3 bg-gray-50 rounded-lg border">
              <p className="font-medium text-gray-700 mb-1">Need Administrator Access?</p>
              <p className="text-xs mb-2">Administrators have a separate secure login portal.</p>
              <Link 
                to="/admin-login" 
                className="inline-flex items-center text-xs text-red-600 hover:text-red-700 font-medium"
              >
                <Shield className="h-3 w-3 mr-1" />
                Admin Login Portal
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Role Mismatch Alert */}
      {showRoleMismatchAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4 p-6">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-2">Role Mismatch</h3>
                <p className="text-sm text-red-700 mb-4">
                  {roleMismatchMessage}
                </p>
                <div className="flex justify-end">
                  <Button 
                    onClick={() => {
                      setShowRoleMismatchAlert(false);
                      setRoleMismatchMessage('');
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Close
                  </Button>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowRoleMismatchAlert(false);
                  setRoleMismatchMessage('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Login Error Alert */}
      {showLoginErrorAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4 p-6">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-2">Login Failed</h3>
                <p className="text-sm text-red-700 mb-4">
                  {loginErrorMessage}
                </p>
                <div className="flex justify-end">
                  <Button 
                    onClick={() => {
                      setShowLoginErrorAlert(false);
                      setLoginErrorMessage('');
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Close
                  </Button>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowLoginErrorAlert(false);
                  setLoginErrorMessage('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;