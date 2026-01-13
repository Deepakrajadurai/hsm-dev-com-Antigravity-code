"use client";

import { useState } from "react";
import { Check, X, Calendar, FileText } from "lucide-react";
import { motion } from "framer-motion";

interface Blog {
    id: string;
    title: string;
    content: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    author: {
        name: string | null;
        email: string;
    };
    createdAt: string;
}

interface Event {
    id: string;
    title: string;
    date: string;
    type: string;
}

interface AdminDashboardProps {
    blogs: Blog[];
    events: Event[];
}

export function AdminDashboard({ blogs, events }: AdminDashboardProps) {
    const [activeTab, setActiveTab] = useState<"blogs" | "events">("blogs");

    return (
        <div>
            <div className="flex space-x-4 mb-8">
                <button
                    onClick={() => setActiveTab("blogs")}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === "blogs"
                        ? "bg-primary text-black"
                        : "bg-white/5 text-muted-foreground hover:bg-white/10"
                        }`}
                >
                    Review Blogs ({blogs.length})
                </button>
                <button
                    onClick={() => setActiveTab("events")}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === "events"
                        ? "bg-primary text-black"
                        : "bg-white/5 text-muted-foreground hover:bg-white/10"
                        }`}
                >
                    Manage Events
                </button>
            </div>

            <div className="space-y-6">
                {activeTab === "blogs" && (
                    <div className="space-y-4">
                        {blogs.length === 0 ? (
                            <p className="text-muted-foreground">No pending blogs to review.</p>
                        ) : (
                            blogs.map((blog) => (
                                <motion.div
                                    key={blog.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="glass-card p-6 flex flex-col md:flex-row justify-between gap-4"
                                >
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2">{blog.title}</h3>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            By {blog.author.name || blog.author.email} • {new Date(blog.createdAt).toLocaleDateString()}
                                        </p>
                                        <div className="prose prose-invert max-w-none line-clamp-3 text-sm text-gray-400">
                                            {blog.content}
                                        </div>
                                    </div>
                                    <div className="flex flex-row md:flex-col gap-2 justify-center min-w-[120px]">
                                        <button className="flex items-center justify-center gap-2 bg-green-500/10 text-green-500 border border-green-500/20 px-4 py-2 rounded-lg hover:bg-green-500/20 transition-colors">
                                            <Check className="w-4 h-4" /> Approve
                                        </button>
                                        <button className="flex items-center justify-center gap-2 bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-lg hover:bg-red-500/20 transition-colors">
                                            <X className="w-4 h-4" /> Reject
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                )}

                {activeTab === "events" && (
                    <div className="bg-white/5 rounded-xl p-8 text-center border border-white/10">
                        <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">Event Management</h3>
                        <p className="text-muted-foreground mb-6">Create and manage community events.</p>
                        <button className="bg-primary text-black font-bold py-2 px-6 rounded-lg hover:bg-primary/90 transition-colors">
                            Create New Event
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
