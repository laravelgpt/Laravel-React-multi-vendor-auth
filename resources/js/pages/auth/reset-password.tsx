import { store } from '@/actions/App/Http/Controllers/Auth/NewPasswordController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle, Lock, Shield, CheckCircle } from 'lucide-react';

interface ResetPasswordProps {
    email: string;
    token: string;
}

export default function ResetPassword({ email, token }: ResetPasswordProps) {
    return (
        <AuthLayout title="Reset password" description="Enter your new password below">
            <Head title="Reset Password" />

            <Form {...store.form()} method="post" className="flex flex-col gap-6">
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-3">
                            <Label htmlFor="email" className="text-sm font-semibold text-white/90 flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-purple-400" />
                                Email address
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                value={email}
                                required
                                autoFocus
                                autoComplete="username"
                                className="auth-input h-12 text-base"
                                readOnly
                            />
                            <InputError message={errors.email} />
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="password" className="text-sm font-semibold text-white/90 flex items-center gap-2">
                                <Lock className="h-4 w-4 text-purple-400" />
                                New password
                            </Label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 transition-colors group-focus-within:text-purple-400" />
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    required
                                    autoComplete="new-password"
                                    placeholder="Enter your new password"
                                    className="auth-input pl-12 h-12 text-base"
                                />
                            </div>
                            <InputError message={errors.password} />
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="password_confirmation" className="text-sm font-semibold text-white/90 flex items-center gap-2">
                                <Lock className="h-4 w-4 text-purple-400" />
                                Confirm new password
                            </Label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 transition-colors group-focus-within:text-purple-400" />
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    required
                                    autoComplete="new-password"
                                    placeholder="Confirm your new password"
                                    className="auth-input pl-12 h-12 text-base"
                                />
                            </div>
                            <InputError message={errors.password_confirmation} />
                        </div>

                        <input type="hidden" name="token" value={token} />

                        <Button 
                            type="submit" 
                            className="auth-button w-full h-12 text-base font-semibold" 
                            disabled={processing}
                        >
                            {processing ? (
                                <>
                                    <LoaderCircle className="h-5 w-5 animate-spin mr-2" />
                                    Resetting password...
                                </>
                            ) : (
                                <>
                                    <Shield className="h-5 w-5 mr-2" />
                                    Reset password
                                </>
                            )}
                        </Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
