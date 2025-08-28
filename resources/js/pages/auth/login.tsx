import { store } from '@/actions/App/Http/Controllers/Auth/LoginController';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { register } from '@/routes';
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle, Shield, User, Mail, Lock, Sparkles } from 'lucide-react';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    return (
        <AuthLayout title="Welcome back" description="Sign in to your account to continue">
            <Head title="Log in" />

            <Form action={store.url()} method="post" className="flex flex-col gap-6">
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-3">
                                <Label htmlFor="email" className="text-sm font-semibold text-white/90 flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-purple-400" />
                                    Email address
                                </Label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 transition-colors group-focus-within:text-purple-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        placeholder="Enter your email"
                                        className="auth-input pl-12 h-12 text-base"
                                    />
                                </div>
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-3">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-sm font-semibold text-white/90 flex items-center gap-2">
                                        <Lock className="h-4 w-4 text-purple-400" />
                                        Password
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink href="/forgot-password" className="text-xs text-purple-300 hover:text-purple-200 transition-colors" tabIndex={5}>
                                            Forgot password?
                                        </TextLink>
                                    )}
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 transition-colors group-focus-within:text-purple-400" />
                                    <Input
                                        id="password"
                                        type="password"
                                        name="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        className="auth-input pl-12 h-12 text-base"
                                    />
                                </div>
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox 
                                    id="remember" 
                                    name="remember" 
                                    tabIndex={3}
                                    className="border-white/20 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                                />
                                <Label htmlFor="remember" className="text-sm text-white/80">Remember me for 30 days</Label>
                            </div>

                            <Button 
                                type="submit" 
                                className="auth-button mt-4 w-full h-12 text-base font-semibold" 
                                tabIndex={4} 
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <LoaderCircle className="h-5 w-5 animate-spin mr-2" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        <User className="h-5 w-5 mr-2" />
                                        Sign in
                                    </>
                                )}
                            </Button>
                        </div>

                        <div className="text-center text-sm text-white/70">
                            Don't have an account?{' '}
                            <TextLink href={register()} className="text-purple-300 hover:text-purple-200 font-semibold transition-colors" tabIndex={5}>
                                Create account
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <div className="mt-4 p-4 rounded-xl bg-green-500/10 border border-green-400/20 backdrop-blur-sm">
                    <div className="text-center text-sm font-medium text-green-300">
                        {status}
                    </div>
                </div>
            )}
        </AuthLayout>
    );
}
