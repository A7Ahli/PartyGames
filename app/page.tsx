import Link from 'next/link';

const cards = [
  { href: '/create', title: 'Host a Match', subtitle: 'Launch in 10 seconds' },
  { href: '/join', title: 'Join from Phone', subtitle: '4-digit code only' },
  { href: '/tv', title: 'Pair TV Screen', subtitle: 'Enter TV-XXXX code' }
];

export default function Home() {
  return (
    <main className='min-h-screen bg-ink p-6 md:p-12'>
      <section className='mx-auto max-w-6xl'>
        <p className='inline-block rounded-full border border-lime/60 px-4 py-1 font-mono text-sm text-lime'>ARCADE NOIR</p>
        <h1 className='mt-4 font-display text-6xl md:text-8xl text-white'>PartyPlay</h1>
        <p className='mt-4 max-w-2xl text-lg text-white/80'>The TV is the stage. Phones are private controllers. Draw & Guess and Mafia built for couch multiplayer.</p>
        <div className='mt-10 grid gap-4 md:grid-cols-3'>
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className='arcade-card block transition-transform hover:-translate-y-1'>
              <h2 className='text-2xl font-bold text-lime'>{card.title}</h2>
              <p className='mt-2 text-white/80'>{card.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
