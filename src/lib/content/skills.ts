import { SkillsSectionType, SkillType } from '@/lib/types/sections';
import { toId } from '@/lib/utils/helper';

const skills: Omit<SkillType, 'id'>[] = [
  {
    title: 'full stack development',
    // animation lottie file: https://lottiefiles.com/
    lottie: {
      light: '/lotties/frontend.json',
      dark: '/lotties/frontend-dark.json',
    },
    points: [
      'Building full-stack web applications using TypeScript with NestJS and Next.js, plus Laravel and Vue.js',
      'Developing e-commerce platforms: catalogue, cart, checkout, online payments and order management',
      'Building multi-tenant software where one platform serves many independent tenants',
      'Creating REST APIs with authentication (OTP, Google OAuth, 2FA) and role-based access',
    ],
    softwareSkills: [
      // iconify icons: https://icon-sets.iconify.design/
      {
        name: 'typeScript',
        icon: 'vscode-icons:file-type-typescript-official',
      },
      {
        name: 'javaScript',
        icon: 'vscode-icons:file-type-js-official',
      },
      { name: 'nodejs', icon: 'logos:nodejs-icon' },
      { name: 'nestjs', icon: 'logos:nestjs' },
      { name: 'reactjs', icon: 'logos:react' },
      { name: 'nextjs', icon: 'logos:nextjs-icon' },
      { name: 'vue', icon: 'logos:vue' },
      { name: 'laravel', icon: 'logos:laravel' },
      { name: 'php', icon: 'vscode-icons:file-type-php' },
      { name: 'python', icon: 'logos:python' },
      { name: 'tailwindcss', icon: 'logos:tailwindcss-icon' },
      { name: 'postgresql', icon: 'logos:postgresql' },
      { name: 'mysql', icon: 'logos:mysql' },
      { name: 'mongodb', icon: 'logos:mongodb-icon' },
    ],
  },
  {
    title: 'devops & cloud',
    lottie: {
      light: '/lotties/cloudinfra.json',
      dark: '/lotties/cloudinfra.json',
    },
    points: [
      'Automating build, test and deployment with CI/CD pipelines using GitHub Actions',
      'Containerising applications with Docker and managing Linux servers',
      'Deploying serverless workloads on AWS Lambda with CodeCommit',
      'Working with an AI-assisted development workflow, with human code review throughout',
    ],
    softwareSkills: [
      { name: 'docker', icon: 'logos:docker-icon' },
      { name: 'github actions', icon: 'logos:github-actions' },
      { name: 'aws', icon: 'logos:aws' },
      { name: 'git', icon: 'logos:git-icon' },
      { name: 'linux', icon: 'mdi:linux' },
    ],
  },
];

export const skillsSection: SkillsSectionType = {
  title: 'what i do',
  skills: skills.map((skill, i) => ({ ...skill, id: toId(skill.title, i) })),
};
