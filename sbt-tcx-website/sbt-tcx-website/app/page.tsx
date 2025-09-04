import Image from 'next/image'
import SocialIcon from '@/components/SocialIcon'

export default function Page() {
  return (
    <section className="py-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Welcome to <span className="text-emerald-400">Sadboiturtles</span> · The Console Xplosion
          </h1>
          <p className="text-gray-300">
            Central hub for streams, VODs, shorts, music, and community events. Catch live vibes, deep-dive videos,
            and everything TCX in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <SocialIcon href="https://twitch.tv/sadboiturtles" label="Watch on Twitch" />
            <SocialIcon href="https://youtube.com/@sadboiturtles" label="Watch on YouTube" />
            <SocialIcon href="https://bsky.app/profile/consolexplosion" label="Follow on BlueSky" />
          </div>
        </div>
        <div className="card">
          <Image
            src="https://static-cdn.jtvnw.net/jtv_user_pictures/placeholder-profile_image-70a2a460-300x300.png"
            alt="Sadboiturtles / TCX"
            width={600}
            height={400}
            className="rounded-xl w-full h-auto object-cover"
          />
          <p className="mt-4 text-sm text-gray-400">
            Swap the image with your branding (replace <code>public/og.png</code> & update <code>lib/seo.ts</code>).
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {[
          { title: 'Live Schedule', desc: 'Weekly streams, collabs, charity events.', href: '/about' },
          { title: 'All Links', desc: 'Socials, merch, contact, and more.', href: '/links' },
          { title: 'About', desc: 'Who we are & what we do.', href: '/about' },
        ].map((c) => (
          <a key={c.title} href={c.href} className="card hover:ring-1 hover:ring-emerald-400/40 transition">
            <h3 className="text-xl font-semibold">{c.title}</h3>
            <p className="text-gray-400 mt-2">{c.desc}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
