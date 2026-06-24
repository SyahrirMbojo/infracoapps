import { MoreVert } from "@mui/icons-material";
import {
  Avatar,
  Badge,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import Link from "next/link";
import React from "react";

export default function ListItemMenu({
  icon,
  title,
  path = "",
  selected = false,
  onClick,
  badge,
}: {
  icon?: React.ReactNode | undefined;
  title: string;
  path?: string | undefined;
  selected?: boolean;
  onClick?: () => void;
  badge?: number;
}) {
  return (
    <ListItemButton
      LinkComponent={Link}
      selected={selected}
      href={path}
      onClick={onClick}
      sx={{ p: 0.1, my: 0.2, mx: 1.5 }}
    >
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText primary={title} />
      {badge && badge > 0 ? (
        <Badge badgeContent={badge} color="error" sx={{ mr: 3 }} />
      ) : (
        <Box />
      )}
    </ListItemButton>
  );
}

export function ListItemFooter({
  username,
  email,
  userimg,
  onClick,
}: {
  username?: string;
  email?: string;
  userimg?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}) {
  return (
    <List dense sx={{ py: "3px" }}>
      <ListItem
        secondaryAction={
          <MoreVert fontSize="small" sx={{ mr: 0, color: "grey" }} />
        }
        disablePadding
      >
        <ListItemButton
          onClick={onClick}
          sx={{ pl: 2, pt: 0, pb: 0, my: 0.5, mx: 0.5, borderRadius: 3 }}
        >
          <ListItemAvatar sx={{ minWidth: 45 }}>
            <Avatar
              alt={username}
              src={userimg}
              sizes="small"
              sx={{ width: 35, height: 35, bgcolor: "error.main" }}
            />
          </ListItemAvatar>
          <ListItemText
            primary={
              <Typography variant="body2" fontWeight={600}>
                {username}
              </Typography>
            }
            secondary={<Typography variant="caption">{email}</Typography>}
            sx={{ mt: 0.5, mb: 0.5 }}
          />
        </ListItemButton>
      </ListItem>
    </List>
  );
}
