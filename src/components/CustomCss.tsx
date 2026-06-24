"use client";

import {
  alpha,
  Menu,
  Paper,
  Stack,
  styled,
  SwipeableDrawer,
  TableRow,
  Theme,
  ToggleButtonGroup,
  toggleButtonGroupClasses,
} from "@mui/material";
import { Inter } from "next/font/google";
import MuiDrawer from "@mui/material/Drawer";
import MuiCard from "@mui/material/Card";
import type {} from "@mui/material/themeCssVarsAugmentation";

export const backgroundDefaultLight = "rgb(249, 250, 251)";
export const backgroundDefaultDark = "rgb(30, 30, 31)";
export const paperColorLight = "#fff";
export const paperColorDark = "#2a2b2e";
export const boxShadowLight = "0 1px 2px 0 rgb(0 0 0 / 0.05)";
export const boxShadowDark = "none";
export const borderColorLight = "rgb(226, 229, 233)";
export const borderColorDark = "rgb(74, 73, 73)";
export const drawerOpen = 250;
export const drawerClose = 75;
export const bgImageDefaultLight = "url(/gradient.png)";
export const bgImageDefaultDark = "url(/gradient-dark.png)";

export const bgDefaultLight = (theme: Theme) =>
  `linear-gradient(135deg, #e1e3e5 0%, ${alpha(
    theme.palette.primary.light,
    0.3
  )} 100%)`;

export const bgDefaultDark = (theme: Theme) =>
  `linear-gradient(135deg, #424242 0%, ${alpha(
    theme.palette.primary.dark,
    0.3
  )} 100%)`;

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const MyBody = styled("body")(({ theme }) => [
  {
    width: "100%",
    height: "100vh",
    background: "#e1e3e5",
    backgroundImage: bgDefaultLight(theme),
  },
  theme.applyStyles("dark", {
    background: "#424242",
    backgroundImage: bgDefaultDark(theme),
  }),
]);

export const AppFrame = styled("div")(() => ({
  display: "flex",
  width: "100%",
}));

export const MyDivFixed = styled(Paper, {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => [
  {
    flexGrow: 1,
    width: `calc(100% - ${drawerOpen + 8}px)`,
    height: "calc(100% - 16px)",
    marginLeft: drawerOpen,
    marginTop: "8px",
    overflowY: "auto",
    overflowX: "hidden",
    msOverflowStyle: "none",
    position: "absolute",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: borderColorLight,
    borderImage: "initial",
    boxShadow: boxShadowLight,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    [theme.breakpoints.down("lg")]: {
      paddingLeft: theme.spacing(0),
      marginLeft: drawerClose,
      width: `calc(100% - ${drawerClose + 8}px)`,
    },
    [theme.breakpoints.down("sm")]: {
      paddingLeft: theme.spacing(0),
      marginLeft: 5,
      width: `calc(100% - 10px)`,
    },
    variants: [
      {
        props: ({ open }) => !open,
        style: {
          marginLeft: drawerClose,
          width: `calc(100% - ${drawerClose + 8}px)`,
        },
      },
    ],
  },
  theme.applyStyles("dark", {
    borderColor: borderColorDark,
    boxShadow: boxShadowDark,
  }),
]);

export const MyDiv = styled("main")(() => ({
  width: "100%",
  position: "relative",
}));

export const DrawerContainer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  "& .MuiDrawer-paper": {
    position: "fixed",
    height: "100%",
    overflow: "hidden",
    whiteSpace: "nowrap",
    background: "transparent",
    border: "none",
    width: drawerOpen,
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    [theme.breakpoints.down("lg")]: {
      width: drawerClose,
    },
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
  },
  variants: [
    {
      props: ({ open }) => !open,
      style: {
        "& .MuiDrawer-paper": {
          [theme.breakpoints.up("lg")]: {
            width: drawerClose,
          },
        },
      },
    },
  ],
}));

export const DrawerContainerSwipe = styled(SwipeableDrawer)(({ theme }) => ({
  "& .MuiDrawer-paper": [
    {
      position: "fixed",
      overflow: "hidden",
      whiteSpace: "nowrap",
      borderRadius: 0,
      width: drawerOpen,
      backgroundImage: bgDefaultLight(theme),
    },
    theme.applyStyles("dark", {
      backgroundImage: bgDefaultDark(theme),
    }),
  ],
}));

export const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingLeft: "20px",
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  [theme.breakpoints.down("lg")]: {
    "& .drawer-header-title": {
      display: "none",
    },
  },
}));

export const DrawerHeaderSwipe = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  paddingLeft: "20px",
  paddingRIght: "20px",
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

export const DrawerMenu = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => ({
  overflowY: "auto",
  overflowX: "hidden",
  msOverflowStyle: "none",
  "& .MuiListItemButton-root": {
    paddingLeft: 13,
    borderRadius: "10px",
    "&::before": {
      position: "absolute",
      left: -20,
      display: "inline-block",
      borderTop: `13px solid ${theme.palette.primary.main}`,
      borderLeft: `13px solid ${theme.palette.primary.main}`,
      borderBottom: `13px solid ${theme.palette.primary.main}`,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      content: '" "',
      transition: "0.5s",
      opacity: 0,
    },
  },
  "& .MuiListItemIcon-root": {
    minWidth: 0,
    marginRight: 16,
  },
  "& .MuiSvgIcon-root": {
    fontSize: 20,
  },
  "& .Mui-selected, & .Mui-focusVisible": {
    backgroundColor: "transparent !important",
    color: theme.vars.palette.primary.main,
    "&::before": {
      opacity: 1,
    },
    "& .MuiListItemIcon-root": {
      color: theme.vars.palette.primary.dark,
    },
  },
  [theme.breakpoints.down("lg")]: {
    "& .MuiListItemText-root": {
      opacity: 0,
    },
  },
  variants: [
    {
      props: ({ open }) => !open,
      style: {
        "& .MuiListItemText-root": {
          [theme.breakpoints.up("lg")]: {
            opacity: 0,
          },
        },
      },
    },
  ],
}));

export const DrawerMenuSwipe = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => ({
  overflowY: "auto",
  overflowX: "hidden",
  msOverflowStyle: "none",
  "& .MuiListItemButton-root": {
    paddingLeft: 13,
    borderRadius: "10px",
    "&::before": {
      position: "absolute",
      left: -20,
      display: "inline-block",
      borderTop: `13px solid ${theme.palette.primary.main}`,
      borderLeft: `13px solid ${theme.palette.primary.main}`,
      borderBottom: `13px solid ${theme.palette.primary.main}`,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      content: '" "',
      transition: "0.5s",
      opacity: 0,
    },
  },
  "& .MuiListItemIcon-root": {
    minWidth: 0,
    marginRight: 16,
  },
  "& .MuiSvgIcon-root": {
    fontSize: 20,
  },
  "& .Mui-selected, & .Mui-focusVisible": {
    backgroundColor: "transparent !important",
    color: theme.palette.primary.main,
    "&::before": {
      opacity: 1,
    },
    "& .MuiListItemIcon-root": {
      color: theme.palette.primary.dark,
    },
  },
}));

export const DrawerFooter = styled("div", {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme }) => ({
  position: "absolute",
  bottom: 0,
  width: drawerOpen,
  zIndex: 0,
  background: "transparent",
  "& .MuiListItemText-root": {
    textOverflow: "ellipsis",
    overflow: "hidden",
    whiteSpace: "nowrap",
  },
  [theme.breakpoints.down("lg")]: {
    "& .MuiListItemText-root": {
      opacity: 0,
    },
    "& .MuiSvgIcon-root": {
      opacity: 0,
    },
  },
  variants: [
    {
      props: ({ open }) => !open,
      style: {
        width: drawerClose,
        "& .MuiListItemText-root": {
          [theme.breakpoints.up("lg")]: {
            opacity: 0,
          },
        },
        "& .MuiSvgIcon-root": {
          opacity: 0,
        },
      },
    },
  ],
}));

export const MyMenuProfile = styled(Menu)<{ menuname: "sidebar" | "navbar" }>(
  ({ theme, menuname }) => ({
    "& .MuiPaper-root": [
      {
        backgroundImage: bgDefaultLight(theme),
        overflow: "visible",
        marginTop: menuname === "navbar" ? "45px" : 0,
        width: 220,
        border: 0,
        "& .MuiAvatar-root": {
          width: 60,
          height: 60,
        },
        "& .MuiMenuItem-root": {
          height: "30px !important",
          borderRadius: "8px",
          margin: "4px 6px 4px 6px",
        },
      },
      theme.applyStyles("dark", {
        backgroundImage: bgDefaultDark(theme),
      }),
    ],
  })
);

export const SignInContainer = styled(Stack)(({ theme }) => ({
  justifyContent: "center",
  minHeight: "100vh",
  "&::before": [
    {
      content: '""',
      display: "block",
      position: "absolute",
      zIndex: -1,
      inset: 0,
      backgroundImage: `radial-gradient(ellipse at 50% 50%, ${alpha(
        theme.palette.primary.light,
        0.1
      )}, hsl(0, 0%, 100%))`,
      backgroundRepeat: "no-repeat",
    },
    theme.applyStyles("dark", {
      backgroundImage: `radial-gradient(at 50% 50%, ${alpha(
        theme.palette.primary.dark,
        0.1
      )}, hsl(220, 30%, 5%))`,
    }),
  ],
}));

export const SignInCard = styled(MuiCard)(({ theme }) => [
  {
    display: "flex",
    flexDirection: "column",
    alignSelf: "center",
    width: "100%",
    padding: theme.spacing(4),
    gap: theme.spacing(2),
    [theme.breakpoints.up("sm")]: {
      maxWidth: "450px",
    },
    boxShadow:
      "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
  },
  theme.applyStyles("dark", {
    boxShadow:
      "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
  }),
]);

export const StyledToggleButtonGroupTheme = styled(ToggleButtonGroup)(
  ({ theme }) => ({
    paddingTop: 1,
    paddingBottom: 2,
    display: "flex",
    flexWrap: "wrap",
    [`& .${toggleButtonGroupClasses.grouped}`]: [
      {
        margin: theme.spacing(0.5),
        border: 0,
        borderRadius: 8,
        padding: 5,
        background: "rgb(45, 45, 45, 1)",
        "&.Mui-selected": {
          border: `2px solid ${theme.palette.primary.main}`,
        },
      },
      theme.applyStyles("light", {
        background: "rgb(240, 247, 247, 1)",
      }),
    ],
  })
);

export const StyledToggleButtonGroupThemeColor = styled(ToggleButtonGroup)(
  ({ theme }) => ({
    paddingTop: 1,
    paddingBottom: 2,
    display: "flex",
    flexWrap: "wrap",
    [`& .${toggleButtonGroupClasses.grouped}`]: {
      margin: theme.spacing(0.5),
      border: 0,
      borderRadius: 8,
      padding: 3,
      "&.Mui-selected": {
        border: `2px solid ${theme.palette.primary.main}`,
      },
    },
  })
);

export const TableRowCustom = styled(TableRow)<{
  fontWeight?: number | string;
}>(({ theme, fontWeight = 500 }) => ({
  ".MuiTableCell-root": {
    fontWeight: fontWeight,
  },
  "& td, th": [
    {
      borderBottom: `1px dashed ${borderColorLight}`,
    },
    theme.applyStyles("dark", {
      borderBottom: `1px dashed ${borderColorDark}`,
    }),
  ],
}));
