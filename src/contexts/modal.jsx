import React, { createContext, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { projects } from '../data/projects';

const PROJECT_PATH_PREFIX = '/projects/';

const ModalContext = createContext({});

const ModalProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const requestedProjectId = location.pathname.startsWith(PROJECT_PATH_PREFIX)
    ? decodeURIComponent(location.pathname.slice(PROJECT_PATH_PREFIX.length))
    : null;

  // Only treat the URL as an open project when it matches a real one, so a
  // stale/invalid slug falls back to the default (home) Seo instead of
  // rendering no meta tags at all.
  const activeProjectId = projects.some((p) => p.id === requestedProjectId)
    ? requestedProjectId
    : null;

  const openProject = (id, { replace = false } = {}) => {
    navigate(`${PROJECT_PATH_PREFIX}${id}`, { replace });
  };

  const closeModal = () => {
    navigate('/');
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
