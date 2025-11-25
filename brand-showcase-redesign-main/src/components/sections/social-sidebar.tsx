import Image from 'next/image';

const socials = [
  {
    href: 'https://web.facebook.com/okacambodia',
    alt: 'Facebook',
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/icons/0fdef751204647a3bbd7eaa2827ed4f9-1.png',
  },
  {
    href: 'https://www.tiktok.com/@okacambodia?is_from_webapp=1&sender_device=pc',
    alt: 'TikTok',
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/icons/11062b_7fc95bac711041dcb9691b6a09192a84_mv2-2.png',
  },
  {
    href: 'https://t.me/okacambodia',
    alt: 'Telegram  ',
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/icons/11062b_d48b7cc7f4244e918f2430aedd61a6c1_mv2-3.png',
  },
  {
    href: null,
    alt: 'Youtube',
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/icons/11062b_30de4e7217e64dfdadc3ea03beea7b94_mv2-4.png',
  },
  {
    href: 'https://www.instagram.com/oka_cambodia/',
    alt: 'Instagram',
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/icons/11062b_ca1d837ce7194421b781ee7384061a8e_mv2-5.png',
  },
  {
    href: 'https://www.linkedin.com/company/wix-com',
    alt: 'LinkedIn',
    iconSrc: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5ab65424-e9db-415a-9cec-aca086e6c907-lsvindustry-com/assets/icons/6ea5b4a88f0b4f91945b40499aa0af00-6.png',
  },
];

const SocialSidebar = () => {
  return (
    <aside className="fixed top-1/2 right-8 -translate-y-1/2 z-40 hidden md:block" aria-label="Social Media Links">
      <ul className="flex flex-col items-center gap-4 py-4" aria-label="Social Bar">
        {socials.map((social) => (
          <li key={social.alt.trim()}>
            {social.href ? (
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.alt.trim()}
                className="block transition-all duration-200 ease-in-out hover:scale-105 hover:opacity-90"
              >
                <Image src={social.iconSrc} alt={social.alt} width={23} height={23} className="w-[23px] h-[23px]" />
              </a>
            ) : (
              <div
                aria-label={social.alt}
                className="transition-all duration-200 ease-in-out hover:scale-105 hover:opacity-90 cursor-default"
              >
                <Image src={social.iconSrc} alt={social.alt} width={23} height={23} className="w-[23px] h-[23px]" />
              </div>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default SocialSidebar;