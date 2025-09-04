export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="container py-8 text-sm text-gray-400 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Sadboiturtles · The Console Xplosion</p>
        <p className="opacity-80">Built with Next.js + Tailwind</p>
      </div>
    </footer>
  );
}
