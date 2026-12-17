import { useCallback, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Configurator from "./components/Configurator";
import Quiz from "./components/Quiz";
import Comparison from "./components/Comparison";
import Stages from "./components/Stages";
import EngineerCall from "./components/EngineerCall";
import PortfolioBanner from "./components/PortfolioBanner";
import Footer from "./components/Footer";
import ProjectModal from "./components/ProjectModal";
import LeadModal from "./components/LeadModal";

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [lead, setLead] = useState({ open: false, project: null, title: null, subtitle: null });

  const openEngineer = useCallback(() => {
    setLead({ open: true, project: null, title: null, subtitle: null });
  }, []);

  const closeLead = useCallback(() => {
    setLead((prev) => ({ ...prev, open: false }));
  }, []);

  const openProject = useCallback((project) => {
    setActiveProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setActiveProject(null);
  }, []);

  /** «Хочу такой же ремонт»: закрываем смету и открываем заявку с подставленным объектом. */
  const wantSimilar = useCallback((project) => {
    setActiveProject(null);
    setLead({
      open: true,
      project: { object: project.object, title: project.object },
      title: "Хочу такой же ремонт",
      subtitle: `Подставили объект ${project.object} — скажите пару слов, и инженер подготовит смету под вашу квартиру.`,
    });
  }, []);

  return (
    <div className="min-h-dvh bg-paper">
      <Header onCallEngineer={openEngineer} />

      <main>
        <Hero onOpenProject={openProject} />
        <Catalog onOpenProject={openProject} />
        <Configurator onCallEngineer={openEngineer} />
        <Quiz />
        <Comparison />
        <Stages onCallEngineer={openEngineer} />
        <EngineerCall />
      </main>

      <PortfolioBanner />
      <Footer />

      <ProjectModal project={activeProject} open={Boolean(activeProject)} onClose={closeProject} onWant={wantSimilar} />

      <LeadModal
        open={lead.open}
        onClose={closeLead}
        title={lead.title}
        subtitle={lead.subtitle}
        presetProject={lead.project}
      />
    </div>
  );
}
