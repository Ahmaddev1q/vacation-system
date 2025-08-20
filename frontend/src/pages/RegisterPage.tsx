// src/pages/RegisterPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Snackbar,
  InputAdornment,
  IconButton,
  CircularProgress,
  Grid,
  Container,
  useTheme,
  useMediaQuery,
  Fade
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import MosqueIcon from "@mui/icons-material/Mosque";
import { registerUser } from "../services/usersService";

export default function RegisterPage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle register
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      // Frontend validation
      if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.password)
        throw new Error("All fields are required");
      if (form.password.length < 6)
        throw new Error("Password must be at least 6 characters");

      // Call backend API
      await registerUser({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      setSuccess("Account created successfully! You can now sign in.");
      setTimeout(() => navigate("/login"), 1600);
    } catch (err: any) {
      // منطق الخطأ الاحترافي
      const msg = (typeof err?.response?.data === "string" && err.response.data.includes("Email already exists")) ||
        (typeof err?.message === "string" && err.message.includes("Email already exists")) ||
        err?.response?.status === 500
        ? "This email is already registered"
        : (err?.message || "Registration failed");
      setError(msg);
    }
    setLoading(false);
  };

  return (
    <Box 
      minHeight="100vh" 
      sx={{
        background: "linear-gradient(135deg, #FDF8F0 0%, #F5E6D3 50%, #E8D5B7 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        py: { xs: 2, sm: 3, md: 4 },
        px: { xs: 1, sm: 2, md: 3 }
      }}
    >
      {/* Floating Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: { xs: 60, sm: 80, md: 100 },
          height: { xs: 60, sm: 80, md: 100 },
          borderRadius: "50%",
          background: "rgba(212, 175, 55, 0.1)",
          animation: "float 6s ease-in-out infinite"
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          right: "15%",
          width: { xs: 40, sm: 50, md: 60 },
          height: { xs: 40, sm: 50, md: 60 },
          borderRadius: "50%",
          background: "rgba(212, 175, 55, 0.08)",
          animation: "float 8s ease-in-out infinite reverse"
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "20%",
          left: "20%",
          width: { xs: 50, sm: 70, md: 90 },
          height: { xs: 50, sm: 70, md: 90 },
          borderRadius: "50%",
          background: "rgba(212, 175, 55, 0.06)",
          animation: "float 7s ease-in-out infinite"
        }}
      />

      <Container 
        maxWidth={false}
        sx={{
          px: { xs: 1, sm: 2, md: 3, lg: 4 },
          mx: 'auto',
          width: '100%'
        }}
      >
        <Fade in timeout={800}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "100vh"
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4, md: 5 },
                borderRadius: { xs: 3, sm: 4, md: 6 },
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                border: "2px solid rgba(212, 175, 55, 0.2)",
                boxShadow: "0 20px 40px rgba(212, 175, 55, 0.15)",
                maxWidth: { xs: "95%", sm: 550, md: 600 },
                width: "100%",
                position: "relative",
                overflow: "hidden",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "linear-gradient(90deg, #D4AF37, #B8941F, #A67C00, #8B4513)"
                }
              }}
            >
              {/* Logo Section */}
              <Box sx={{ textAlign: "center", mb: { xs: 3, sm: 4 } }}>
                <Box
                  sx={{
                    width: { xs: 80, sm: 90, md: 100 },
                    height: { xs: 80, sm: 90, md: 100 },
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: { xs: 2, sm: 3 },
                    boxShadow: "0 8px 32px rgba(212, 175, 55, 0.3)",
                    animation: "pulse 2s ease-in-out infinite",
                    border: "3px solid rgba(255, 255, 255, 0.2)"
                  }}
                >
                  <MosqueIcon sx={{ 
                    fontSize: { xs: 40, sm: 45, md: 50 }, 
                    color: "#1A1A1A" 
                  }} />
                </Box>
                
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    mb: 1,
                    fontFamily: '"Playfair Display", serif',
                    fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }
                  }}
                >
                  Join Holy Land Heritage
                </Typography>
                
                <Typography
                  variant="h6"
                  sx={{
                    color: "#8B7355",
                    fontWeight: 500,
                    fontFamily: '"Inter", sans-serif',
                    fontSize: { xs: "1rem", sm: "1.1rem", md: "1.25rem" }
                  }}
                >
                  Create your sacred pilgrimage account
                </Typography>
              </Box>

              <form onSubmit={handleSubmit} autoComplete="off">
                <Grid container spacing={{ xs: 2, sm: 3 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      name="firstName"
                      label="First Name"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon sx={{ color: "#D4AF37", fontSize: { xs: 20, sm: 22, md: 24 } }} />
                          </InputAdornment>
                        ),
                        sx: {
                          borderRadius: 3,
                          background: "rgba(255, 255, 255, 0.9)",
                          border: "2px solid rgba(212, 175, 55, 0.2)",
                          "&:hover": {
                            borderColor: "rgba(212, 175, 55, 0.4)"
                          },
                          "&.Mui-focused": {
                            borderColor: "#D4AF37",
                            boxShadow: "0 0 0 2px rgba(212, 175, 55, 0.2)"
                          }
                        }
                      }}
                      InputLabelProps={{
                        sx: {
                          color: "#8B7355",
                          fontWeight: 600,
                          fontFamily: '"Inter", sans-serif',
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          "&.Mui-focused": {
                            color: "#D4AF37"
                          }
                        }
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          fontFamily: '"Inter", sans-serif'
                        }
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      name="lastName"
                      label="Last Name"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon sx={{ color: "#D4AF37", fontSize: { xs: 20, sm: 22, md: 24 } }} />
                          </InputAdornment>
                        ),
                        sx: {
                          borderRadius: 3,
                          background: "rgba(255, 255, 255, 0.9)",
                          border: "2px solid rgba(212, 175, 55, 0.2)",
                          "&:hover": {
                            borderColor: "rgba(212, 175, 55, 0.4)"
                          },
                          "&.Mui-focused": {
                            borderColor: "#D4AF37",
                            boxShadow: "0 0 0 2px rgba(212, 175, 55, 0.2)"
                          }
                        }
                      }}
                      InputLabelProps={{
                        sx: {
                          color: "#8B7355",
                          fontWeight: 600,
                          fontFamily: '"Inter", sans-serif',
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          "&.Mui-focused": {
                            color: "#D4AF37"
                          }
                        }
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          fontFamily: '"Inter", sans-serif'
                        }
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="email"
                      type="email"
                      label="Email Address"
                      value={form.email}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailIcon sx={{ color: "#D4AF37", fontSize: { xs: 20, sm: 22, md: 24 } }} />
                          </InputAdornment>
                        ),
                        sx: {
                          borderRadius: 3,
                          background: "rgba(255, 255, 255, 0.9)",
                          border: "2px solid rgba(212, 175, 55, 0.2)",
                          "&:hover": {
                            borderColor: "rgba(212, 175, 55, 0.4)"
                          },
                          "&.Mui-focused": {
                            borderColor: "#D4AF37",
                            boxShadow: "0 0 0 2px rgba(212, 175, 55, 0.2)"
                          }
                        }
                      }}
                      InputLabelProps={{
                        sx: {
                          color: "#8B7355",
                          fontWeight: 600,
                          fontFamily: '"Inter", sans-serif',
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          "&.Mui-focused": {
                            color: "#D4AF37"
                          }
                        }
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          fontFamily: '"Inter", sans-serif'
                        }
                      }}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="password"
                      type={showPassword ? "text" : "password"}
                      label="Password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockIcon sx={{ color: "#D4AF37", fontSize: { xs: 20, sm: 22, md: 24 } }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                              sx={{ color: "#8B7355" }}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                        sx: {
                          borderRadius: 3,
                          background: "rgba(255, 255, 255, 0.9)",
                          border: "2px solid rgba(212, 175, 55, 0.2)",
                          "&:hover": {
                            borderColor: "rgba(212, 175, 55, 0.4)"
                          },
                          "&.Mui-focused": {
                            borderColor: "#D4AF37",
                            boxShadow: "0 0 0 2px rgba(212, 175, 55, 0.2)"
                          }
                        }
                      }}
                      InputLabelProps={{
                        sx: {
                          color: "#8B7355",
                          fontWeight: 600,
                          fontFamily: '"Inter", sans-serif',
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          "&.Mui-focused": {
                            color: "#D4AF37"
                          }
                        }
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          fontFamily: '"Inter", sans-serif'
                        }
                      }}
                    />
                  </Grid>
                </Grid>

                {error && (
                  <Box
                    sx={{
                      mt: { xs: 2, sm: 3 },
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: 3,
                      background: "rgba(220, 20, 60, 0.1)",
                      border: "2px solid #DC143C",
                      color: "#DC143C",
                      fontFamily: '"Inter", sans-serif',
                      fontSize: { xs: "0.85rem", sm: "0.9rem" },
                      textAlign: "center"
                    }}
                  >
                    {error}
                  </Box>
                )}

                {success && (
                  <Box
                    sx={{
                      mt: { xs: 2, sm: 3 },
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: 3,
                      background: "rgba(34, 197, 94, 0.1)",
                      border: "2px solid #22c55e",
                      color: "#22c55e",
                      fontFamily: '"Inter", sans-serif',
                      fontSize: { xs: "0.85rem", sm: "0.9rem" },
                      textAlign: "center"
                    }}
                  >
                    {success}
                  </Box>
                )}

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PersonAddAltIcon />}
                  sx={{
                    mt: { xs: 3, sm: 4 },
                    py: { xs: 1.5, sm: 2 },
                    borderRadius: 3,
                    background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                    color: "#1A1A1A",
                    fontWeight: 700,
                    fontSize: { xs: "1rem", sm: "1.1rem" },
                    fontFamily: '"Inter", sans-serif',
                    textTransform: "none",
                    boxShadow: "0 4px 12px rgba(212, 175, 55, 0.3)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 20px rgba(212, 175, 55, 0.4)"
                    },
                    "&:disabled": {
                      opacity: 0.7
                    }
                  }}
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </Button>
              </form>

              <Box sx={{ mt: { xs: 3, sm: 4 }, textAlign: "center" }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#8B7355",
                    fontFamily: '"Inter", sans-serif',
                    fontSize: { xs: "0.85rem", sm: "0.9rem" },
                    mb: 1
                  }}
                >
                  Already have an account?
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<LoginIcon />}
                  onClick={() => navigate("/login")}
                  sx={{
                    borderRadius: 3,
                    borderColor: "rgba(212, 175, 55, 0.3)",
                    color: "#8B7355",
                    fontWeight: 600,
                    fontFamily: '"Inter", sans-serif',
                    fontSize: { xs: "0.9rem", sm: "1rem" },
                    textTransform: "none",
                    "&:hover": {
                      borderColor: "#D4AF37",
                      background: "rgba(212, 175, 55, 0.05)",
                      transform: "translateY(-1px)"
                    }
                  }}
                >
                  Sign In
                </Button>
              </Box>
            </Paper>
          </Box>
        </Fade>
      </Container>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </Box>
  );
}
