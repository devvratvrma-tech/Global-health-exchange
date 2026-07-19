import { NextResponse } from 'next/server';
import { mockGlobalData, getAggregatedData } from '@/data/mock';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  if (type === 'aggregated') {
    return NextResponse.json(getAggregatedData());
  }

  return NextResponse.json(mockGlobalData);
}
