"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function CreateBlog() {
    const { data: session } = useSession();
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tags, setTags] = useState("");
    const [loading, setLoading] = useState(false);

    if (!session) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
                    <p className="text-muted-foreground mb-4">You must be logged in to submit a blog post.</p>
                    <button onClick={() => router.push('/auth/login')} className="text-primary hover:underline">Go to Login</button>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/blog", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, content, tags }),
            });
            if (res.ok) {
                router.push("/blog");
                router.refresh();
            } else {
                alert("Failed to create blog");
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-white mb-8">Submit a Blog Post</h1>
            <form onSubmit={handleSubmit} className="space-y-6 bg-black/20 p-8 rounded-2xl border border-white/5">
                <div>
                    <label className="block text-sm text-muted-foreground mb-2">Title</label>
                    <input
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Enter a descriptive title"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm text-muted-foreground mb-2">Tags (comma separated)</label>
                    <input
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                        value={tags}
                        onChange={e => setTags(e.target.value)}
                        placeholder="React, Next.js, Tutorial"
                    />
                </div>
                <div>
                    <label className="block text-sm text-muted-foreground mb-2">Content (Markdown supported)</label>
                    <textarea
                        className="w-full h-64 bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary outline-none transition-all font-mono text-sm"
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        placeholder="Write your article here..."
                        required
                    />
                </div>
                <div className="flex justify-end">
                    <button
                        disabled={loading}
                        className="bg-primary text-black font-bold py-3 px-8 rounded-lg hover:bg-primary/90 transition-all transform hover:-translate-y-0.5 disabled:opacity-50"
                    >
                        {loading ? "Submitting..." : "Submit for Review"}
                    </button>
                </div>
            </form>
        </div>
    );
}
