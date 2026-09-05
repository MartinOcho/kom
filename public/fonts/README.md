Place your variable or self-hosted fonts in this folder.

Recommended filename for this project:
- Inter-Variable.woff2

How to enable:
1. Add the font file to `public/fonts/Inter-Variable.woff2`.
2. In `app/layout.tsx` add a `next/font/local` import and use the provided className.

Example:
```ts
import localFont from 'next/font/local'
const interLocal = localFont({ src: [{ path: '../../public/fonts/Inter-Variable.woff2', weight: '100 900', style: 'normal' }], variable: '--font-inter-local', display: 'swap' })
<body className={`${interLocal.variable} ${inter.className}`}>
```

License: ensure you have the right to self-host the font file before adding it here.
