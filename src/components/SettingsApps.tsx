import {
  Brightness6Rounded,
  ClearRounded,
  DarkMode,
  LightMode,
  SettingsApplicationsOutlined,
} from "@mui/icons-material";
import {
  Box,
  Divider,
  Drawer,
  IconButton,
  ListItemIcon,
  MenuItem,
  Stack,
  ToggleButton,
  Typography,
  useColorScheme,
} from "@mui/material";
import React, { Fragment, useEffect, useState } from "react";
import { useThemeContext } from "@/context/ThemeContextProvider";
import { getThemeColor } from "@/lib/CookiesSession";
import {
  bgDefaultDark,
  bgDefaultLight,
  StyledToggleButtonGroupTheme,
  StyledToggleButtonGroupThemeColor,
} from "./CustomCss";
import { listThemeColor } from "@/theme/theme";

export default function SettingsApps() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [valColor, setValColor] = useState("");

  const themeContext = useThemeContext();
  const { mode, setMode } = useColorScheme();

  useEffect(() => {
    initDataColor();
  }, []);

  const initDataColor = async () => {
    const getcolor = await getThemeColor();
    if (getcolor !== undefined) {
      setValColor(getcolor);
    } else {
      setValColor("blue");
    }
  };

  const handleOpenDrawer = () => {
    setOpenDrawer(true);
  };

  const handleCloseDrawer = () => {
    setOpenDrawer(false);
  };

  const handleChangeMode = (
    event: React.MouseEvent<HTMLElement>,
    newvalue: "light" | "dark" | "system"
  ) => {
    if (newvalue !== null) {
      setMode(newvalue);
    }
  };

  const handleChangeColor = (
    event: React.MouseEvent<HTMLElement>,
    newvalue: string
  ) => {
    if (newvalue !== null) {
      setValColor(newvalue);
      themeContext.toggleColor(newvalue);
    }
  };

  return (
    <Fragment>
      <MenuItem key={"theme"} onClick={handleOpenDrawer}>
        <ListItemIcon>
          <SettingsApplicationsOutlined fontSize="small" />
        </ListItemIcon>
        Theme
      </MenuItem>
      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={handleCloseDrawer}
        sx={{ zIndex: 99999 }}
        PaperProps={{
          sx: [
            (theme) => ({
              width: {
                xs: 250,
                sm: 400,
              },
              borderTopLeftRadius: 10,
              borderTopRightRadius: 0,
              borderBottomLeftRadius: 10,
              borderBottomRightRadius: 0,
              backgroundImage: bgDefaultLight(theme),
            }),
            (theme) =>
              theme.applyStyles("dark", {
                backgroundImage: bgDefaultDark(theme),
              }),
          ],
        }}
      >
        <Box width="auto">
          <Box
            sx={[
              (theme) => ({
                position: "sticky",
                zIndex: 5,
                bgcolor: "white",
                top: 0,
                background: "rgba(255,255,255,0.5)",
                backdropFilter: "blur(10px)",
              }),
              (theme) =>
                theme.applyStyles("dark", {
                  background: "rgba(100,100,100,0.5)",
                }),
            ]}
          >
            <Stack direction="row" alignItems="center" useFlexGap pl={2} pr={1}>
              <Typography flex={1} fontWeight={600}>
                App Settings
              </Typography>
              <IconButton onClick={handleCloseDrawer}>
                <ClearRounded />
              </IconButton>
            </Stack>
            <Divider />
          </Box>
          <Box sx={{ p: 2 }}>
            <Box pb={2.5}>
              <Typography pb={1}>Theme Mode</Typography>
              <StyledToggleButtonGroupTheme
                value={mode}
                onChange={handleChangeMode}
                exclusive
                color="primary"
              >
                <ToggleButton value="light" sx={{ width: 100 }}>
                  <ButtonThemeMode icon={<LightMode />} text="Light" />
                </ToggleButton>
                <ToggleButton value="dark" sx={{ width: 100 }}>
                  <ButtonThemeMode icon={<DarkMode />} text="Dark" />
                </ToggleButton>
                <ToggleButton value="system" sx={{ width: 100 }}>
                  <ButtonThemeMode
                    icon={<Brightness6Rounded />}
                    text="System"
                  />
                </ToggleButton>
              </StyledToggleButtonGroupTheme>
            </Box>
            <Box pb={2.5}>
              <Typography>Theme Color</Typography>
              <StyledToggleButtonGroupThemeColor
                value={valColor}
                onChange={handleChangeColor}
                exclusive
              >
                {listThemeColor.map((color) => (
                  <ToggleButton key={color} value={color} sx={{ width: 100 }}>
                    <ButtonThemeColor color={color} />
                  </ToggleButton>
                ))}
              </StyledToggleButtonGroupThemeColor>
            </Box>
          </Box>
        </Box>
      </Drawer>
    </Fragment>
  );
}

function ButtonThemeMode({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      {icon}
      <Typography variant="body2">{text}</Typography>
    </Stack>
  );
}

function ButtonThemeColor({ color }: { color: string }) {
  return (
    <Box
      sx={{
        width: 100,
        height: 50,
        bgcolor: `${color}`,
        borderRadius: 2.5,
      }}
    />
  );
}
