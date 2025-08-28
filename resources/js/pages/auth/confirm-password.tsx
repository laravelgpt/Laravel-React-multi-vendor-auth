import { store } from '@/actions/App/Http/Controllers/Auth/ConfirmablePasswordController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle, Lock, Shield, AlertTriangle } from 'lucide-react';

export default function ConfirmPassword() {
    return (
        <AuthLayout title="Confirm password" description="This is a secure area of the application. Please confirm your password before continuing">
            <Head title="Confirm Password" />

            <div className="flex flex-col gap-6">
                <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-400/20 backdrop-blur-sm">
                    <div className="flex items-center gap-3 text-yellow-300">
                        <AlertTriangle className="h-5 w-5" />
                        <span className="text-sm font-medium">Secure Area</span>
                    </div>
                    <p className="mt-2 text-sm text-yellow-200/80">
                        This is a secure area of the application. Please confirm your password before continuing.
                    </p>
                </div>

                <Form {...store.form()} method="post" className="flex flex-col gap-6">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-3">
                                <Label htmlFor="password" className="text-sm font-semibold text-white/90 flex items-center gap-2">
                                    <Lock className="h-4 w-4 text-purple-400" />
                                    Password
                                </Label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50 transition-colors group-focus-within:text-purple-400" />
                                    <Input
                                        id="password"
                                        type="password"
                                        name="password"
                                        required
                                        autoFocus
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        className="auth-input pl-12 h-12 text-base"
                                    />
                                </div>
                                <InputError message={errors.password} />
                            </div>

                            <Button 
                                type="submit" 
                                className="auth-button w-full h-12 text-base font-semibold" 
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <LoaderCircle className="h-5 w-5 animate-spin mr-2" />
                                        Confirming...
                                    </>
                                ) : (
                                    <>
                                        <Shield className="h-5 w-5 mr-2" />
                                        Confirm password
                                    </>
                                )}
                            </Button>
                        </>
                    )}
                </Form>
            </div>
        </AuthLayout>
    );
}
