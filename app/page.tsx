'use client';

import Image from 'next/image';

export default function Page() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur border-b border-ink/10">
        <nav className="mx-auto max-w-7xl px-6 h-14 flex items-center justify-between">
          <span className="text-xl text-brand font-semibold">Dana Point Disco</span>
          <ul className="hidden md:flex gap-8 text-sm">
            <li><a href="#home" className="hover:opacity-70">Home</a></li>
            <li><a href="#packages" className="hover:opacity-70">Packages</a></li>
            <li><a href="#silent-disco" className="hover:opacity-70">What’s a Silent Disco?</a></li>
            <li><a href="#quote" className="hover:opacity-70">Request a Quote</a></li>
            <li><a href="#about" className="hover:opacity-70">About Us</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="relative min-h-[560px] md:min-h-[640px] lg:min-h-[720px]">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-8 items-center px-6 pt-12 md:pt-20 pb-16 relative z-10">
          <div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-tight font-semibold">
              Silent Disco<br/>Rentals in<br/>Orange County &<br/>North SD
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink/70">
              Put on the headset and transform into a magical world of disco &amp; connection!
            </p>
            <div className="mt-6 flex gap-6">
              <a href="#quote" className="btn-primary">Get a Free Quote</a>
              <a href="#packages" className="btn-link">See Packages ↓</a>
            </div>
          </div>
        </div>

        <Image
          src="/images/hero-ribbon-ball.png"
          alt="Retro ribbon and disco ball"
          width={1600}
          height={1100}
          priority
          className="pointer-events-none select-none absolute right-0 top-[-10px] h-auto w-[clamp(680px,42vw,980px)]"
        />
      </section>

      <section id="events" className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1fr,520px] gap-10 items-center">
          <div>
            <h2 className="text-4xl font-semibold mb-4">Perfect for…</h2>
            <ul className="list-disc list-inside space-y-2 text-ink/80">
              <li>Beach bonfires &amp; sunset hangs</li>
              <li>Weddings &amp; after-parties</li>
              <li>Backyard birthdays &amp; block parties</li>
              <li>Corporate events &amp; team socials</li>
              <li>Community nights &amp; school dances</li>
            </ul>
          </div>
          <div className="relative">
            <Image src="/images/vw-daisy.jpg" alt="Retro VW with daisies" width={1040} height={480} className="w-full h-auto rounded-3xl shadow-soft"/>
          </div>
        </div>
      </section>

      <section id="packages" className="py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-4xl font-semibold mb-10">Our Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card"><div className="card-title">Pickup</div><p className="card-body">Grab-and-go headphones kit with simple instructions.</p></div>
            <div className="card"><div className="card-title">Helper</div><p className="card-body">Delivery + live walkthrough for your guests, on-site assistance for your event.</p></div>
            <div className="card"><div className="card-title">Pro</div><p className="card-body">Full setup, live mixing, and crowd energy—handled by us.</p></div>
          </div>
        </div>
      </section>

      <section id="silent-disco" className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-semibold mb-6">What’s a Silent Disco?</h2>
            <p className="mb-4 text-ink/80">
              A silent disco is a party where the music plays through wireless headphones instead of speakers,
              so everyone near you can keep the good vibes without the noise complaints.
            </p>
            <p className="text-ink/80">
              Each headset has its own volume control and lets you switch between three channels full of custom tunes.
              It’s interactive, playful, and weirdly magical.
            </p>
          </div>
          <div className="lg:order-first">
            <div className="rounded-3xl bg-cream shadow-soft overflow-hidden">
              <img src="/images/sunset.jpg" alt="Sun over the water" className="block w-full h-auto"/>
            </div>
          </div>
        </div>
      </section>

      <section id="quote" className="py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-4xl font-semibold mb-6">Request a Quote</h2>
          <form className="grid gap-4">
            <input className="input" placeholder="Your name"/>
            <input className="input" type="email" placeholder="Email"/>
            <input className="input" placeholder="Event date"/>
            <textarea className="input min-h-[120px]" placeholder="Tell us about your event…"/>
            <button className="btn-primary w-fit">Submit</button>
          </form>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr,1fr] gap-10 items-start">
          <div>
            <h2 className="text-4xl font-semibold mb-6">About Us</h2>
            <div className="prose prose-stone max-w-none">
              <p>Hey there! I’m Garrett, and I started Dana Point Disco because I love this community and the way it fosters connection. The first time I experienced a silent disco was at my Senior Grad Night at Disneyland. I wandered into Cars Land, slipped on a headset, and suddenly I was transported — dancing with friends and total strangers, carefree and completely immersed in the music and ambiance. That feeling stuck with me, and I thought: what better place than here in Dana Point to bring that magic to life?</p>
              <p>Today I get to share that joy through Dana Point Disco. I’m married to my wonderful wife, Jenna, and when I’m not helping people throw unforgettable parties, I’m at home with our two cats, out surfing, or helping out at our local church. For me, silent disco isn’t just about music, it’s about creating moments of connection, laughter, and memories you’ll never forget.</p>
            </div>
          </div>
          <div className="rounded-3xl border border-ink/10 bg-cream shadow-soft overflow-hidden">
            <Image src="/images/hero-ribbon-ball.png" alt="" width={1400} height={900} className="w-full h-auto"/>
          </div>
        </div>
      </section>

      <footer className="py-10 border-t border-ink/10 text-sm text-ink/60">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Dana Point Disco</span>
          <div className="flex gap-6">
            <a href="#events" className="hover:opacity-70">Events</a>
            <a href="#quote" className="hover:opacity-70">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
