'use client';
import { aboutSection } from '@/lib/content/about';
import { author } from '@/lib/content/portfolio';
import { toId } from '@/lib/utils/helper';

import { AuthorImage, ListItem, Wrapper } from '@/components';

import { getSectionAnimation } from '@/styles/animations';

import { useEffect, useState } from 'react';

const About = () => {
  const { title, img, list } = aboutSection;
  // To avoid hydration error
  const [domLoaded, setDomLoaded] = useState(false);

  useEffect(() => {
    setDomLoaded(true);
  }, []);

  return domLoaded ? (
    <Wrapper id="about" {...getSectionAnimation}>
      <h2 className="heading-secondary">{title}</h2>
      <main className="flex flex-col items-center gap-16 lg:items-start lg:flex-row">
        <div className="space-y-4 lg:w-3/5">
          <p>
            Hi, my name is Ando Jokwi Jin, a Full-Stack Lead Developer based
            in Douala, Cameroon. I hold a Master of Technology in Computer
            Engineering (Software) from the University of Buea.
          </p>
          <p>
            Since 2021 I&apos;ve worked at{' '}
            <span className="text-accent">Victoria Enterprise LLC</span>,
            where I lead development and testing across multi-tenant software
            and e-learning products — including a live e-commerce shop and a
            multi-tenant learning platform serving several academies from a
            single codebase.
          </p>
          <p>
            My main focus these days is building reliable, secure and
            responsive web applications — from catalogue and checkout through
            to online payments — and shipping them with automated CI/CD
            pipelines.
          </p>

          {list && (
            <>
              <p>{list.title}</p>
              <ul className="grid w-2/3 grid-cols-2 gap-1 text-sm">
                {list.items.map((item) => (
                  <ListItem key={toId(item)}>{item}</ListItem>
                ))}
              </ul>
            </>
          )}
        </div>
        <AuthorImage src={img} alt={author.name} />
      </main>
    </Wrapper>
  ) : (
    <></>
  );
};

export default About;
