'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSocketStore } from '@/lib/socket-store';

export default function TVPairPage(){
  const socket = useSocketStore((s)=>s.connect());
  const router = useRouter();
  const [tvCode,setTvCode] = useState('TV-');
  const [error,setError] = useState('');
  const pair = ()=>socket.emit('tv:pair',{tvCode},(res:any)=>{if(!res?.ok)return setError('Invalid TV code');router.push(`/tv/${tvCode}`);});
  return <main className='p-6'><h1 className='text-4xl font-bold'>Pair TV</h1><div className='mt-5 max-w-md space-y-3'><input className='w-full rounded bg-white/10 p-3 font-mono text-2xl' value={tvCode} onChange={(e)=>setTvCode(e.target.value.toUpperCase())} /><button className='arcade-card' onClick={pair}>Pair Screen</button>{error && <p className='text-red-400'>{error}</p>}</div></main>
}
