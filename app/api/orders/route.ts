import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const orderSchema = z.object({
  customerName: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional(),
  items: z.array(z.any()),
  totalAmount: z.number(),
  notes: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = orderSchema.parse(body)

    await prisma.orderRequest.create({
      data: {
        customerName: data.customerName,
        phone: data.phone,
        email: data.email,
        items: data.items,
        totalAmount: data.totalAmount,
        notes: data.notes,
        status: "new",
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
