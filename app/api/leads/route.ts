import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 15;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const current = rateLimitMap.get(key);
  if (!current || now > current.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  current.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

export async function POST(req: NextRequest) {
  const clientKey = getClientKey(req);
  if (!checkRateLimit(clientKey)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes before submitting again.' },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ error: 'Invalid inquiry payload.' }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Malformed JSON body.' }, { status: 400 });
  }

  const leadType = body.leadType === 'realtor' ? 'realtor' : 'buyer';
  const name = sanitizeText(body.name, 120);
  const phone = sanitizeText(body.phone, 24);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const sector = sanitizeText(body.sector, 100);
  const interest = sanitizeText(body.interest, 120);
  const budget = sanitizeText(body.budget, 60);
  const bhkConfiguration = sanitizeText(body.bhkConfiguration, 60);
  const buyingTimeline = sanitizeText(body.buyingTimeline, 60);
  const propertyTitle = sanitizeText(body.propertyTitle, 180);
  const agencyName = sanitizeText(body.agencyName, 140);
  const reraLicense = sanitizeText(body.reraLicense, 60);
  const notes = sanitizeText(body.notes, 1000);
  const sourcePage = sanitizeText(body.sourcePage, 120);

  if (name.length < 2) {
    return NextResponse.json({ error: 'Please provide your full name.' }, { status: 400 });
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    return NextResponse.json(
      { error: 'Please enter a valid 10-digit mobile number.' },
      { status: 400 }
    );
  }

  const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if ((leadType === 'realtor' && !hasValidEmail) || (email.length > 0 && !hasValidEmail)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }

  if (leadType === 'realtor' && agencyName.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your brokerage or agency name.' },
      { status: 400 }
    );
  }

  const referenceId = `NE-${leadType === 'realtor' ? 'PRT' : 'BUY'}-${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  // Validated lead record ready for CRM / webhook dispatch
  const verifiedLead = {
    referenceId,
    leadType,
    sector: sector || 'Noida',
    interest: interest || 'General Inquiry',
    budget: budget || undefined,
    bhkConfiguration: bhkConfiguration || undefined,
    buyingTimeline: buyingTimeline || undefined,
    propertyTitle: propertyTitle || undefined,
    hasReraLicense: Boolean(reraLicense),
    sourcePage: sourcePage || 'direct',
    notesLength: notes.length,
    receivedAt: new Date().toISOString(),
  };

  return NextResponse.json(
    {
      ok: true,
      referenceId: verifiedLead.referenceId,
      receivedAt: verifiedLead.receivedAt,
    },
    { status: 201 }
  );
}
