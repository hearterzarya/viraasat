import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const reviewSchema = z.object({
  customerName: z.string().min(2),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = reviewSchema.parse(body)

    await prisma.testimonial.create({
      data: {
        customerName: data.customerName,
        rating: data.rating,
        comment: data.comment,
        isApproved: false,
      },
    })

    return NextResponse.json({ success: true }, { status: 201 })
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
