import { FeaturedProjectType } from '@/lib/types';
import { FeaturedProjectsSectionType } from '@/lib/types/sections';
import { toId } from '@/lib/utils/helper';

const projects: Omit<FeaturedProjectType, 'id'>[] = [
  {
    name: 'KT Organic Shop',
    description: 'Live e-commerce platform for Cameroon customers.',
    tasks:
      'Live e-commerce shop with 141 products across 11 categories, phone-first WhatsApp OTP login, guest checkout and Google sign-in, secure MTN Mobile Money payment, full admin suite with 2FA, role-based access and audit logs',
    url: 'https://ktorganicshop.com/',
    img: 'https://ktorganicshop.com/icons/kt-organics.svg',
    tags: ['Next.js', 'TypeScript', 'TailwindCSS'],
  },
  {
    name: 'MundoTrucks Shop',
    description: 'E-commerce storefront for trucks and trailer spares.',
    tasks:
      'Product catalogue with cart and checkout flow, NestJS back end with a React and Vite front end, built and delivered for real customers',
    url: 'https://shop.mundotrucks.co.za/',
    img: '/images/projects/mundotrucks-desktop.png',
    imgMobile: '/images/projects/mundotrucks-mobile.png',
    tags: ['NestJS', 'React + Vite', 'TypeScript'],
  },
  {
    name: 'Vishi Academy',
    description:
      'Multi-tenant e-learning application on the KelasiHub platform.',
    tasks:
      'Multi-tenant e-learning on the KelasiHub platform, separated data, users and branding per academy, Laravel back end with a Vue.js and Nuxt front end',
    url: 'https://vishi-academy.kelasihub.com/',
    img: '/images/projects/vishi-desktop.png',
    imgMobile: '/images/projects/vishi-mobile.png',
    tags: ['Laravel', 'Vue.js', 'Nuxt'],
  },
];

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: "projects i've worked on",
  projects: projects.map((project, i) => ({
    ...project,
    id: toId(project.name, i),
  })),
};

export default featuredProjectsSection;
