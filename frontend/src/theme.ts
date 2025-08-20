// src/theme.ts
import { createTheme, alpha } from "@mui/material/styles";

const getDesignTokens = (mode: "light" | "dark") => ({
  palette: {
    mode,
    primary: {
      main: "#6366f1", // Indigo 500
      light: "#818cf8",
      dark: "#4f46e5",
      contrastText: "#ffffff"
    },
    secondary: {
      main: "#f59e0b", // Amber 500
      light: "#fbbf24",
      dark: "#d97706",
      contrastText: "#ffffff"
    },
    success: {
      main: "#10b981", // Emerald 500
      light: "#34d399",
      dark: "#059669"
    },
    error: {
      main: "#ef4444", // Red 500
      light: "#f87171",
      dark: "#dc2626"
    },
    warning: {
      main: "#f97316", // Orange 500
      light: "#fb923c",
      dark: "#ea580c"
    },
    info: {
      main: "#06b6d4", // Cyan 500
      light: "#22d3ee",
      dark: "#0891b2"
    },
    background: {
      default: mode === "light" ? "#f8fafc" : "#f5f5f5",
      paper: mode === "light" ? "#ffffff" : "#ffffff"
    },
    text: {
      primary: mode === "light" ? "#1e293b" : "#333333",
      secondary: mode === "light" ? "#64748b" : "#666666"
    },
    divider: mode === "light" ? "#e2e8f0" : "#333333"
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { 
      fontWeight: 700,
      fontSize: "2.5rem",
      lineHeight: 1.2,
      letterSpacing: "-0.02em"
    },
    h2: { 
      fontWeight: 700,
      fontSize: "2rem",
      lineHeight: 1.3,
      letterSpacing: "-0.01em"
    },
    h3: { 
      fontWeight: 600,
      fontSize: "1.75rem",
      lineHeight: 1.4
    },
    h4: { 
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: 1.4
    },
    h5: { 
      fontWeight: 600,
      fontSize: "1.25rem",
      lineHeight: 1.5
    },
    h6: { 
      fontWeight: 600,
      fontSize: "1.125rem",
      lineHeight: 1.5
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.6
    },
    button: { 
      fontWeight: 600,
      textTransform: "none" as React.CSSProperties['textTransform'],
      fontSize: "0.875rem"
    },
    caption: {
      fontSize: "0.75rem",
      fontWeight: 500
    }
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    "none",
    "0px 1px 2px rgba(0, 0, 0, 0.05)",
    "0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px rgba(0, 0, 0, 0.06)",
    "0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)",
    "0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)",
    "0px 20px 25px -5px rgba(0, 0, 0, 0.1), 0px 10px 10px -5px rgba(0, 0, 0, 0.04)",
    "0px 25px 50px -12px rgba(0, 0, 0, 0.25)",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none",
    "none"
  ] as ["none", string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string, string],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          fontWeight: 600,
          textTransform: "none" as React.CSSProperties['textTransform'],
          boxShadow: "none",
          padding: "12px 24px",
          fontSize: "0.875rem",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)"
          },
          "&:active": {
            transform: "translateY(0)"
          }
        },
        contained: {
          background: mode === "light" 
            ? "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
            : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
          "&:hover": {
            background: mode === "light"
              ? "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)"
              : "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)",
            boxShadow: mode === "light"
              ? "0 4px 12px rgba(99, 102, 241, 0.4)"
              : "0 4px 12px rgba(99, 102, 241, 0.6)"
          }
        },
        outlined: {
          borderWidth: "2px",
          "&:hover": {
            borderWidth: "2px"
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: mode === "light" 
            ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)"
            : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)",
          border: "1px solid",
          borderColor: mode === "light" ? "#e2e8f0" : "#e2e8f0",
          background: mode === "light" ? "#ffffff" : "#ffffff",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            boxShadow: mode === "light"
              ? "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)"
              : "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)",
            transform: "translateY(-4px)",
            borderColor: mode === "light" ? "#6366f1" : "#6366f1"
          }
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: mode === "light" ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(24px)",
          borderBottom: "1px solid",
          borderColor: mode === "light" ? "#e2e8f0" : "#e2e8f0",
          boxShadow: mode === "light"
            ? "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)"
            : "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)"
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          background: mode === "light" ? "#ffffff" : "#ffffff",
          boxShadow: mode === "light"
            ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)"
            : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)",
          border: "1px solid",
          borderColor: mode === "light" ? "#e2e8f0" : "#e2e8f0"
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            background: mode === "light" ? "#ffffff" : "#ffffff",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:hover": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#6366f1"
              }
            },
            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#6366f1",
                borderWidth: "2px"
              }
            }
          },
          "& .MuiInputLabel-root": {
            fontWeight: 500,
            color: mode === "light" ? "#64748b" : "#333333"
          },
          "& .MuiInputBase-input": {
            color: mode === "light" ? "#1e293b" : "#333333"
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: mode === "light" ? "#d1d5db" : "#d1d5db"
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          fontSize: "0.75rem",
          background: mode === "light" ? "#f1f5f9" : "#f1f5f9",
          color: mode === "light" ? "#1e293b" : "#1e293b",
          border: mode === "light" ? "1px solid #e2e8f0" : "1px solid #e2e8f0"
        }
      }
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          fontWeight: 700
        }
      }
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            transform: "scale(1.05)"
          }
        }
      }
    },
    MuiSnackbar: {
      styleOverrides: {
        root: {
          "& .MuiSnackbarContent-root": {
            borderRadius: 12,
            fontWeight: 500,
            background: mode === "light" ? "#ffffff" : "#ffffff",
            color: mode === "light" ? "#1e293b" : "#1e293b",
            boxShadow: mode === "light"
              ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)"
              : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)",
            border: "1px solid",
            borderColor: mode === "light" ? "#e2e8f0" : "#e2e8f0"
          }
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          background: mode === "light" ? "#ffffff" : "#ffffff",
          boxShadow: mode === "light"
            ? "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
            : "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          border: "1px solid",
          borderColor: mode === "light" ? "#e2e8f0" : "#e2e8f0"
        }
      }
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          background: mode === "light" ? "#ffffff" : "#ffffff",
          boxShadow: mode === "light"
            ? "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)"
            : "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)",
          border: "1px solid",
          borderColor: mode === "light" ? "#e2e8f0" : "#e2e8f0"
        }
      }
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: "2px 8px",
          transition: "all 0.2s ease-in-out",
          color: mode === "light" ? "#1e293b" : "#333333",
          background: mode === "light" ? "#ffffff" : "#ffffff",
          "&:hover": {
            backgroundColor: mode === "light" 
              ? alpha("#6366f1", 0.08)
              : alpha("#6366f1", 0.1)
          }
        }
      }
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          "& .MuiSelect-select": {
            color: mode === "light" ? "#1e293b" : "#333333"
          }
        }
      }
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          "& .MuiInputLabel-root": {
            color: mode === "light" ? "#64748b" : "#333333"
          }
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: mode === "light" ? "#64748b" : "#333333",
          "&.Mui-focused": {
            color: "#6366f1"
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          background: mode === "light" ? "#ffffff" : "#ffffff",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: mode === "light" ? "#d1d5db" : "#d1d5db"
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#6366f1"
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#6366f1"
          }
        }
      }
    }
  }
});

export default getDesignTokens;
