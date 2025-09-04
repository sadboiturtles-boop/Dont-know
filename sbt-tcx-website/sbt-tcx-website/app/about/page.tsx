export const metadata = { title: 'About — SBT · TCX' }

export default function AboutPage() {
  return (
    <section className="py-12 prose prose-invert max-w-none">
      <h1>About</h1>
      <p>
        <strong>Sadboiturtles</strong> is a Canadian indigenous gamer & creator, building the
        <strong> The Console Xplosion (TCX)</strong> community around horror, co‑op, and indie games. This site
        centralizes streams, videos, music projects, and collabs.
      </p>
      <h2>What You&apos;ll Find</h2>
      <ul>
        <li>Live streams, VODs, and highlight reels</li>
        <li>Event schedules and community projects</li>
        <li>Music drops and behind‑the‑scenes posts</li>
      </ul>
      <p className="opacity-80 text-sm">Edit this copy in <code>app/about/page.tsx</code>.</p>
    </section>
  )
}
