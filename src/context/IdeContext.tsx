import React, { createContext, useContext, useState } from 'react';

interface IdeContextType {
  cursorPosition: string;
  setCursorPosition: (pos: string) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  chatOpen: boolean;
  setChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeProjectFile: string;
  setActiveProjectFile: (file: string) => void;
  activeFileLanguage: string;
  setActiveFileLanguage: (lang: string) => void;
}

const IdeContext = createContext<IdeContextType | undefined>(undefined);

export const IdeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorPosition, setCursorPosition] = useState('Ln 1, Col 1');
  const [activeSection, setActiveSection] = useState('readme');
  const [chatOpen, setChatOpen] = useState(false);
  const [activeProjectFile, setActiveProjectFile] = useState('README.md');
  const [activeFileLanguage, setActiveFileLanguage] = useState('Markdown');

  return (
    <IdeContext.Provider
      value={{
        cursorPosition,
        setCursorPosition,
        activeSection,
        setActiveSection,
        chatOpen,
        setChatOpen,
        activeProjectFile,
        setActiveProjectFile,
        activeFileLanguage,
        setActiveFileLanguage
      }}
    >
      {children}
    </IdeContext.Provider>
  );
};

export const useIde = (): IdeContextType => {
  const context = useContext(IdeContext);
  if (!context) {
    throw new Error('useIde must be used within an IdeProvider');
  }
  return context;
};
