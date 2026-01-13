import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
    const blogs = await prisma.blog.findMany({
        where: { status: 'APPROVED' },
        orderBy: { approvedAt: 'desc' },
        include: { author: { select: { name: true, email: true } } }
    });

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-bold text-white">Blog</h1>
                <Link href="/blog/create" className="text-sm border border-primary/20 bg-primary/10 text-primary px-4 py-2 rounded-lg hover:bg-primary hover:text-black transition-colors">
                    Submit Article
                </Link>
            </div>

            <div className="space-y-8">
                {blogs.length === 0 ? (
                    <p className="text-muted-foreground text-center py-12">No blogs published yet. Be the first to submit!</p>
                ) : (
                    blogs.map(blog => (
                        <article key={blog.id} className="glass-card p-8 group cursor-pointer hover:border-primary/30 transition-all">
                            <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                                {blog.tags && (
                                    <>
                                        <span className="bg-primary/10 text-primary px-2 py-1 rounded">{blog.tags.split(',')[0]}</span>
                                        <span>•</span>
                                    </>
                                )}
                                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                                <span>•</span>
                                <span>By {blog.author.name || blog.author.email}</span>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{blog.title}</h2>
                            <p className="text-muted-foreground mb-6 line-clamp-2">
                                {blog.content.substring(0, 200)}...
                            </p>
                            <span className="text-sm text-primary font-medium group-hover:underline">Read full article →</span>
                        </article>
                    ))
                )}
            </div>
        </div>
    )
}
