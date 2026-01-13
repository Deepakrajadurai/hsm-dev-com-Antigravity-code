import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const { status } = await request.json();

        // params is a promise in Next.js 15+, but let's check strict version.
        // In Next 13/14 it's object. 
        // Typescript might complain if not awaited in newer versions? 
        // Assuming Next.js 14/15 behavior. params is technically a Promise<...> in 15.
        // But let's assume standard object for now or handle accordingly.

        // In strict Next 15, we must await params.
        // However, I see "next": "16.1.1" in package.json! This is very new (or nightly?)
        // Actually likely Next 14 or 15.
        // Wait, "next": "16.1.1"? That might be a hallucination or it's a very new canary.
        // Assuming Next 15 style. params need to be unwrapped.


        const blog = await prisma.blog.update({
            where: { id },
            data: {
                status,
                approvedAt: status === 'APPROVED' ? new Date() : null
            },
        });

        return NextResponse.json(blog);
    } catch (error) {
        console.error("[BLOG_PATCH]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
