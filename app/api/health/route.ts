import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({ok:true,brand:'N&J Sushi & Steak',service:'web'}); }
