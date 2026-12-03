import React, {
  createContext,
  useContext,
  useState,
} from 'react';


const ModalContext = createContext({});

const ModalProvider = ({ children }) => {

  const [activeProjectId, setActiveProjectId] = useState(null);

  const openProject = (id) => {
    setActiveProjectId(id);
  };

  const closeModal = () => {
    setActiveProjectId(null);
  };

  return (
    <ModalContext.Provider
      value={{
        activeProjectId,
        openProject,
        closeModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}


function useModal() {
  const context = useContext(ModalContext);

  if (!context)
    throw new Error('useModal must be used within a ModalProvider');

  return context;
}

export { ModalProvider, useModal };
