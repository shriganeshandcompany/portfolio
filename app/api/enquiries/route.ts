import { NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validation/enquiry';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = enquirySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
          message: 'Invalid submission. Please check the highlighted fields.',
        },
        { status: 400 }
      );
    }

    const referenceId = `SGC-ENQ-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;

    // In production, persist to PostgreSQL via Prisma/Drizzle and notify shriganeshandcompany.337@gmail.com
    return NextResponse.json({
      success: true,
      referenceId,
      message: 'Enquiry received successfully. Our team will contact you shortly.',
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'A temporary server error occurred. Please try again or call us directly.',
      },
      { status: 500 }
    );
  }
}

