import {
  alpha,
  Avatar,
  Box,
  Divider,
  IconButton,
  List,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { Fragment } from "react";
import {
  DrawerContainer,
  DrawerContainerSwipe,
  DrawerFooter,
  DrawerHeader,
  DrawerHeaderSwipe,
  DrawerMenu,
  DrawerMenuSwipe,
} from "../CustomCss";
import {
  AirplaneTicketOutlined,
  ChangeHistory,
  ChevronLeft,
  ChevronRight,
  EmailOutlined,
  HomeOutlined,
  InboxOutlined,
  NotificationsNoneOutlined,
  OutboxOutlined,
  PeopleOutlineOutlined,
} from "@mui/icons-material";
import { useDrawerContext } from "@/context/DrawerContextProvider";
import ListItemMenu from "../ListItemMenu";
import { usePathname } from "next/navigation";
import MenuProfile from "./MenuProfile";

function MyDivider({ padding = false }: { padding?: boolean }) {
  return (
    <Box sx={{ py: padding ? 1 : 0 }}>
      <Divider
        sx={{
          borderWidth: "0px 0px 0.5px",
          borderColor: (theme) => alpha(theme.palette.primary.main, 0.2),
        }}
      />
    </Box>
  );
}

export function BrandApp() {
  return (
    <Avatar
      sx={{
        color: "#fff",
        bgcolor: "primary.main",
        width: 30,
        height: 30,
        fontSize: 12,
      }}
    >
      MS
    </Avatar>
  );
}

export function NameApp() {
  return (
    <Typography
      fontWeight={600}
      fontSize={18}
      pl={1}
      className="drawer-header-title"
    >
      MyApps
    </Typography>
  );
}

function MenuListItem({ action }: { action: "drawer" | "swipe" }) {
  const pathname = usePathname();
  const theme = useTheme();
  const smUp = useMediaQuery(theme.breakpoints.up("sm"));

  const { open, setOpen } = useDrawerContext();

  const closeDrawer = () => {
    if (action === "swipe") setOpen(!open);
  };

  return (
    <List component={"nav"}>
      <ListItemMenu
        key={"home"}
        title="Home"
        icon={<HomeOutlined />}
        path="/"
        selected={pathname === "/" || pathname === "/home"}
        onClick={closeDrawer}
      />
      <ListItemMenu
        key={"orders"}
        title="Orders"
        icon={<InboxOutlined />}
        path="/orders"
        selected={pathname === "/orders"}
        onClick={closeDrawer}
      />
      {smUp && (
        <ListItemMenu
          key={"notification"}
          title="Notifications"
          icon={<NotificationsNoneOutlined />}
          path="#"
          selected={false}
          onClick={closeDrawer}
          badge={10}
        />
      )}
      <MyDivider padding />
      <ListItemMenu
        title="Incidents"
        icon={<EmailOutlined />}
        path="/incidents"
        selected={pathname === "/incidents"}
        onClick={closeDrawer}
      />
      <ListItemMenu
        title="Mass Outage"
        icon={<InboxOutlined />}
        path="#"
        onClick={closeDrawer}
      />
      <ListItemMenu
        title="Tickets"
        icon={<AirplaneTicketOutlined />}
        path="#"
        onClick={closeDrawer}
      />
      <MyDivider padding />
      <ListItemMenu
        title="Users"
        icon={<PeopleOutlineOutlined />}
        path="#"
        onClick={closeDrawer}
      />
      <ListItemMenu
        title="Roles"
        icon={<OutboxOutlined />}
        path="#"
        onClick={closeDrawer}
      />
      <ListItemMenu
        title="Settings"
        icon={<OutboxOutlined />}
        path="#"
        onClick={closeDrawer}
      />
      <MyDivider padding />
      <ListItemMenu
        title="Reports"
        icon={<InboxOutlined />}
        path="#"
        onClick={closeDrawer}
      />
      <ListItemMenu
        title="Logs Activity"
        icon={<InboxOutlined />}
        path="#"
        onClick={closeDrawer}
      />
      <ListItemMenu
        title="Changelog"
        icon={<ChangeHistory />}
        path="#"
        onClick={closeDrawer}
      />
      <Box sx={{ height: 70 }} />
    </List>
  );
}

function MenuContent({
  open,
  toggleDrawer,
}: {
  open: boolean;
  toggleDrawer: () => void;
}) {
  return (
    <Fragment>
      <DrawerHeader>
        <BrandApp />
        {open && <NameApp />}
        <Box flex={1} />
        <IconButton
          size="small"
          onClick={toggleDrawer}
          sx={[
            (theme) => ({
              width: 25,
              height: 25,
              [theme.breakpoints.down("lg")]: {
                display: "none",
              },
            }),
          ]}
        >
          {open ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </DrawerHeader>
      <MyDivider />
      <DrawerMenu open={open}>
        <MenuListItem action="drawer" />
      </DrawerMenu>
      <DrawerFooter open={open}>
        <MyDivider />
        <MenuProfile action="sidebar" />
      </DrawerFooter>
    </Fragment>
  );
}

function MenuContentSwipe({ open }: { open: boolean }) {
  return (
    <Fragment>
      <DrawerHeaderSwipe>
        <BrandApp />
        <NameApp />
      </DrawerHeaderSwipe>
      <MyDivider />
      <DrawerMenuSwipe open={open}>
        <MenuListItem action="swipe" />
      </DrawerMenuSwipe>
    </Fragment>
  );
}

export default function Sidebar() {
  const theme = useTheme();
  const smDown = useMediaQuery(theme.breakpoints.down("sm"));
  const smUp = useMediaQuery(theme.breakpoints.up("sm"));

  const { open, setOpen } = useDrawerContext();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  return (
    <Fragment>
      {smDown && (
        <DrawerContainerSwipe
          anchor="left"
          open={!open}
          onOpen={toggleDrawer}
          onClose={toggleDrawer}
        >
          <MenuContentSwipe open={open} />
        </DrawerContainerSwipe>
      )}

      {smUp && (
        <DrawerContainer variant="permanent" open={open}>
          <MenuContent open={open} toggleDrawer={toggleDrawer} />
        </DrawerContainer>
      )}
    </Fragment>
  );
}
