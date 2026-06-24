import { TableRowCustom } from "@/components/CustomCss";
import HeaderPage from "@/components/HeaderPage";
import PaginationTable from "@/components/PaginationTable";
import { MoreVert, SortRounded } from "@mui/icons-material";
import {
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { Fragment } from "react";

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
  createData("Moles", 262, 16.0, 24, 6.0),
  createData("Kiparing", 305, 3.7, 67, 4.3),
  createData("Ai copas item", 356, 16.0, 49, 3.9),
  createData("Eskaler Pana", 262, 16.0, 24, 6.0),
  createData("Dilhe entrafor", 305, 3.7, 67, 4.3),
];

export default function IncidentsPage() {
  return (
    <Fragment>
      <HeaderPage>
        <Stack
          direction={"row"}
          spacing={2}
          alignItems={"center"}
          useFlexGap
          sx={{ width: "100%" }}
        >
          <Typography variant="h5" component={"div"} flex={1}>
            Incidents
          </Typography>
          <Button variant="contained">Add New</Button>
        </Stack>
      </HeaderPage>

      <Box px={3} pb={3}>
        <Stack
          direction={"row"}
          alignItems={"center"}
          useFlexGap
          flexWrap={"wrap"}
          spacing={1.5}
          py={1}
        >
          <IconButton>
            <SortRounded />
          </IconButton>
          <Box flex={1} />
          <TextField variant="outlined" placeholder="Search..." size="small" />
          <IconButton>
            <MoreVert />
          </IconButton>
        </Stack>
        <Divider />

        <TableContainer
          component={Paper}
          elevation={0}
          sx={{ borderRadius: 0 }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="simple table" size="medium">
            <TableHead>
              <TableRowCustom fontWeight={600}>
                <TableCell>No</TableCell>
                <TableCell>Dessert (100g serving)</TableCell>
                <TableCell align="right">Calories</TableCell>
                <TableCell align="right">Fat&nbsp;(g)</TableCell>
                <TableCell align="right">Carbs&nbsp;(g)</TableCell>
                <TableCell align="right">Protein&nbsp;(g)</TableCell>
              </TableRowCustom>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <TableRowCustom hover key={row.name}>
                  <TableCell component="th" scope="row">
                    {index + 1}
                  </TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell align="right">{row.calories}</TableCell>
                  <TableCell align="right">{row.fat}</TableCell>
                  <TableCell align="right">{row.carbs}</TableCell>
                  <TableCell align="right">{row.protein}</TableCell>
                </TableRowCustom>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <PaginationTable rows={rows} />
      </Box>
    </Fragment>
  );
}
