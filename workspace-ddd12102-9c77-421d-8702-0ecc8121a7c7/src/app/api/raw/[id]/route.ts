import { NextRequest, NextResponse } from 'next/server';
import { getPaste, incrementViews } from '@/lib/paste';
import { isRobloxExecutor, getClientIp } from '@/lib/protections';
import { rateLimit } from '@/lib/rateLimit';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Rate limit check
    const ip = getClientIp(request);
    const rateResult = rateLimit(`raw:${ip}`, 10, 60000);

    if (!rateResult.success) {
      return new NextResponse('Too Many Requests', {
        status: 429,
        headers: {
          'Content-Type': 'text/plain',
          'X-RateLimit-Limit': rateResult.limit.toString(),
          'X-RateLimit-Remaining': rateResult.remaining.toString(),
          'X-RateLimit-Reset': rateResult.reset.toString(),
        },
      });
    }

    // Validate executor
    const userAgent = request.headers.get('user-agent');
    const customHeader = request.headers.get('x-roblox-executor');

    if (!isRobloxExecutor(userAgent, customHeader)) {
      return new NextResponse(
        '🔒 Access Denied: This content can only be accessed by authorized Roblox executors.\n\n' +
        'If you are using an executor, make sure to include the X-Roblox-Executor: true header.',
        {
          status: 403,
          headers: {
            'Content-Type': 'text/plain',
          },
        }
      );
    }

    // Get paste
    const paste = await getPaste(id);

    if (!paste) {
      return new NextResponse('Paste not found or has expired.', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain',
        },
      });
    }

    // Increment views (async, don't wait)
    incrementViews(id).catch(console.error);

    // Return raw content
    return new NextResponse(paste.content, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error('Error fetching paste:', error);
    return new NextResponse('Internal server error', {
      status: 500,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }
}
