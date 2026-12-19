import { NextResponse } from 'next/server';
import { createPublicClient } from '@/lib/supabase/public';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam protection — silently succeed for bots
    if (typeof body.company_website === 'string' && body.company_website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : null;
    const serviceNeeded =
      typeof body.service_needed === 'string' ? body.service_needed.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : null;
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!serviceNeeded) {
      return NextResponse.json({ error: 'Please select a service.' }, { status: 400 });
    }
    if (message.length < 5) {
      return NextResponse.json(
        { error: 'Please share a short note about your project.' },
        { status: 400 }
      );
    }

    const supabase = createPublicClient();
    if (!supabase) {
      return NextResponse.json(
        { error: 'Database configuration missing. Please contact us on WhatsApp.' },
        { status: 500 }
      );
    }

    const { error } = await supabase.from('leads').insert({
      name: name.slice(0, 120),
      email: email.slice(0, 180),
      phone: phone ? phone.slice(0, 40) : null,
      service_needed: serviceNeeded.slice(0, 120),
      budget: budget ? budget.slice(0, 80) : null,
      message: message.slice(0, 3000),
      status: 'new',
    });

    if (error) {
      return NextResponse.json(
        { error: 'Unable to save inquiry right now. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
