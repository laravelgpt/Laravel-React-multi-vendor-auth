import { Button } from '@/components/ui/button';
import { home, login } from '@/routes';
import { Head } from '@inertiajs/react';
import { Shield, Home, LogIn, AlertTriangle, Lock } from 'lucide-react';

export default function Forbidden() {
    return (
        <div className="relative min-h-svh flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-6">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Floating Orbs */}
                <div className="absolute -top-40 -left-40 h-80 w-80 animate-pulse rounded-full bg-yellow-500/20 blur-3xl"></div>
                <div className="absolute -bottom-40 -right-40 h-80 w-80 animate-pulse rounded-full bg-orange-500/20 blur-3xl animation-delay-1000"></div>
                <div className="absolute top-1/2 left-1/4 h-60 w-60 animate-pulse rounded-full bg-red-500/10 blur-2xl animation-delay-2000"></div>
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            </div>

            <Head title="Access Forbidden" />

            <div className="relative z-10 text-center space-y-8 max-w-2xl mx-auto">
                {/* Error Icon */}
                <div className="animate-pulse">
                    <div className="flex justify-center">
                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 shadow-2xl">
                            <Lock className="h-16 w-16 text-white" />
                        </div>
                    </div>
                </div>

                {/* Error Code */}
                <div className="space-y-4">
                    <h1 className="text-9xl font-bold tracking-tight bg-gradient-to-r from-yellow-400 to-orange-600 bg-clip-text text-transparent animate-pulse">
                        403
                    </h1>
                    <h2 className="text-3xl font-bold text-white">
                        Access Forbidden
                    </h2>
                    <p className="text-lg text-purple-200/80 max-w-md mx-auto">
                        Sorry, you don't have permission to access this page. This area is restricted to authorized users only.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button 
                        asChild
                        className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-yellow-500/25 transition-all duration-300"
                    >
                        <a href={login()}>
                            <LogIn className="h-5 w-5 mr-2" />
                            Sign In
                        </a>
                    </Button>
                    
                    <Button 
                        asChild
                        className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                    >
                        <a href={home()}>
                            <Home className="h-5 w-5 mr-2" />
                            Go Home
                        </a>
                    </Button>
                </div>

                {/* Security Information */}
                <div className="mt-8 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-3">
                        <Shield className="h-5 w-5 text-yellow-400" />
                        <h3 className="text-lg font-semibold text-white">Why am I seeing this?</h3>
                    </div>
                    <p className="text-purple-200/70 text-sm">
                        This page requires specific permissions or authentication. Please sign in with an account that has the necessary access rights.
                    </p>
                </div>
            </div>
        </div>
    );
}
