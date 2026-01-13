import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== "ADMIN") {
        redirect("/");
    }

    const pendingBlogs = await prisma.blog.findMany({
        where: { status: "PENDING" },
        include: { author: { select: { name: true, email: true } } },
        orderBy: { createdAt: "desc" },
    });

    const events = await prisma.event.findMany({
        orderBy: { eventDate: "asc" },
    });

    // Serialize dates to pass to client component
    const serializedBlogs = pendingBlogs.map(b => ({
        ...b,
        createdAt: b.createdAt.toISOString(),
    }));

    const serializedEvents = events.map(e => ({
        id: e.id,
        title: e.title,
        date: e.eventDate.toISOString(),
        type: e.eventType
    }));

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground mb-8">Manage content and community.</p>

            <AdminDashboard blogs={serializedBlogs} events={serializedEvents} />
        </div>
    );
}
