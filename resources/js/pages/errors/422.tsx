import { Button } from '@/components/ui/button';
import { home } from '@/routes';
import { Head } from '@inertiajs/react';
import { AlertCircle, Home, RefreshCw, FileText } from 'lucide-react';

export default function ValidationError() {
    return (
        <div className="relative min-h-svh flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-6">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Floating Orbs */}
                <div className="absolute -top-40 -left-40 h-80 w-80 animate-pulse rounded-full bg-purple-500/20 blur-3xl"></div>
                <div className="absolute -bottom-40 -right-40 h-80 w-80 animate-pulse rounded-full bg-pink-500/20 blur-3xl animation-delay-1000"></div>
                <div className="absolute top-1/2 left-1/4 h-60 w-60 animate-pulse rounded-full bg-indigo-500/10 blur-2xl animation-delay-2000"></div>
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            </div>

            <Head title="Validation Error" />

            <div className="relative z-10 text-center space-y-8 max-w-2xl mx-auto">
                {/* Error Icon */}
                <div className="animate-pulse">
                    <div className="flex justify-center">
                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-600 shadow-2xl">
                            <FileText className="h-16 w-16 text-white" />
                        </div>
                    </div>
                </div>

                {/* Error Code */}
                <div className="space-y-4">
                    <h1 className="text-9xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent animate-pulse">
                        422
                    </h1>
                    <h2 className="text-3xl font-bold text-white">
                        Validation Error
                    </h2>
                    <p className="text-lg text-purple-200/80 max-w-md mx-auto">
                        The request couldn't be processed due to validation errors. Please check your input and try again.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button 
                        onClick={() => window.history.back()} 
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                    >
                        <RefreshCw className="h-5 w-5 mr-2" />
                        Go Back
                    </Button>
                    
                    <Button 
                        asChild
                        className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                    >
                        <a href={home()}>
                            <Home className="h-5 w-5 mr-2" />
                            Go Home
                        </a>
                    </Button>
                </div>

                {/* Validation Information */}
                <div className="mt-8 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-3">
                        <AlertCircle className="h-5 w-5 text-purple-400" />
                        <h3 className="text-lg font-semibold text-white">What went wrong?</h3>
                    </div>
                    <p className="text-purple-200/70 text-sm">
                        The form data you submitted contains errors or missing required fields. Please review your input and ensure all required fields are completed correctly.
                    </p>
                </div>
            </div>
        </div>
    );
}
