import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Logos from "@/components/Logos";
import Intro from "@/components/Intro";
import Billions from "@/components/Billions";
import Problem from "@/components/Problem";
import Pipeline from "@/components/Pipeline";
import Features from "@/components/Features";
import Cards from "@/components/Cards";
import Testimonial from "@/components/Testimonial";
import CodeBlock from "@/components/CodeBlock";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Intro />
        <Billions />
        <Problem />
        <Pipeline />
        <Features />
        <Cards />
        <Testimonial />
        <CodeBlock />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
