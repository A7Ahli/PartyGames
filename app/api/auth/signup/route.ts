import { NextResponse } from 'next/server';
import { signup } from '@/lib/auth';
export async function POST(req:Request){const {email,password}=await req.json();await signup(email,password);return NextResponse.json({ok:true});}
