// Executor validation for Roblox

const ALLOWED_USER_AGENTS = [
  'roblox',
  'synapse',
  'krnl',
  'fluxus',
  'delta',
  'executor',
  'script-executor',
  'celery',
  'wave',
  'arceus',
  'oxygen',
  'darkness',
  'skisploit',
  'sentinel',
  'protosmasher',
  'elevate',
  'kiwi',
  'shadow',
  'jjsploit',
];

export function isRobloxExecutor(userAgent: string | null, customHeader: string | null): boolean {
  if (!userAgent && !customHeader) {
    return false;
  }

  const ua = userAgent?.toLowerCase() || '';
  
  // Check for custom header
  if (customHeader === 'true') {
    return true;
  }

  // Check User-Agent against allowed list
  const validUA = ALLOWED_USER_AGENTS.some((agent) => ua.includes(agent));
  
  return validUA;
}

export function getClientIp(request: Request): string {
  // Try various headers for IP
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const cfIp = request.headers.get('cf-connecting-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIp) {
    return realIp;
  }
  
  if (cfIp) {
    return cfIp;
  }
  
  return 'unknown';
}
