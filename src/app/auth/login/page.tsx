import { SignInContainer } from "@/components/CustomCss";
import { CssBaseline, Stack } from "@mui/material";
import React, { Fragment } from "react";
import LoginContent from "./LoginContent";
import LoginCard from "./LoginCard";

export default function LoginPage() {
  return (
    <Fragment>
      <CssBaseline enableColorScheme />
      <SignInContainer direction="column">
        <Stack
          direction={{ xs: "column-reverse", md: "row" }}
          sx={{
            justifyContent: "center",
            gap: { xs: 6, sm: 12 },
            p: 2,
            mx: "auto",
          }}
        >
          <Stack
            direction={{ xs: "column-reverse", md: "row" }}
            sx={{
              justifyContent: "center",
              gap: { xs: 6, sm: 12 },
              p: { xs: 2, sm: 4 },
              m: "auto",
            }}
          >
            <LoginContent />
            <LoginCard />
          </Stack>
        </Stack>
      </SignInContainer>
    </Fragment>
  );
}
