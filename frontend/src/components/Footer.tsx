import React from "react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Divider,
  useTheme,
  useMediaQuery,
  Link,
  Stack
} from "@mui/material";
import MosqueIcon from "@mui/icons-material/Mosque";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import StarIcon from "@mui/icons-material/Star";

export default function Footer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        background: "linear-gradient(135deg, #FDF8F0 0%, #F5E6D3 50%, #E8D5B7 100%)",
        borderTop: "2px solid",
        borderColor: "rgba(212, 175, 55, 0.3)",
        py: { xs: 3, sm: 4, md: 5, lg: 6 },
        px: { xs: 1, sm: 2, md: 3 },
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, #D4AF37, #B8941F, #A67C00, #8B4513)"
        }
      }}
    >
      {/* Floating Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: { xs: 40, sm: 50, md: 60 },
          height: { xs: 40, sm: 50, md: 60 },
          borderRadius: "50%",
          background: "rgba(212, 175, 55, 0.1)",
          animation: "float 8s ease-in-out infinite"
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "30%",
          right: "15%",
          width: { xs: 30, sm: 35, md: 40 },
          height: { xs: 30, sm: 35, md: 40 },
          borderRadius: "50%",
          background: "rgba(212, 175, 55, 0.1)",
          animation: "float 6s ease-in-out infinite reverse"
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
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "center" : "flex-start",
            gap: { xs: 4, sm: 5, md: 6 },
            textAlign: isMobile ? "center" : "left"
          }}
        >
          {/* Logo and Description */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? "100%" : 400 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: { xs: 2, sm: 3 }, justifyContent: isMobile ? "center" : "flex-start" }}>
              <Box
                sx={{
                  width: { xs: 40, sm: 44, md: 48 },
                  height: { xs: 40, sm: 44, md: 48 },
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mr: { xs: 1.5, sm: 2 },
                  boxShadow: "0 4px 12px rgba(212, 175, 55, 0.3)",
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 6px 16px rgba(212, 175, 55, 0.4)"
                  }
                }}
              >
                <MosqueIcon sx={{ fontSize: { xs: 20, sm: 22, md: 24 }, color: "#1A1A1A" }} />
              </Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: '"Playfair Display", serif',
                  fontSize: { xs: "1.25rem", sm: "1.5rem", md: "1.75rem" }
                }}
              >
                Holy Land Heritage
              </Typography>
            </Box>
            
            <Typography
              variant="body1"
              sx={{
                mb: { xs: 2, sm: 3 },
                lineHeight: 1.6,
                fontWeight: 500,
                color: "#8B7355",
                fontFamily: '"Inter", sans-serif',
                fontSize: { xs: "0.875rem", sm: "0.9rem", md: "1rem" }
              }}
            >
              Experience the sacred heritage of the Holy Land with our premium pilgrimage services. 
              Discover ancient sites and spiritual destinations that connect you to divine history.
            </Typography>


          </Box>

          {/* Quick Links */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? "100%" : 300 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: { xs: 2, sm: 3 },
                color: "#2C1810",
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" }
              }}
            >
              Quick Links
            </Typography>
            
            <Stack spacing={{ xs: 1.5, sm: 2 }}>
              <Link
                href="/vacations"
                sx={{
                  color: "#8B7355",
                  textDecoration: "none",
                  fontWeight: 500,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: { xs: "0.875rem", sm: "0.9rem", md: "1rem" },
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    color: "#D4AF37",
                    transform: "translateX(4px)"
                  }
                }}
              >
                Explore Vacations
              </Link>
              <Link
                href="/admin"
                sx={{
                  color: "#8B7355",
                  textDecoration: "none",
                  fontWeight: 500,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: { xs: "0.875rem", sm: "0.9rem", md: "1rem" },
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    color: "#D4AF37",
                    transform: "translateX(4px)"
                  }
                }}
              >
                Admin Dashboard
              </Link>
              <Link
                href="/reports"
                sx={{
                  color: "#8B7355",
                  textDecoration: "none",
                  fontWeight: 500,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: { xs: "0.875rem", sm: "0.9rem", md: "1rem" },
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    color: "#D4AF37",
                    transform: "translateX(4px)"
                  }
                }}
              >
                Analytics Reports
              </Link>
              <Link
                href="/login"
                sx={{
                  color: "#8B7355",
                  textDecoration: "none",
                  fontWeight: 500,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: { xs: "0.875rem", sm: "0.9rem", md: "1rem" },
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    color: "#D4AF37",
                    transform: "translateX(4px)"
                  }
                }}
              >
                Login
              </Link>
            </Stack>
          </Box>

          {/* Technology Stack */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? "100%" : 300 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: { xs: 2, sm: 3 },
                color: "#2C1810",
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" }
              }}
            >
              Built With
            </Typography>
            
            <Stack spacing={{ xs: 1.5, sm: 2 }}>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <Box
                  sx={{
                    width: { xs: 6, sm: 7, md: 8 },
                    height: { xs: 6, sm: 7, md: 8 },
                    borderRadius: "50%",
                    background: "#D4AF37"
                  }}
                />
                React 18 + TypeScript
              </Box>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <Box
                  sx={{
                    width: { xs: 6, sm: 7, md: 8 },
                    height: { xs: 6, sm: 7, md: 8 },
                    borderRadius: "50%",
                    background: "#f59e0b"
                  }}
                />
                Material-UI (MUI) v5
              </Box>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <Box
                  sx={{
                    width: { xs: 6, sm: 7, md: 8 },
                    height: { xs: 6, sm: 7, md: 8 },
                    borderRadius: "50%",
                    background: "#10b981"
                  }}
                />
                Node.js + Express
              </Box>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <Box
                  sx={{
                    width: { xs: 6, sm: 7, md: 8 },
                    height: { xs: 6, sm: 7, md: 8 },
                    borderRadius: "50%",
                    background: "#ef4444"
                  }}
                />
                MySQL Database
              </Box>
            </Stack>
          </Box>

          {/* Contact Information */}
          <Box sx={{ flex: 1, maxWidth: isMobile ? "100%" : 300 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: { xs: 2, sm: 3 },
                color: "#2C1810",
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" }
              }}
            >
              Contact Me
            </Typography>
            
            <Stack spacing={{ xs: 1.5, sm: 2 }}>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <PhoneIcon sx={{ 
                  fontSize: { xs: 16, sm: 18, md: 20 }, 
                  color: "#D4AF37" 
                }} />
                <Link
                  href="tel:+97252544024"
                  sx={{
                    color: "#8B7355",
                    textDecoration: "none",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      color: "#D4AF37",
                      transform: "translateX(4px)"
                    }
                  }}
                >
                  +972 52-544-024
                </Link>
              </Box>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <EmailIcon sx={{ 
                  fontSize: { xs: 16, sm: 18, md: 20 }, 
                  color: "#D4AF37" 
                }} />
                <Link
                  href="mailto:ahmad.stackdev1@gmail.com"
                  sx={{
                    color: "#8B7355",
                    textDecoration: "none",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      color: "#D4AF37",
                      transform: "translateX(4px)"
                    }
                  }}
                >
                  ahmad.stackdev1@gmail.com
                </Link>
              </Box>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <LinkedInIcon sx={{ 
                  fontSize: { xs: 16, sm: 18, md: 20 }, 
                  color: "#D4AF37" 
                }} />
                <Link
                  href="https://www.linkedin.com/in/ahmad-abu-snaineh-476439341/"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "#8B7355",
                    textDecoration: "none",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      color: "#D4AF37",
                      transform: "translateX(4px)"
                    }
                  }}
                >
                  Ahmad Abu Sneineh
                </Link>
              </Box>
              <Box
                sx={{
                  color: "#8B7355",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.875rem" },
                  lineHeight: 1.43,
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                <GitHubIcon sx={{ 
                  fontSize: { xs: 16, sm: 18, md: 20 }, 
                  color: "#D4AF37" 
                }} />
                <Link
                  href="https://github.com/Ahmaddev1q"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "#8B7355",
                    textDecoration: "none",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                      color: "#D4AF37",
                      transform: "translateX(4px)"
                    }
                  }}
                >
                  Ahmaddev1q
                </Link>
              </Box>
            </Stack>
          </Box>
        </Box>

        {/* Motivational Quote - Centered */}
        <Box sx={{ 
          my: { xs: 4, sm: 5, md: 6 },
          textAlign: "center",
          px: { xs: 2, sm: 3, md: 4 }
        }}>
          <Box sx={{ 
            p: { xs: 3, sm: 4, md: 5 },
            borderRadius: 3,
            background: "rgba(212, 175, 55, 0.08)",
            border: "2px solid rgba(212, 175, 55, 0.15)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)",
            maxWidth: 800,
            mx: "auto"
          }}>
            <Typography
              variant="h5"
              sx={{
                fontStyle: "italic",
                color: "#2C1810",
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: "1.25rem", sm: "1.5rem", md: "1.75rem", lg: "2rem" },
                fontWeight: 600,
                lineHeight: 1.4,
                mb: 2
              }}
            >
              "The world is a book, and those who do not travel read only one page."
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" }
              }}
            >
              - Saint Augustine
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: { xs: 3, sm: 4 }, borderColor: "rgba(212, 175, 55, 0.2)" }} />

        {/* Copyright Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: { xs: 2, sm: 3 },
            textAlign: isMobile ? "center" : "left"
          }}
        >
          <Typography
            variant="body2"
            sx={{ 
              fontWeight: 500,
              color: "#8B7355",
              fontFamily: '"Inter", sans-serif',
              fontSize: { xs: "0.8rem", sm: "0.875rem", md: "1rem" }
            }}
          >
            © {currentYear} Holy Land Heritage. All rights reserved.
          </Typography>
          
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <StarIcon sx={{ 
              fontSize: { xs: 16, sm: 18, md: 20 }, 
              color: "#D4AF37" 
            }} />
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontFamily: '"Inter", sans-serif',
                fontSize: { xs: "0.8rem", sm: "0.875rem", md: "1rem" }
              }}
            >
              Crafted with passion by Ahmad Abu Sneineh
            </Typography>
          </Box>
        </Box>
      </Container>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </Box>
  );
} 