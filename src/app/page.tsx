import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Intro } from "@/components/intro";
import { SelectedWork } from "@/components/selected-work";
import { SideProjects } from "@/components/side-projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 text-lg">
        <Intro />
        <SelectedWork />
        <Experience />
        <SideProjects />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
