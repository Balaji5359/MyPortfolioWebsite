import Hero from '@/components/home/Hero';
import { Research, JourneyTeaser, PhD, Publications } from '@/components/home/Research';
import { Experience, Projects, Background } from '@/components/home/Work';
import { Beyond, Contact } from '@/components/home/Beyond';

const Index = () => (
  <>
    <Hero />
    <Research />
    <JourneyTeaser />
    <PhD />
    <Publications />
    <Experience />
    <Projects />
    <Background />
    <Beyond />
    <Contact />
  </>
);

export default Index;
