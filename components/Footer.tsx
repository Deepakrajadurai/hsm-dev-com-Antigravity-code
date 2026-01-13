import Link from 'next/link';
import { Github, Twitter, Linkedin, Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-background/50 backdrop-blur-sm mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-white">HSM.Dev</h3>
                        <p className="text-sm text-muted-foreground">
                            Empowering next-gen developers to create, connect, and innovate.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Community</h4>
                        <ul className="space-y-2">
                            <li><Link href="/events" className="text-sm text-muted-foreground hover:text-primary transition-colors">Events</Link></li>
                            <li><Link href="/community" className="text-sm text-muted-foreground hover:text-primary transition-colors">Discussions</Link></li>
                            <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h4>
                        <ul className="space-y-2">
                            <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary transition-colors">Documentation</Link></li>
                            <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary transition-colors">API References</Link></li>
                            <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary transition-colors">Study Guides</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Connect</h4>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="h-5 w-5" /></Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></Link>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} HSM Developer Community. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-2 mt-4 md:mt-0 text-sm text-muted-foreground">
                        <span>Made with</span>
                        <Heart className="h-4 w-4 text-red-500 fill-red-500" />
                        <span>by the Community</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
