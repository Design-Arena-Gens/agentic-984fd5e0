import { NextResponse } from 'next/server';
import { saveSubmission } from '@/lib/db';
import { storeImageTemp } from '@/lib/upload';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const fullName = String(formData.get('fullName') || '').trim();
    const dob = String(formData.get('dob') || '').trim();
    const gender = String(formData.get('gender') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const leftPalm = formData.get('leftPalm');
    const rightPalm = formData.get('rightPalm');

    if (!fullName || !dob || !gender || !email || !(leftPalm instanceof File) || !(rightPalm instanceof File)) {
      return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
    }

    const [leftUrl, rightUrl] = await Promise.all([
      storeImageTemp(leftPalm as File),
      storeImageTemp(rightPalm as File),
    ]);

    await saveSubmission({ fullName, dob, gender, email, leftPalmUrl: leftUrl, rightPalmUrl: rightUrl });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
