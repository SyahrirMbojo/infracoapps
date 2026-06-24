import { paperColorDark, paperColorLight } from "@/components/CustomCss";
import {
  createTheme,
  darkScrollbar,
  PaletteColorOptions,
  responsiveFontSizes,
} from "@mui/material";

export const listThemeColor = [
  "#2196F3",
  "#F44336",
  "#4CAF50",
  "#FF9800",
  "#CDDC39",
  "#009687",
];

export const initialThemeColor: PaletteColorOptions = {
  main: "#2196F3",
  contrastText: "#fefefe",
};

export const createdTheme = (primaryColor: PaletteColorOptions) =>
  responsiveFontSizes(
    createTheme({
      cssVariables: {
        colorSchemeSelector: "class",
        cssVarPrefix: "secret",
        disableCssColorScheme: true,
      },
      colorSchemes: {
        light: {
          palette: {
            primary: primaryColor,
            // background: {
            //   default: `linear-gradient(135deg, #e1e3e5 0%, var(--secret-palette-primary-light) 100%)`,
            // },
          },
        },
        dark: {
          palette: {
            primary: primaryColor,
            // background: {
            //   default:
            //     "linear-gradient(135deg, #424242 0%, var(--secret-palette-primary-dark) 100%)",
            // },
          },
        },
      },
      components: {
        MuiButton: {
          defaultProps: {
            disableElevation: true,
          },
          styleOverrides: {
            root: {
              textTransform: "none",
              borderRadius: 10,
            },
          },
        },
        MuiTextField: {
          defaultProps: {
            variant: "outlined",
            size: "small",
          },
        },
        MuiOutlinedInput: {
          styleOverrides: {
            root: {
              borderRadius: 10,
            },
          },
        },
        MuiPaper: {
          defaultProps: {
            elevation: 0,
          },
          styleOverrides: {
            root: ({ theme }) => [
              {
                borderRadius: 10,
                backgroundColor: paperColorLight,
                border: "none",
              },
              theme.applyStyles("dark", {
                backgroundColor: paperColorDark,
              }),
            ],
          },
        },
        MuiCssBaseline: {
          styleOverrides: (themeParam) => ({
            body: themeParam.palette.mode === "dark" ? darkScrollbar() : null,
          }),
        },
      },
    })
  );
