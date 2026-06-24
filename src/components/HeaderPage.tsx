"use client";
import { Toolbar } from "@mui/material";
import React from "react";

export default function HeaderPage({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Toolbar
      variant="dense"
      sx={(theme) => ({
        position: "sticky",
        zIndex: 10,
        top: 0,
        paddingTop: 2,
        paddingBottom: 1,
        marginBottom: 2,
        background: "rgba(255,255,255,0.5)",
        backdropFilter: "blur(7px)",
        ...theme.applyStyles("dark", {
          background: "rgba(42, 43, 46, 0.5)",
        }),
        [theme.breakpoints.down("sm")]: {
          position: "relative",
          zIndex: 0,
        },
      })}
    >
      {children}
    </Toolbar>
  );
}
