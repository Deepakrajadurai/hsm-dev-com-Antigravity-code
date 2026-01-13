import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'ADMIN') {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const body = await req.json();
        const { title, description, date, type } = body;

        if (!title || !date || !type) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        const event = await prisma.event.create({
            data: {
                title,
                description: description || "",
                eventDate: new Date(date),
                eventType: type,
                createdBy: session.user.id
            }
        });
        return NextResponse.json(event);
    } catch (e) {
        console.error(e);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
