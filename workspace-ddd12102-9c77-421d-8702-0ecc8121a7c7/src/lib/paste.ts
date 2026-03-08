import { db } from '@/lib/db';

// Generate a random ID (similar to nanoid)
export function generateId(length: number = 8): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Generate unique ID that doesn't exist in database
export async function generateUniqueId(): Promise<string> {
  let id = generateId(8);
  let exists = await db.paste.findUnique({ where: { id } });
  
  // Keep generating until we find a unique ID
  while (exists) {
    id = generateId(8);
    exists = await db.paste.findUnique({ where: { id } });
  }
  
  return id;
}

export interface CreatePasteData {
  title?: string;
  content: string;
  expiresIn?: number; // Expiration in hours
}

export async function createPaste(data: CreatePasteData) {
  const id = await generateUniqueId();
  
  const expiresAt = data.expiresIn 
    ? new Date(Date.now() + data.expiresIn * 60 * 60 * 1000)
    : undefined;

  const paste = await db.paste.create({
    data: {
      id,
      title: data.title || 'Untitled',
      content: data.content,
      expiresAt,
    },
  });

  return paste;
}

export async function getPaste(id: string) {
  const paste = await db.paste.findUnique({
    where: { id },
  });

  if (!paste) {
    return null;
  }

  // Check if expired
  if (paste.expiresAt && new Date() > paste.expiresAt) {
    await db.paste.delete({ where: { id } });
    return null;
  }

  return paste;
}

export async function incrementViews(id: string) {
  await db.paste.update({
    where: { id },
    data: { views: { increment: 1 } },
  });
}
