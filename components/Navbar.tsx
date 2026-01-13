"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, ChevronRight, User, LogOut, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSession, signOut } from "next-auth/react";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Events", href: "/events" },
    { name: "Resources", href: "/resources" },
    { name: "Community", href: "/community" },
    { name: "Blog", href: "/blog" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { data: session } = useSession();

    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/60 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <Code2 className="h-6 w-6 text-primary" />
                        </div>
                        <span className="font-bold text-xl tracking-tight">HSM<span className="text-primary">.Dev</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary relative group",
                                    pathname === item.href ? "text-primary" : "text-muted-foreground"
                                )}
                            >
                                {item.name}
                                {pathname === item.href && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute -bottom-[21px] left-0 right-0 h-[2px] bg-primary"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                        {session?.user.role === 'ADMIN' && (
                            <Link href="/admin" className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors flex items-center gap-1">
                                <Shield size={14} /> Admin
                            </Link>
                        )}
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        {session ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-muted-foreground flex items-center gap-2">
                                    <User size={16} /> {session.user.name || session.user.email}
                                </span>
                                <button
                                    onClick={() => signOut()}
                                    className="text-sm font-medium text-muted-foreground hover:text-white transition-colors flex items-center gap-1"
                                >
                                    <LogOut size={16} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link
                                    href="/auth/login"
                                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/auth/register"
                                    className="group relative px-4 py-2 text-sm font-semibold rounded-lg bg-primary text-background hover:bg-primary/90 transition-all overflow-hidden"
                                >
                                    <span className="relative z-10 flex items-center">
                                        Join Now <ChevronRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-b border-white/10 bg-background/95 backdrop-blur-xl"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "block text-base font-medium transition-colors hover:text-primary",
                                        pathname === item.href ? "text-primary" : "text-muted-foreground"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            {session?.user.role === 'ADMIN' && (
                                <Link
                                    href="/admin"
                                    onClick={() => setIsOpen(false)}
                                    className="block text-base font-medium transition-colors hover:text-red-400 text-muted-foreground"
                                >
                                    Admin Dashboard
                                </Link>
                            )}
                            <div className="pt-4 flex flex-col space-y-3">
                                {session ? (
                                    <button
                                        onClick={() => signOut()}
                                        className="w-full text-center py-2 text-sm font-medium text-muted-foreground hover:text-primary border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
                                    >
                                        Log Out
                                    </button>
                                ) : (
                                    <>
                                        <Link
                                            href="/auth/login"
                                            onClick={() => setIsOpen(false)}
                                            className="w-full text-center py-2 text-sm font-medium text-muted-foreground hover:text-primary border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href="/auth/register"
                                            onClick={() => setIsOpen(false)}
                                            className="w-full text-center py-2 text-sm font-semibold rounded-lg bg-primary text-background hover:bg-primary/90 transition-all"
                                        >
                                            Join Community
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
