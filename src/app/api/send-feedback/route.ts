import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message, rating } = await request.json();

    // Log the feedback data (for development)
    console.log('Feedback received:', { name, email, subject, message, rating });

    // Simulate successful email sending
    return NextResponse.json({ 
      success: true, 
      message: 'Feedback logged successfully' 
    });
  } catch (error) {
    console.error('Error processing feedback:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to process feedback. Please try again.' },
      { status: 500 }
    );
  }
}