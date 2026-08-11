import { NextResponse } from 'next/server';
import { menu } from '@/lib/menu';
export const revalidate=3600;
export async function GET(){ return NextResponse.json({updated:'2026-08-11',currency:'USD',status:'planning-v1',items:menu}); }
