const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://web.facebook.com/ochokom',
    icon: 'facebook',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ocho_martin/',
    icon: 'instagram',
  },
  {
    name: 'X',
    href: 'https://x.com/ochomartin13',
    icon: 'x',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@ochokom',
    icon: 'youtube',
  },
  {
    name: 'OchoApp',
    href: 'https://ochoapp.ochokom.com/users/ocho_martin',
    icon: 'ochoapp',
  },
];

function SocialIcon({ name }: { name: string }) {
  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="M22 12C22 6.477 17.523 2 12 2S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.988H7.898V12h2.539V9.797c0-2.506 1.493-3.891 3.777-3.891 1.094 0 2.239.196 2.239.196v2.46h-1.261c-1.242 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.988C18.343 21.128 22 16.991 22 12Z" />
      </svg>
    );
  }

  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="M22.3 8.4c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4 1.4-.6 1.4-1.4-.6-1.4-1.4-1.4ZM16 10.2c-3.3 0-5.9 2.7-5.9 5.9s2.7 5.9 5.9 5.9 5.9-2.7 5.9-5.9-2.6-5.9-5.9-5.9Zm0 9.7c-2.1 0-3.8-1.7-3.8-3.8s1.7-3.8 3.8-3.8 3.8 1.7 3.8 3.8-1.7 3.8-3.8 3.8ZM20.8 4h-9.5C7.2 4 4 7.2 4 11.2v9.5c0 4 3.2 7.2 7.2 7.2h9.5c4 0 7.2-3.2 7.2-7.2v-9.5C28 7.2 24.8 4 20.8 4Zm4.9 16.8c0 2.7-2.2 5-5 5h-9.5c-2.7 0-5-2.2-5-5v-9.5c0-2.7 2.2-5 5-5h9.5c2.8 0 5 2.2 5 5v9.5Z" />
      </svg>
    );
  }

  if (name === 'x') {
    return (
      <svg viewBox="0 0 300 271" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M236 0h46L181 115l118 156h-92.6l-72.5-94.8-83 94.8h-46l107-123L-.4 0h94.9L160 86.6 236 0Zm-16.1 244h25.5L80.4 26H53l166.9 218Z" />
      </svg>
    );
  }

  if (name === 'youtube') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6 fill-current">
        <path d="m12.932 20.459 7.839-4.458-7.839-4.459v8.917Zm17.436-11.724c-.354-1.301-1.354-2.307-2.625-2.663l-.027-.006c-3.193-.406-6.886-.638-10.634-.638-.381 0-.761.002-1.14.007l.058-.001c-.322-.004-.701-.007-1.082-.007-3.748 0-7.443.232-11.07.681l.434-.044c-1.297.363-2.297 1.368-2.644 2.643l-.006.026c-.4 2.109-.628 4.536-.628 7.016 0 .088 0 .176.001.263v-.014c0 .074-.001.162-.001.25 0 2.48.229 4.906.666 7.259l-.038-.244c.354 1.301 1.354 2.307 2.625 2.663l.027.006c3.193.406 6.886.638 10.634.638.38 0 .76-.002 1.14-.007l-.058.001c.322.004.702.007 1.082.007 3.749 0 7.443-.232 11.07-.681l-.434.044c1.298-.362 2.298-1.368 2.646-2.643l.006-.026c.399-2.109.627-4.536.627-7.015 0-.088 0-.176-.001-.263v.013c0-.074.001-.162.001-.25 0-2.48-.229-4.906-.666-7.259l.038.244Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="90 62 220 232" aria-hidden="true" className="h-4 w-4 fill-none stroke-current">
      <path strokeWidth="36" strokeLinecap="round" strokeLinejoin="round" d="M200 178c-49-49-73-98 0-98s49 49 0 98-73 98 0 98 49-49 0-98Z" />
    </svg>
  );
}

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialLinks.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.name} de Martin Ocho (ouvre dans un nouvel onglet)`}
            className="flex h-10 w-10 items-center justify-center rounded-md bg-white p-2 text-gray-900 transition-colors hover:bg-primary hover:text-white"
          >
            <SocialIcon name={social.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}