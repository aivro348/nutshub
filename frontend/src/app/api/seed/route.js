import { NextResponse } from 'next/server';
import { seedDatabase } from '@/lib/seed';

export const dynamic = 'force-static';

export async function POST() {

  try {
    const result = await seedDatabase();
    return NextResponse.json({ success: true, message: 'Database seeded successfully', result });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
