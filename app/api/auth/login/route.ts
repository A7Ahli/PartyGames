import { NextResponse } from 'next/server';
export async function POST(){const r=NextResponse.json({ok:true});r.cookies.set('pp_session','demo',{httpOnly:true});return r;}
