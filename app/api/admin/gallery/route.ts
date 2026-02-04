import { NextResponse } from "next/server"
import { requireAdmin } from "@/lib/auth-helpers"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const gallerySchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().url(),
  order: z.number().default(0),
  isActive: z.boolean().default(true),
})

export async function POST(request: Request) {
  try {
    await requireAdmin()
    const body = await request.json()
    const data = gallerySchema.parse(body)

    const image = await prisma.galleryImage.create({
      data,
    })

    return NextResponse.json(image, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.errors },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
