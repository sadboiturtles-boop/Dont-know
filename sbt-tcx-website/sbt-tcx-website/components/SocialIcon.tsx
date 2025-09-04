import Link from 'next/link';

type Props = {
  href: string;
  label: string;
};

export default function SocialIcon({ href, label }: Props) {
  return (
    <Link href={href} className="btn" target="_blank" rel="noopener noreferrer">
      <span aria-hidden>↗</span>
      <span>{label}</span>
    </Link>
  );
}
