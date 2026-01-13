import Link from 'next/link';
import { ArrowRight, Code, Users, Terminal, Zap, BookOpen } from 'lucide-react';
import { EventCard } from '@/components/EventCard';

export default function Home() {
  const featuredEvents = [
    {
      title: "Full Stack Masterclass",
      date: "2024-11-15",
      type: "Workshop",
      description: "Deep dive into Next.js 14, Server Actions, and advanced patterns."
    },
    {
      title: "HSM Winter Hackathon",
      date: "2024-12-01",
      type: "Hackathon",
      description: "Non-stop 48h coding marathon. Build the future of developer tools."
    },
    {
      title: "System Design Meetup",
      date: "2024-11-20",
      type: "Meetup",
      description: "Discussing scalable architectures with engineers from top tech companies."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse" />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-primary/20 text-primary text-sm font-medium">
          <Zap className="w-4 h-4" /> The Future of Dev Communities
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          HSM-Developer <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600 text-glow">Community</span>
        </h1>

        <p className="max-w-2xl text-lg text-muted-foreground mb-10 leading-relaxed">
          Create. Connect. Innovate. Join a thriving ecosystem of developers, builders, and visionaries shaping the digital future.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link href="/auth/register" className="glass bg-primary/10 hover:bg-primary text-white hover:text-black font-semibold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 border border-primary/50">
            Join Community <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/events" className="glass hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 border border-white/10">
            Explore Events
          </Link>
        </div>
      </section>

      {/* Funded & Supported By */}
      <section className="py-8 border-b border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-6">Funded & Supported By</p>
          <div className="flex justify-center items-center grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100">
            <img
              src="/images/logos-banner.png"
              alt="Funded by Wort, HS Schmalkalden, EU"
              className="h-16 md:h-24 object-contain"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-white/10">
            <div className="p-4">
              <div className="text-4xl font-bold text-white mb-2">5K+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Members</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-white mb-2">120+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Events</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Resources</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground">Join workshops, hackathons, and meetups.</p>
          </div>
          <Link href="/events" className="text-primary hover:text-white transition-colors flex items-center gap-2">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((event, idx) => (
            <EventCard key={idx} {...event} />
          ))}
        </div>
      </section>

      {/* Resource Library */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-black/40">
        <div className="max-w-7xl mx-auto w-full text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Resource Library</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Access curated documentation, study guides, and project templates to accelerate your learning.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {[
            { title: "Documentation", icon: BookOpen, desc: "Comprehensive guides for latest tech." },
            { title: "Project Templates", icon: Code, desc: "Starters for Next.js, React, and more." },
            { title: "APIs", icon: Terminal, desc: "Public APIs for your side projects." },
            { title: "Study Guides", icon: Users, desc: "Roadmaps for frontend, backend, and AI." },
          ].map((item, i) => (
            <div key={i} className="glass-card p-6 text-center hover:bg-white/10 cursor-pointer group hover:-translate-y-2 transition-transform">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-bottom-right pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to start your journey?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join thousands of developers building the future together.
          </p>
          <Link href="/auth/register" className="inline-block bg-primary text-black font-bold py-4 px-12 rounded-full hover:shadow-[0_0_40px_-10px_rgba(6,182,212,0.6)] transition-all transform hover:-translate-y-1">
            Sign Up For Free
          </Link>
        </div>
      </section>
    </div>
  );
}
