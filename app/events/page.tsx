import { EventCard } from '@/components/EventCard';

export default async function EventsPage() {
    const events = [
        {
            title: "Full Stack Masterclass",
            date: new Date("2024-11-15"),
            type: "Workshop",
            description: "Deep dive into Next.js 14, Server Actions, and advanced patterns."
        },
        {
            title: "HSM Winter Hackathon",
            date: new Date("2024-12-01"),
            type: "Hackathon",
            description: "Non-stop 48h coding marathon. Build the future of developer tools."
        },
        {
            title: "AI & LLMs for Devs",
            date: new Date("2024-12-10"),
            type: "Meetup",
            description: "Understanding how to integrate LLMs into your operational workflow."
        },
        {
            title: "System Design Meetup",
            date: new Date("2024-11-20"),
            type: "Meetup",
            description: "Discussing scalable architectures with engineers from top tech companies."
        },
        {
            title: "Open Source Contribution Day",
            date: new Date("2024-11-25"),
            type: "Hackathon",
            description: "Contribute to major open source projects with guidance from maintainers."
        },
        {
            title: "Rust for Web Developers",
            date: new Date("2024-12-05"),
            type: "Workshop",
            description: "Introduction to Rust programming language for web development."
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-2">Events</h1>
                    <p className="text-muted-foreground">Discover and join upcoming developer events.</p>
                </div>
                <button className="glass bg-primary/10 hover:bg-primary hover:text-black text-primary font-semibold py-2 px-6 rounded-lg transition-colors border border-primary/20">
                    Create Event
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((e, i) => <EventCard key={i} {...e} />)}
            </div>
        </div>
    );
}
