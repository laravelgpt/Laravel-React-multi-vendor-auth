// Components
import { store } from '@/actions/App/Http/Controllers/Auth/PasswordResetLinkController';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { login } from '@/routes';
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle, Mail, ArrowLeft, Shield } from 'lucide-react';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <AuthLayout title="Forgot password" description="Enter your email address and we will send you a password reset link">
            <Head title="Forgot Password" />

            <div className="flex flex-col gap-6">
                <Form {...store.form()} className="flex flex-col gap-6">
                    {({ processing, errors }) => (
                        <>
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
                                        autoComplete="email"
                                        placeholder="Enter your email"
                                        className="auth-input pl-12 h-12 text-base"
                                    />
                                </div>
                                <InputError message={errors.email} />
                            </div>

                            <Button 
                                type="submit" 
                                className="auth-button w-full h-12 text-base font-semibold" 
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <LoaderCircle className="h-5 w-5 animate-spin mr-2" />
                                        Sending reset link...
                                    </>
                                ) : (
                                    <>
                                        <Shield className="h-5 w-5 mr-2" />
                                        Send password reset link
                                    </>
                                )}
                            </Button>
                        </>
                    )}
                </Form>

                <div className="text-center text-sm text-white/70">
                    Remember your password?{' '}
                    <TextLink href={login()} className="text-purple-300 hover:text-purple-200 font-semibold transition-colors">
                        Back to login
                    </TextLink>
                </div>
            </div>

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
