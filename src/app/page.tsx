import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Lab } from "@/components/sections/lab";
import { Principles } from "@/components/sections/principles";
import { SelectedWork } from "@/components/sections/work/selected-work";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Experience />
      <Capabilities />
      <Principles />
      <Lab />
      <Contact />
    </>
  );
}
