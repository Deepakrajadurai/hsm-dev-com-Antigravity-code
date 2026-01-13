export default function ResourcesPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-white mb-6">Resources</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {['Documentation', 'Study Guides', 'APIs', 'Templates'].map((item, i) => (
                    <div key={i} className="glass-card p-6 h-48 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                        <h3 className="text-xl font-semibold text-white">{item}</h3>
                        <p className="text-sm text-muted-foreground mt-2">Browse {item}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
