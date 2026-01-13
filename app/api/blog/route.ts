import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) return new NextResponse("Unauthorized", { status: 401 });

    try {
        const body = await req.json();
        const { title, content, tags } = body;

        if (!title || !content) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        const blog = await prisma.blog.create({
            data: {
                title,
                content,
                tags,
                authorId: session.user.id,
                status: "PENDING"
            }
        });
        return NextResponse.json(blog);
    } catch (e) {
        console.error(e);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
