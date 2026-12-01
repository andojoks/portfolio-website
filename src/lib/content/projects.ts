import { ProjectType } from '@/lib/types';
import { ProjectsSectionType } from '@/lib/types/sections';
import { toId } from '@/lib/utils/helper';

const projects: Omit<ProjectType, 'id'>[] = [
  {
    name: 'KT Organic Shop',
    url: 'https://ktorganicshop.com/',
    img: 'https://ktorganicshop.com/icons/kt-organics.svg',
    year: 2026,
    tags: ['Next.js', 'TypeScript', 'TailwindCSS'],
  },
  {
    name: 'MundoTrucks Shop',
    url: 'https://shop.mundotrucks.co.za/',
    img: '/images/projects/mundotrucks-desktop.png',
    imgMobile: '/images/projects/mundotrucks-mobile.png',
    tags: ['NestJS', 'React + Vite', 'TypeScript'],
  },
  {
    name: 'Vishi Academy',
    url: 'https://vishi-academy.kelasihub.com/',
    img: '/images/projects/vishi-desktop.png',
    imgMobile: '/images/projects/vishi-mobile.png',
    tags: ['Laravel', 'Vue.js', 'Nuxt'],
  },
];

export const projectsSection: ProjectsSectionType = {
  title: 'my projects',
  projects: projects.map((project, i) => ({
    ...project,
    id: toId(project.name, i),
  })),
};
