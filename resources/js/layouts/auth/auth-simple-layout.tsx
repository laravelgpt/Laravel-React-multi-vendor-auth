import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-6 md:p-10">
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

            <div className="relative w-full max-w-md">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-6 animate-fade-in">
                        <Link 
                            href={home()} 
                            className="group flex flex-col items-center gap-3 font-medium transition-all duration-300 hover:scale-105"
                        >
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg transition-all duration-300 group-hover:shadow-purple-500/25 group-hover:scale-110">
                                <AppLogoIcon className="size-8 fill-current text-white" />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="space-y-3 text-center">
                            <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-lg">
                                {title}
                            </h1>
                            <p className="text-center text-sm text-purple-200/80 leading-relaxed">
                                {description}
                            </p>
                        </div>
                    </div>
                    
                    <div className="animate-slide-up">
                        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl shadow-purple-500/10">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
