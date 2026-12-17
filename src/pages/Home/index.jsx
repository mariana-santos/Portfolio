import About from "../../components/About";
import Hero from "../../components/Hero";
import Experiences from "../../components/Experiences";
import Expertise from "../../components/Expertise";
import Modal from "../../components/Modal";
import Projects from "../../components/Projects";

import { Fragment } from "react";

import { useConfig } from "../../contexts/config";
import { useModal } from "../../contexts/modal";

function App() {
  const { t } = useConfig();
  const { activeProjectId } = useModal();

  return (
    <Fragment>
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
