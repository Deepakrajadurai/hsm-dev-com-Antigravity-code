export default function CommunityPage() {
    return (
        <div className="max-w-5xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-white mb-8">Community Discussions</h1>

            <div className="grid gap-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className="glass-card p-6 flex items-start gap-4 hover:border-primary/30 transition-colors cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex-shrink-0" />
                        <div>
                            <h3 className="text-lg font-semibold text-white">How to optimize Next.js 14 SSR performance?</h3>
                            <p className="text-sm text-muted-foreground mt-1">Started by <span className="text-primary">DevUser{i}</span> • 2 hours ago</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
