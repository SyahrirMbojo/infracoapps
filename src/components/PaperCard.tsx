"use client";
import { Paper } from "@mui/material";
import React from "react";
import { borderColorDark, borderColorLight } from "./CustomCss";

export default function PaperCard({
  children,
  width = "100%",
}: {
  children: React.ReactNode;
  width?: number | string;
}) {
  return (
    <Paper
      elevation={0}
      sx={(theme) => ({
        p: 2,
        borderWidth: "0.5px",
        borderStyle: "solid",
        borderColor: borderColorLight,
        width: width,
        ...theme.applyStyles("dark", {
          borderColor: borderColorDark,
        }),
        [theme.breakpoints.down("sm")]: {
          width: "100%",
        },
      })}
    >
      {children}
    </Paper>
  );
}
