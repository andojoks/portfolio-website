import { AboutSectionType } from '@/lib/types/sections';

export const aboutSection: AboutSectionType = {
  title: 'about me',
  // Paragraphs need to be changed from `/containers/About.tsx`
  // Because it wasn't possible to insert anchor tags like this
  list: {
    title: 'Here are a few technologies I’ve been working with recently:',
    items: [
      'TypeScript',
      'NestJS & Node.js',
      'React & Next.js',
      'Laravel & PHP',
      'Python & Django',
      'Docker & CI/CD',
    ],
  },
  img: 'https://github.com/andojoks.png',
};
