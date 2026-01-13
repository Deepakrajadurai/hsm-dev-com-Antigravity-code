"use client";

import Link from 'next/link';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();
    const [data, setData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const result = await signIn('credentials', {
                redirect: false,
                email: data.email,
                password: data.password,
            });

            if (result?.error) {
                setError('Invalid email or password');
            } else {
                router.push('/community');
                router.refresh();
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4">
            <div className="glass-card p-8 w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                    <p className="text-muted-foreground">Sign in to continue to HSM.Dev</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Email</label>
                        <input
                            type="email"
                            required
                            value={data.email}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-muted-foreground/50"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label className="text-sm text-muted-foreground mb-1 block">Password</label>
                        <input
                            type="password"
                            required
                            value={data.password}
                            onChange={(e) => setData({ ...data, password: e.target.value })}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-muted-foreground/50"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        disabled={loading}
                        className="w-full bg-primary text-black font-bold py-3 rounded-lg hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="my-6 flex items-center gap-4">
                    <div className="h-px bg-white/10 flex-grow" />
                    <span className="text-xs text-muted-foreground uppercase">Or continue with</span>
                    <div className="h-px bg-white/10 flex-grow" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => signIn('google')}
                        className="flex items-center justify-center py-2.5 border border-white/10 rounded-lg hover:bg-white/5 transition-colors text-white text-sm font-medium">
                        Google
                    </button>
                    <button
                        onClick={() => signIn('github')}
                        className="flex items-center justify-center py-2.5 border border-white/10 rounded-lg hover:bg-white/5 transition-colors text-white text-sm font-medium">
                        GitHub
                    </button>
                </div>

                <div className="mt-8 text-center text-sm text-muted-foreground">
                    Don't have an account? <Link href="/auth/register" className="text-primary hover:underline hover:text-primary/80 transition-colors">Sign up</Link>
                </div>
            </div>
        </div>
    )
}
