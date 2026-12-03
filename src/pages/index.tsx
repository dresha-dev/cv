import * as React from "react";
import type { HeadFC } from "gatsby";
import "../css/index.css";
import Profile from "../components/Profile";
import Title from "../components/Title";
import History from "../components/History";
import Skills from "../components/Skills";
import Languages from "../components/Languages";
import Education from "../components/Education";
import Summary from "../components/Summary";
import Cat from "../components/Cat";
import Certifications from "../components/Certifications";
import SideProjects from "../components/SideProjects";

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <meta charSet="utf-8" />
    <title>Andrii Ponamarov - Product Engineer | Technical Lead</title>
    <meta
      name="description"
      content="CV, Product Engineer, Tech Lead, Senior Frontend Engineer, Andrii Ponamarov"
    />
  </>
);

const IndexPage = () => (
  <main className="max-w-screen-lg mx-auto min-w-min print:overflow-visible p-4 print:m-0 print:p-0">
    <header>
      <div className="md:w-1/3 md:float-left print:w-1/3 print:float-left">
        <Profile />
      </div>

      <div className="flex flex-col">
        <Title />
        <Summary />
      </div>
    </header>
    <div className="print:flex print:items-start print:clear-both">
      <div
        className="w-1/3 float-left clear-left px-4 print:float-none print:shrink-0"
        aria-label="Skills, Certifications, Languages, Education, and Side Projects"
      >
        <Skills />
        <Certifications />
        <Languages />
        <Education />
        <SideProjects />
        <Cat />
      </div>
      <div
        className="w-2/3 float-left print:float-none print:shrink-0"
        aria-label="Work Experience"
      >
        <History />
      </div>
    </div>
  </main>
);

export default IndexPage;
