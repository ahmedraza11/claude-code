import { NextResponse } from "next/server";
import { z } from "zod";

const subscribeSchema = z.object({
  email: z.string().email(),
  locale: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = subscribeSchema.parse(body);

    // In production, you would:
    // 1. Check if already subscribed
    // 2. Save to database
    // 3. Send confirmation email

    // const existingSubscriber = await prisma.newsletterSubscriber.findUnique({
    //   where: { email: validatedData.email },
    // });

    // if (existingSubscriber) {
    //   if (existingSubscriber.isActive) {
    //     return NextResponse.json(
    //       { success: false, error: "Already subscribed" },
    //       { status: 400 }
    //     );
    //   }
    //   // Reactivate subscription
    //   await prisma.newsletterSubscriber.update({
    //     where: { email: validatedData.email },
    //     data: { isActive: true, unsubscribedAt: null },
    //   });
    // } else {
    //   await prisma.newsletterSubscriber.create({
    //     data: validatedData,
    //   });
    // }

    console.log("Newsletter subscription:", validatedData);

    return NextResponse.json(
      {
        success: true,
        message: "Successfully subscribed to newsletter",
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    console.error("Error subscribing to newsletter:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { email } = z.object({ email: z.string().email() }).parse(body);

    // In production:
    // await prisma.newsletterSubscriber.update({
    //   where: { email },
    //   data: { isActive: false, unsubscribedAt: new Date() },
    // });

    console.log("Newsletter unsubscription:", email);

    return NextResponse.json({
      success: true,
      message: "Successfully unsubscribed from newsletter",
    });
  } catch (error) {
    console.error("Error unsubscribing:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
