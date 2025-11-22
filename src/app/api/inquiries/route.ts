import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(5),
  message: z.string().min(10),
  locale: z.string().optional(),
});

const quoteSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  company: z.string().optional(),
  services: z.array(z.string()).min(1),
  budgetRange: z.string().min(1),
  timeline: z.string().optional(),
  message: z.string().min(20),
  locale: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type } = body;

    if (type === "contact") {
      const validatedData = contactSchema.parse(body);

      // In production, you would save to database:
      // const inquiry = await prisma.inquiry.create({
      //   data: {
      //     type: "CONTACT",
      //     ...validatedData,
      //   },
      // });

      console.log("Contact inquiry received:", validatedData);

      return NextResponse.json(
        {
          success: true,
          message: "Contact form submitted successfully",
          data: { id: Date.now().toString() },
        },
        { status: 201 }
      );
    }

    if (type === "quote") {
      const validatedData = quoteSchema.parse(body);

      // In production, you would save to database:
      // const inquiry = await prisma.inquiry.create({
      //   data: {
      //     type: "QUOTE",
      //     ...validatedData,
      //     services: validatedData.services,
      //   },
      // });

      console.log("Quote request received:", validatedData);

      return NextResponse.json(
        {
          success: true,
          message: "Quote request submitted successfully",
          data: { id: Date.now().toString() },
        },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Invalid inquiry type" },
      { status: 400 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Validation error", details: error.issues },
        { status: 400 }
      );
    }

    console.error("Error processing inquiry:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  // This would require authentication in production
  // const inquiries = await prisma.inquiry.findMany({
  //   orderBy: { createdAt: "desc" },
  // });

  return NextResponse.json({
    success: true,
    data: [],
    message: "Inquiries endpoint - requires authentication",
  });
}
