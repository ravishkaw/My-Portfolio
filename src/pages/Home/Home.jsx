import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Skills from "../../components/Skills/Skills";
import Projects from "../../components/Projects/Projects";
import Contact from "../../components/Contact/Contact";
import usePageMeta from "../../hooks/usePageMeta";

const Home = () => {
  usePageMeta({
    title: "Ravishka Wijerathne - Software Engineer",
    description:
      "Software Engineer building full-stack web applications, backend APIs, and SAP Business One integrations across TypeScript, React, Angular, Node.js, NestJS, .NET, Java, MS SQL, SAP HANA, and MongoDB.",
    path: "/",
  });

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
};

export default Home;
