import { Button } from '@/components/ui/button';
import { home } from '@/routes';
import { Head } from '@inertiajs/react';
import { AlertTriangle, Home, RefreshCw, ArrowLeft } from 'lucide-react';

interface ErrorProps {
    status: number;
    title?: string;
    message?: string;
}

export default function Error({ status, title, message }: ErrorProps) {
    const getErrorInfo = (status: number) => {
        switch (status) {
            case 400:
                return {
                    title: 'Bad Request',
                    message: 'The request could not be understood or was missing required parameters.',
                    color: 'from-blue-400 to-cyan-600',
                    bgColor: 'from-blue-500 to-cyan-600',
                    icon: '🔍'
                };
            case 401:
                return {
                    title: 'Unauthorized',
                    message: 'You need to be authenticated to access this page.',
                    color: 'from-blue-400 to-cyan-600',
                    bgColor: 'from-blue-500 to-cyan-600',
                    icon: '🔐'
                };
            case 403:
                return {
                    title: 'Forbidden',
                    message: 'You don\'t have permission to access this resource.',
                    color: 'from-yellow-400 to-orange-600',
                    bgColor: 'from-yellow-500 to-orange-600',
                    icon: '🚫'
                };
            case 404:
                return {
                    title: 'Page Not Found',
                    message: 'The page you\'re looking for doesn\'t exist.',
                    color: 'from-red-400 to-red-600',
                    bgColor: 'from-red-500 to-red-600',
                    icon: '❓'
                };
            case 422:
                return {
                    title: 'Validation Error',
                    message: 'The request couldn\'t be processed due to validation errors.',
                    color: 'from-purple-400 to-pink-600',
                    bgColor: 'from-purple-500 to-pink-600',
                    icon: '📝'
                };
            case 429:
                return {
                    title: 'Too Many Requests',
                    message: 'You\'ve made too many requests. Please try again later.',
                    color: 'from-orange-400 to-red-600',
                    bgColor: 'from-orange-500 to-red-600',
                    icon: '⏰'
                };
            case 500:
                return {
                    title: 'Server Error',
                    message: 'Something went wrong on our end. Please try again later.',
                    color: 'from-orange-400 to-red-600',
                    bgColor: 'from-orange-500 to-red-600',
                    icon: '⚡'
                };
            case 503:
                return {
                    title: 'Service Unavailable',
                    message: 'The service is temporarily unavailable. Please try again later.',
                    color: 'from-gray-400 to-gray-600',
                    bgColor: 'from-gray-500 to-gray-600',
                    icon: '🔧'
                };
            default:
                return {
                    title: title || 'Error',
                    message: message || 'An unexpected error occurred.',
                    color: 'from-purple-400 to-indigo-600',
                    bgColor: 'from-purple-500 to-indigo-600',
                    icon: '⚠️'
                };
        }
    };

    const errorInfo = getErrorInfo(status);

    return (
        <div className="relative min-h-svh flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-6">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Floating Orbs */}
                <div className="absolute -top-40 -left-40 h-80 w-80 animate-pulse rounded-full bg-purple-500/20 blur-3xl"></div>
                <div className="absolute -bottom-40 -right-40 h-80 w-80 animate-pulse rounded-full bg-indigo-500/20 blur-3xl animation-delay-1000"></div>
                <div className="absolute top-1/2 left-1/4 h-60 w-60 animate-pulse rounded-full bg-blue-500/10 blur-2xl animation-delay-2000"></div>
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            </div>

            <Head title={errorInfo.title} />

            <div className="relative z-10 text-center space-y-8 max-w-2xl mx-auto">
                {/* Error Icon */}
                <div className="animate-pulse">
                    <div className="flex justify-center">
                        <div className={`flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br ${errorInfo.bgColor} shadow-2xl`}>
                            <span className="text-6xl">{errorInfo.icon}</span>
                        </div>
                    </div>
                </div>

                {/* Error Code */}
                <div className="space-y-4">
                    <h1 className={`text-9xl font-bold tracking-tight bg-gradient-to-r ${errorInfo.color} bg-clip-text text-transparent animate-pulse`}>
                        {status}
                    </h1>
                    <h2 className="text-3xl font-bold text-white">
                        {errorInfo.title}
                    </h2>
                    <p className="text-lg text-purple-200/80 max-w-md mx-auto">
                        {errorInfo.message}
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button 
                        onClick={() => window.history.back()} 
                        className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                    >
                        <ArrowLeft className="h-5 w-5 mr-2" />
                        Go Back
                    </Button>
                    
                    <Button 
                        onClick={() => window.location.reload()} 
                        className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                    >
                        <RefreshCw className="h-5 w-5 mr-2" />
                        Try Again
                    </Button>
                    
                    <Button 
                        asChild
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                    >
                        <a href={home()}>
                            <Home className="h-5 w-5 mr-2" />
                            Go Home
                        </a>
                    </Button>
                </div>

                {/* Error Information */}
                <div className="mt-8 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-3">
                        <AlertTriangle className="h-5 w-5 text-purple-400" />
                        <h3 className="text-lg font-semibold text-white">Need Help?</h3>
                    </div>
                    <p className="text-purple-200/70 text-sm">
                        If this error persists, please contact our support team with the error code: <span className="font-mono text-purple-300">{status}</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
