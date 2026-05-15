'use client';
import { useEffect } from 'react';
import { io } from 'socket.io-client';
export default function Play({params}:{params:{code:string}}){useEffect(()=>{const s=io();s.emit('room:rejoin',{code:params.code,playerId:localStorage.getItem(`pp:player:${params.code}`)});return()=>s.close();},[params.code]);return <main className='p-8'><h1 className='text-4xl'>Controller {params.code}</h1></main>}
