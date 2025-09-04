export const metadata = { title: 'Links — SBT · TCX' }

const links = [
  { label: 'Twitch', href: 'https://twitch.tv/sadboiturtles' },
  { label: 'YouTube', href: 'https://youtube.com/@sadboiturtles' },
  { label: 'TikTok', href: 'https://tiktok.com/@sadboiturtles' },
  { label: 'BlueSky', href: 'https://bsky.app/profile/consolexplosion' },
  { label: 'Instagram', href: 'https://instagram.com/sadboiturtles' },
  { label: 'Twitter/X', href: 'https://x.com/consolexplosion' },
  { label: 'SoundCloud', href: 'https://soundcloud.com/' },
  { label: 'Merch', href: '#' },
  { label: 'Business Contact', href: 'mailto:example@email.com' },
];

export default function LinksPage() {
  return (
    <section className="py-12">
      <h1 className="text-3xl font-bold">All Links</h1>
      <p className="text-gray-400 mt-2">Update these in <code>app/links/page.tsx</code>.</p>
      <ul className="grid md:grid-cols-2 gap-4 mt-6">
        {links.map((l) => (
          <li key={l.href}>
            <a className="btn w-full justify-between" href={l.href} target="_blank" rel="noopener noreferrer">
              <span>{l.label}</span><span>↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
