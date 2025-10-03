import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Users, Shield, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-veltech-gradient text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="animate-float mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl shadow-veltech">
                <FileText className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-6xl font-bold mb-6 leading-tight animate-fade-in">
              Digital Document
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-orange-200">
                Approval System
              </span>
            </h1>
            <p className="text-xl opacity-90 mb-8 leading-relaxed max-w-2xl mx-auto animate-slide-up">
              Streamline your academic document approval process with our modern, efficient platform. 
              Submit, track, and approve documents seamlessly with digital signatures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Link to="/register">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose <span className="text-gradient">DDAS</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of document approval with our comprehensive platform designed for modern educational institutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center card-modern hover-lift animate-slide-in-left group">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-veltech-gradient rounded-2xl flex items-center justify-center mb-4 shadow-veltech group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Easy Document Upload</CardTitle>
                <CardDescription className="text-base">
                  Upload PDF and DOCX documents with automatic summary generation and approval routing.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground bg-blue-50 p-3 rounded-lg">
                  Supports multiple file formats with intelligent processing
                </div>
              </CardContent>
            </Card>

            <Card className="text-center card-modern hover-lift animate-slide-up group">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-success-gradient rounded-2xl flex items-center justify-center mb-4 shadow-veltech group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Role-Based Access</CardTitle>
                <CardDescription className="text-base">
                  Dedicated dashboards for students and faculty with appropriate permissions and workflows.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground bg-green-50 p-3 rounded-lg">
                  Secure authentication with VTU ID integration
                </div>
              </CardContent>
            </Card>

            <Card className="text-center card-modern hover-lift animate-slide-in-right group">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-warning-gradient rounded-2xl flex items-center justify-center mb-4 shadow-veltech group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Real-time Tracking</CardTitle>
                <CardDescription className="text-base">
                  Track your document approval status in real-time with detailed progress updates.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground bg-yellow-50 p-3 rounded-lg">
                  Instant notifications and status updates
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Admin Registration Section */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-red-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <Shield className="mx-auto h-12 w-12 text-red-600 mb-4" />
            <h2 className="text-3xl font-bold text-red-800 mb-4">
              Administrator Access
            </h2>
            <p className="text-lg text-red-700 mb-6">
              Need to manage the system? Contact the system administrator for admin account setup.
            </p>
            <div className="text-sm text-red-600 bg-red-50 p-4 rounded-lg border border-red-200">
              <p className="font-medium mb-1">Administrator Access Required</p>
              <p>Please contact the system administrator to request admin privileges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Shield className="mx-auto h-12 w-12 text-primary mb-6" />
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of students and faculty already using DDAS for seamless document management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/register">Create Account</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;