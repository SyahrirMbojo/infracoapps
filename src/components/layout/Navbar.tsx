import { MenuOpen, Notifications } from "@mui/icons-material";
import { Badge, Box, IconButton, Stack, Toolbar } from "@mui/material";
import React from "react";
import MenuProfile from "./MenuProfile";
import { useDrawerContext } from "@/context/DrawerContextProvider";
import { BrandApp, NameApp } from "./Sidebar";

export default function Navbar() {
  const { open, setOpen } = useDrawerContext();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <Toolbar
      variant="dense"
      sx={[
        (theme) => ({
          position: "sticky",
          zIndex: 10,
          top: 0,
          height: 56.1,
          paddingLeft: "10px !important",
          paddingRight: "12px !important",
          background: "rgba(255,255,255,0.5)",
          backdropFilter: "blur(7px)",
          borderBottom: "1px",
          borderBottomColor: "#f3f3f3",
          borderBottomStyle: "solid",
        }),
        (theme) =>
          theme.applyStyles("dark", {
            background: "rgba(42, 43, 46, 0.5)",
            borderBottomColor: "rgb(44, 49, 58)",
          }),
      ]}
    >
      <Stack
        direction="row"
        alignItems="center"
        useFlexGap
        flexWrap="nowrap"
        width="100%"
      >
        <IconButton
          onClick={toggleDrawer}
          sx={[
            (theme) => ({
              display: "none",
              width: 40,
              height: 40,
              [theme.breakpoints.down("sm")]: {
                display: "block",
              },
            }),
          ]}
        >
          <MenuOpen />
        </IconButton>
        <BrandApp />
        <NameApp />
        <Box sx={{ flexGrow: 1 }} />
        <Stack direction="row" spacing={1}>
          <IconButton color="inherit">
            <Badge badgeContent={10} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          <Box width={5} />
          <MenuProfile action="navbar" />
        </Stack>
      </Stack>
    </Toolbar>
  );
}
