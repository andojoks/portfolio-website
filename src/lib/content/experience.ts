import { ExperienceSectionType } from '@/lib/types/sections';

export const experienceSection: ExperienceSectionType = {
  title: "where i've worked",
  experiences: [
    {
      company: 'Victoria Enterprise LLC',
      role: 'full-stack lead developer',
      started: 'aug 2021',
      upto: 'present',
      tasks: [
        'Joined in August 2021 as Senior Full-Stack Developer and now serve as Full-Stack Lead Developer, leading full-stack development and testing.',
        'Lead developer on multi-tenant software serving multiple academies from a single codebase, including the KelasiHub e-learning platform and its Vishi Academy tenant.',
        'Designed and developed full-stack web applications using NestJS, Node.js, React, Laravel and Vue.js, and built e-commerce applications from catalogue and checkout through to online payment and order management.',
        'Build and maintain CI/CD pipelines with GitHub Actions for automated build, test and deployment, and manage source code with Git through branching, pull requests and code review.',
      ],
    },
  ],
};
