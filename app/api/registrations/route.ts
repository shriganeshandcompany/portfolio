import { NextResponse } from 'next/server';
import { candidateSchema } from '@/lib/validation/candidate';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    const rawData = {
      fullName: formData.get('fullName'),
      phone: formData.get('phone'),
      email: formData.get('email') || '',
      city: formData.get('city'),
      preferredIndustry: formData.get('preferredIndustry'),
      roleCategory: formData.get('roleCategory'),
      experience: formData.get('experience'),
      qualification: formData.get('qualification') || '',
      preferredLocation: formData.get('preferredLocation') || '',
      consent: formData.get('consent') === 'true',
    };

    const result = candidateSchema.safeParse(rawData);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
          message: 'Invalid registration details. Please verify your entries.',
        },
        { status: 400 }
      );
    }

    // Optional resume file check
    const resumeFile = formData.get('resume') as File | null;
    if (resumeFile && resumeFile.size > 0) {
      // Validate max 5MB (5 * 1024 * 1024 bytes)
      if (resumeFile.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          {
            success: false,
            errors: { resume: ['Resume size must not exceed 5 MB.'] },
            message: 'Resume size exceeds the 5 MB limit.',
          },
          { status: 400 }
        );
      }

      // Check file extension / mime type
      const isPdf = resumeFile.type === 'application/pdf' || resumeFile.name.toLowerCase().endsWith('.pdf');
      if (!isPdf) {
        return NextResponse.json(
          {
            success: false,
            errors: { resume: ['Only PDF files are supported for resume uploads.'] },
            message: 'Only PDF format is accepted.',
          },
          { status: 400 }
        );
      }
    }

    const referenceId = `SGC-APP-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;

    return NextResponse.json({
      success: true,
      referenceId,
      message: 'Candidate registration submitted successfully. No fee is ever charged for placement.',
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'A temporary error occurred while processing your application. Please try again.',
      },
      { status: 500 }
    );
  }
}

