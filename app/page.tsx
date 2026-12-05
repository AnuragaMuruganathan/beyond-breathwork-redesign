import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Offerings from '@/components/Offerings';
import Experience from '@/components/Experience';
import Insights from '@/components/Insights';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Offerings />
        <Experience />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
