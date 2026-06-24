import React, { useEffect } from "react";
import { MyDiv, MyDivFixed } from "../CustomCss";
import { useDrawerContext } from "@/context/DrawerContextProvider";
import Navbar from "./Navbar";
import { useMediaQuery, useTheme } from "@mui/material";

export default function MainContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { open } = useDrawerContext();
  const theme = useTheme();
  const smDown = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = () => {
    if (window.scrollY > 30) {
      console.log("scroll to top");
    } else {
      console.log("scroll to bottom");
    }
  };

  return (
    <MyDivFixed open={open} elevation={0}>
      {smDown && <Navbar />}
      <MyDiv>{children}</MyDiv>
    </MyDivFixed>
  );
}
