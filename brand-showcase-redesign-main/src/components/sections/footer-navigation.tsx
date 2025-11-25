import Image from 'next/image';
import Link from 'next/link';

const navLinks = [
  { name: 'Home', href: '/', active: false },
  { name: 'OKA', href: '/', active: true },
  { name: 'Our Story', href: '/about-1', active: false },
  { name: 'Tips for you', href: '/blog', active: false },
  { name: 'Contact', href: '/', active: false },
];

export default function FooterNavigation() {
  return (
    <section className="bg-background border-t border-b border-border">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col text-center md:text-left md:flex-row justify-between items-center gap-8 md:gap-16">
          <Link href="/" className="flex flex-col sm:flex-row items-center gap-4 group">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/images/bf0da7_c50b76b7453a4452a2dd684aa6d82e8e_mv2-1.png"
              alt="LSV Logo"
              width={129}
              height={49}
            />
            <span
              className="font-light text-xl text-foreground transition-opacity group-hover:opacity-90 mt-2 sm:mt-0"
              style={{ letterSpacing: '0.05em' }}
            >
              LSV Industry
            </span>
          </Link>

          <nav>
            <ul className="flex flex-col md:flex-row items-center gap-y-6 md:gap-x-10">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`font-light text-base text-foreground transition-opacity hover:opacity-90 whitespace-nowrap
                      ${link.active ? 'bg-accent px-6 py-4' : 'px-1'}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}