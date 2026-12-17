import About from "../../components/About";
import Hero from "../../components/Hero";
import Experiences from "../../components/Experiences";
import Expertise from "../../components/Expertise";
import Modal from "../../components/Modal";
import Projects from "../../components/Projects";
import Seo from "../../components/Seo";

import { Fragment } from "react";

import { useConfig } from "../../contexts/config";
import { useModal } from "../../contexts/modal";

function App() {
  const { t } = useConfig();
  const { activeProjectId } = useModal();

  return (
    <Fragment>
      {!activeProjectId && (
        <Seo title={t("home.seo.title")} description={t("home.seo.description")} path="/" />
      )}

      <Modal />

      <Hero />
      <About />
      <Experiences />
      <Expertise />
      <Projects />
    </Fragment>
  );
}

export default App;
