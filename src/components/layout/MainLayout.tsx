import React from "react";
import { AppFrame } from "../CustomCss";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import DrawerContextProvider from "@/context/DrawerContextProvider";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DrawerContextProvider>
      <AppFrame>
        <Sidebar />
        <MainContent>{children}</MainContent>
      </AppFrame>
    </DrawerContextProvider>
  );
}
