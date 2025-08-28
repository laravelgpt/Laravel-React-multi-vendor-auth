// Components
import { store } from '@/actions/App/Http/Controllers/Auth/EmailVerificationNotificationController';
import { logout } from '@/routes';
import { Form, Head } from '@inertiajs/react';
import { LoaderCircle, Mail, Shield, CheckCircle, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import TextLink from '@/components/text-link';
import AuthLayout from '@/layouts/auth-layout';

export default function VerifyEmail({ status }: { status?: string }) {
    return (
        <AuthLayout title="Verify your email" description="Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you? If you didn't receive the email, we will gladly send you another">
            <Head title="Email Verification" />

            <div className="flex flex-col gap-6">
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-400/20 backdrop-blur-sm">
                    <div className="flex items-center gap-3 text-blue-300">
                        <Mail className="h-5 w-5" />
                        <span className="text-sm font-medium">Email Verification Required</span>
                    </div>
                    <p className="mt-2 text-sm text-blue-200/80">
                        Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you?
                    </p>
                </div>

                {status === 'verification-link-sent' && (
                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-400/20 backdrop-blur-sm">
                        <div className="flex items-center gap-3 text-green-300">
                            <CheckCircle className="h-5 w-5" />
                            <span className="text-sm font-medium">Verification Link Sent</span>
                        </div>
                        <p className="mt-2 text-sm text-green-200/80">
                            A new verification link has been sent to the email address you provided during registration.
                        </p>
                    </div>
                )}

                <div className="flex flex-col gap-4">
                    <Form {...store.form()} method="post" className="flex flex-col gap-4">
                        {({ processing }) => (
                            <Button 
                                type="submit" 
                                className="auth-button w-full h-12 text-base font-semibold" 
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <LoaderCircle className="h-5 w-5 animate-spin mr-2" />
                                        Sending verification email...
                                    </>
                                ) : (
                                    <>
                                        <Mail className="h-5 w-5 mr-2" />
                                        Resend verification email
                                    </>
                                )}
                            </Button>
                        )}
                    </Form>

                    <div className="flex items-center justify-between">
                        <TextLink 
                            href={logout()} 
                            method="post" 
                            as="button" 
                            className="text-purple-300 hover:text-purple-200 font-semibold transition-colors flex items-center gap-2"
                        >
                            <ArrowRight className="h-4 w-4" />
                            Log out
                        </TextLink>
                    </div>
                </div>
            </div>
        </AuthLayout>
    );
}
