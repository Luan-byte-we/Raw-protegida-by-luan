import { NextRequest, NextResponse } from 'next/server';
import { createPaste } from '@/lib/paste';
import { rateLimit } from '@/lib/rateLimit';
import { getClientIp } from '@/lib/protections';

export async function POST(request: NextRequest) {
  try {
    // Rate limit check
    const ip = getClientIp(request);
    const rateResult = rateLimit(`create:${ip}`, 20, 60000);

    if (!rateResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': rateResult.limit.toString(),
            'X-RateLimit-Remaining': rateResult.remaining.toString(),
            'X-RateLimit-Reset': rateResult.reset.toString(),
          }
        }
      );
    }

    const body = await request.json();
    
    // Validate input
    const { title, content, expiresIn } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      );
    }

    if (content.length > 500000) {
      return NextResponse.json(
        { error: 'Content too long (max 500KB)' },
        { status: 400 }
      );
    }

    // Create paste
    const paste = await createPaste({
      title,
      content,
      expiresIn: expiresIn ? parseInt(expiresIn) : undefined,
    });

    return NextResponse.json({
      success: true,
      id: paste.id,
      url: `/p/${paste.id}`,
      rawUrl: `/api/raw/${paste.id}`,
    });
  } catch (error) {
    console.error('Error creating paste:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
