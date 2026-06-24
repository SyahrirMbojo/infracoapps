"use client";
import React from "react";
import { inter, MyBody } from "../CustomCss";
import { CssBaseline } from "@mui/material";
import MainLayout from "./MainLayout";
import ThemeContextProvider from "@/context/ThemeContextProvider";
import { usePathname } from "next/navigation";

export default function MainBody({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuth = pathname === "/auth" || pathname === "/auth/login";
  return (
    <ThemeContextProvider>
      <CssBaseline enableColorScheme />
      <MyBody className={inter.className}>
        {isAuth ? children : <MainLayout>{children}</MainLayout>}
      </MyBody>
    </ThemeContextProvider>
  );
}
