import HeaderPage from "@/components/HeaderPage";
import PaperCard from "@/components/PaperCard";
import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import React, { Fragment } from "react";

export default function HomePage() {
  return (
    <Fragment>
      <HeaderPage>
        <Stack direction={"column"} sx={{ width: "100%" }}>
          <Typography variant="h5" component={"div"}>
            Home
          </Typography>
          <Typography variant="caption">Welcome Here</Typography>
          <Divider sx={{ pt: 1, borderWidth: "0px 0px 0.5px" }} />
        </Stack>
      </HeaderPage>

      <Box sx={{ px: 3, pb: 3 }}>
        <Stack direction={"row"} useFlexGap flexWrap={"wrap"} gap={3} mb={3}>
          <PaperCard width={300}>
            <Typography variant="h6" fontWeight={600} pb={1}>
              Analityc
            </Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </PaperCard>
          <PaperCard width={300}>
            <Typography variant="h6" fontWeight={600} pb={1}>
              Charts
            </Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </PaperCard>
          <PaperCard width={300}>
            <Typography variant="h6" fontWeight={600} pb={1}>
              Statistic
            </Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </PaperCard>
          <PaperCard width={300}>
            <Typography variant="h6" fontWeight={600} pb={1}>
              Statistic
            </Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </PaperCard>
          <PaperCard width={300}>
            <Typography variant="h6" fontWeight={600} pb={1}>
              Statistic
            </Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </PaperCard>
        </Stack>
        <PaperCard>
          <Typography variant="h6" fontWeight={600} pb={1}>
            Statistic
          </Typography>

          <Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </Typography>
          <Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </Typography>
          <Typography>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            assumenda totam eum alias? Consequatur repellat, magnam at accusamus
            minima magni optio ducimus. Nisi quam neque corporis cupiditate
            quisquam cumque perferendis!
          </Typography>
        </PaperCard>
      </Box>
    </Fragment>
  );
}
