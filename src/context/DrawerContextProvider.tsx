import React, { createContext, useContext, useState } from "react";

type modes = true | false;

type DrawerModel = {
  open: modes;
  setOpen: React.Dispatch<React.SetStateAction<modes>>;
};

const initContext = {
  open: true,
  setOpen: (val: modes) => {},
} as DrawerModel;

const DrawerContext = createContext(initContext);

export function useDrawerContext() {
  const context = useContext(DrawerContext);
  return context;
}

export default function DrawerContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState<modes>(true);

  return (
    <DrawerContext.Provider value={{ open, setOpen }}>
      {children}
    </DrawerContext.Provider>
  );
}
