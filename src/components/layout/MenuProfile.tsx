import {
  Avatar,
  Divider,
  IconButton,
  ListItemIcon,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import React, { Fragment } from "react";
import { ListItemFooter } from "../ListItemMenu";
import { MyMenuProfile } from "../CustomCss";
import { Variant } from "@mui/material/styles/createTypography";
import {
  AccountCircleOutlined,
  Logout,
  ManageAccountsOutlined,
} from "@mui/icons-material";
import SettingsApps from "../SettingsApps";
import { clearSession } from "@/lib/CookiesSession";

export default function MenuProfile({
  action,
}: {
  action: "sidebar" | "navbar";
}) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const router = useRouter();

  const userName = "Administrator";
  const userEmail = "email@admin.dev";
  const userImg = "/static/images/avatar/1.jpg";

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClickMenu = (path: string) => {
    router.push(path);
  };

  const actionLogout = async () => {
    await clearSession();
    router.push("/auth/login");
  };

  return (
    <Fragment>
      {action === "navbar" ? (
        <Tooltip title="Open settings">
          <IconButton onClick={handleClick} sx={{ p: 0 }}>
            <Avatar sx={{ bgcolor: "error.main" }}>A</Avatar>
          </IconButton>
        </Tooltip>
      ) : (
        <ListItemFooter
          username={userName}
          email={userEmail}
          userimg={userImg}
          onClick={handleClick}
        />
      )}

      <MyMenuProfile
        id="menu-appbar"
        anchorEl={anchorEl}
        keepMounted
        anchorOrigin={{
          vertical: action === "navbar" ? "top" : "bottom",
          horizontal: action === "navbar" ? "right" : "center",
        }}
        transformOrigin={{
          vertical: action === "navbar" ? "top" : "bottom",
          horizontal: action === "navbar" ? "right" : "center",
        }}
        open={Boolean(anchorEl)}
        onClick={handleClose}
        onClose={handleClose}
        menuname={action}
        slotProps={{
          paper: {
            elevation: 24,
          },
        }}
      >
        <Stack spacing={1} justifyContent="center" alignItems="center" p={2}>
          <Avatar alt={userName} src={userImg} sx={{ bgcolor: "error.main" }} />
          <Stack
            direction={"column"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            <TextNoWrap text={userName} />
            <TextNoWrap text={userEmail} variant="caption" />
          </Stack>
        </Stack>
        <Divider sx={{ mb: 1 }} />

        <MenuItem key={"profile"} onClick={() => handleClickMenu("/profile")}>
          <ListItemIcon>
            <ManageAccountsOutlined fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <MenuItem key={"account"} onClick={() => handleClickMenu("/account")}>
          <ListItemIcon>
            <AccountCircleOutlined fontSize="small" />
          </ListItemIcon>
          Account
        </MenuItem>
        <SettingsApps />
        <Divider />
        <MenuItem
          key={"logout"}
          onClick={actionLogout}
          sx={{ color: "error.dark" }}
        >
          <ListItemIcon>
            <Logout color="error" fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </MyMenuProfile>
    </Fragment>
  );
}

function TextNoWrap({ text, variant }: { text: string; variant?: Variant }) {
  return (
    <Typography
      color="inherit"
      variant={variant}
      textAlign="center"
      sx={{
        width: 180,
        textOverflow: "ellipsis",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </Typography>
  );
}
