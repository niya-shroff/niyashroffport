import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import SEO from '../components/common/SEO';
import SmileyIntro from '../components/SmileyIntro';

const Home = () => {
  return (
    <>
      <SEO
        title="Niya Shroff - AI Product Manager, Software Engineer & Visual Storyteller"
        description="Portfolio of Niya Shroff: AI Product Manager in CIB Global Payments at JPMorganChase, former full-stack software engineer, UMass Amherst CS & Economics alumna, builder of VibeMap & Touchless Control, and travel photographer (@niya.shots)."
        path="/"
      />
      <SmileyIntro />
      <Hero />
      <About />
      <Skills />
    </>
  );
};

export default Home;

