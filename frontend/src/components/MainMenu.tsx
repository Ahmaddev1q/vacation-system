import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Avatar,
  useTheme,
  useMediaQuery,
  Chip,
  Container
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssessmentIcon from "@mui/icons-material/Assessment";
import LogoutIcon from "@mui/icons-material/Logout";
import MosqueIcon from "@mui/icons-material/Mosque";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// تعريف القوائم بناءً على الدور
const menuItems = {
  guest: [
    { label: "Login", path: "/login", icon: "login" },
    { label: "Register", path: "/register", icon: "register" }
  ],
  user: [
    { label: "Vacations", path: "/vacations", icon: "vacations" },
    { label: "Logout", path: "/logout", icon: "logout" }
  ],
  admin: [
    { label: "Vacations", path: "/vacations", icon: "vacations" },
    { label: "Dashboard", path: "/admin", icon: "dashboard" },
    { label: "Reports", path: "/reports", icon: "reports" },
    { label: "Logout", path: "/logout", icon: "logout" }
  ]
};

// دالة لاستخراج أول حرفين من الاسم (مثال: TM)
function initials(fullName: string): string {
  if (!fullName) return "U";
  const arr = fullName.trim().split(" ").filter(Boolean);
  if (arr.length === 0) return "U";
  if (arr.length === 1) return arr[0][0] ? arr[0][0].toUpperCase() : "U";
  return ((arr[0][0] ? arr[0][0].toUpperCase() : "U") + (arr[arr.length - 1][0] ? arr[arr.length - 1][0].toUpperCase() : "U"));
}

interface MainMenuProps {
  setMode: (mode: 'light' | 'dark') => void;
  mode: 'light' | 'dark';
}

export default function MainMenu({ setMode, mode }: MainMenuProps) {
  const { token, fullName, role, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  // حدد عناصر القائمة حسب الدور
  let items;
  if (!token) items = menuItems.guest;
  else if (role === "admin") items = menuItems.admin;
  else items = menuItems.user;

  // القائمة المنسدلة للهامبرغر
  const handleMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = (path?: string) => {
    setAnchorEl(null);
    if (path) {
      if (path === "/logout") {
        logout();
        navigate("/login");
      } else {
        navigate(path);
      }
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "dashboard": return <DashboardIcon />;
      case "reports": return <AssessmentIcon />;
      case "logout": return <LogoutIcon />;
      default: return null;
    }
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="default"
      sx={{
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "2px solid rgba(212, 175, 55, 0.2)",
        boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)"
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ minHeight: { xs: 64, md: 80 }, px: { xs: 1, md: 2 } }}>
          {/* Logo/Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mr: 2,
                cursor: 'pointer',
                boxShadow: "0 4px 12px rgba(212, 175, 55, 0.3)",
                transition: "all 0.2s ease-in-out",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 6px 16px rgba(212, 175, 55, 0.4)"
                }
              }}
              onClick={() => navigate('/vacations')}
              title="Holy Land Heritage Home"
            >
              <MosqueIcon sx={{ fontSize: 24, color: "#1A1A1A" }} />
            </Box>
            <Typography
              variant="h5"
              sx={{
                cursor: 'pointer',
                fontWeight: 700,
                background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: '"Playfair Display", serif'
              }}
              onClick={() => navigate('/vacations')}
            >
              Holy Land Heritage
            </Typography>
          </Box>

          {/* Desktop buttons */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {items.map((item) => (
                <Button
                  key={item.label}
                  color="primary"
                  variant={item.label === 'Logout' ? 'outlined' : 'contained'}
                  onClick={() => handleClose(item.path)}
                  startIcon={getIcon(item.icon)}
                  sx={{
                    borderRadius: 4,
                    px: 3,
                    py: 1.5,
                    fontWeight: 600,
                    textTransform: "none",
                    fontSize: "0.875rem",
                    fontFamily: '"Inter", sans-serif',
                    ...(item.label === 'Logout' ? {
                      borderWidth: "2px",
                      borderColor: "#DC143C",
                      color: "#DC143C",
                      "&:hover": {
                        borderWidth: "2px",
                        background: "rgba(220, 20, 60, 0.08)"
                      }
                    } : {
                      background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                      color: "#1A1A1A",
                      "&:hover": {
                        background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)",
                        transform: "translateY(-2px)"
                      }
                    })
                  }}
                >
                  {item.label}
                </Button>
              ))}
              
              {/* زر تبديل الوضع الليلي */}
                              <IconButton
                sx={{
                  ml: 1,
                  borderRadius: 4,
                  background: "rgba(212, 175, 55, 0.08)",
                  boxShadow: "0 2px 8px rgba(212, 175, 55, 0.15)",
                  transition: "all 0.2s ease-in-out",
                  color: "#D4AF37",
                  "&:hover": {
                    background: "rgba(212, 175, 55, 0.15)",
                    transform: "scale(1.05)"
                  }
                }}
                onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
                color="primary"
                title={mode === 'light' ? 'Enable dark mode' : 'Enable light mode'}
              >
                {mode === 'light' ? <Brightness4Icon fontSize="medium" /> : <Brightness7Icon fontSize="medium" />}
              </IconButton>

              {/* اسم وصورة المستخدم */}
              {token && (
                <Box sx={{ ml: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar 
                    sx={{ 
                      width: 48, 
                      height: 48, 
                      background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                      fontWeight: 700, 
                      boxShadow: "0 4px 12px rgba(212, 175, 55, 0.3)",
                      fontSize: 20,
                      color: "#1A1A1A"
                    }}
                  >
                    {initials(fullName || "")}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" fontWeight={700} color="text.primary" sx={{ fontSize: 16 }}>
                      {fullName}
                    </Typography>
                    <Chip
                      label={role}
                      size="small"
                      sx={{
                        background: role === "admin" 
                          ? "linear-gradient(135deg, #DC143C 0%, #B22222 100%)"
                          : "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                        color: role === "admin" ? "white" : "#1A1A1A",
                        fontWeight: 600,
                        fontSize: "0.75rem",
                        height: 20
                      }}
                    />
                  </Box>
                </Box>
              )}
            </Box>
          )}

          {/* Mobile: Hamburger menu */}
          {isMobile && (
            <>
              <IconButton 
                size="large" 
                color="primary" 
                onClick={handleMenu} 
                edge="end" 
                sx={{ 
                  borderRadius: 4, 
                  background: "rgba(212, 175, 55, 0.08)", 
                  boxShadow: "0 2px 8px rgba(212, 175, 55, 0.15)",
                  transition: "all 0.2s ease-in-out",
                  color: "#D4AF37",
                  "&:hover": {
                    background: "rgba(212, 175, 55, 0.15)",
                    transform: "scale(1.05)"
                  }
                }}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => handleClose()}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                PaperProps={{ 
                  sx: { 
                    borderRadius: 4, 
                    boxShadow: "0 10px 25px rgba(212, 175, 55, 0.15)",
                    minWidth: 200,
                    mt: 1,
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(20px)",
                    border: "2px solid rgba(212, 175, 55, 0.2)"
                  } 
                }}
              >
                {items.map((item) => (
                  <MenuItem 
                    key={item.label} 
                    onClick={() => handleClose(item.path)} 
                    sx={{ 
                      fontWeight: 600, 
                      fontSize: 16, 
                      borderRadius: 3, 
                      m: 0.5,
                      py: 1.5,
                      transition: "all 0.2s ease-in-out",
                      color: "#2C1810",
                      fontFamily: '"Inter", sans-serif',
                      "&:hover": {
                        background: "rgba(212, 175, 55, 0.08)"
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                      {getIcon(item.icon)}
                      {item.label}
                    </Box>
                  </MenuItem>
                ))}
                <MenuItem 
                  onClick={() => setMode(mode === 'light' ? 'dark' : 'light')} 
                  sx={{ 
                    fontWeight: 600, 
                    fontSize: 16, 
                    borderRadius: 3, 
                    m: 0.5,
                    py: 1.5,
                    transition: "all 0.2s ease-in-out",
                    color: "#2C1810",
                    fontFamily: '"Inter", sans-serif',
                    "&:hover": {
                      background: "rgba(212, 175, 55, 0.08)"
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {mode === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
                    {mode === 'light' ? 'Dark mode' : 'Light mode'}
                  </Box>
                </MenuItem>
                {token && (
                  <MenuItem 
                    disabled 
                    sx={{ 
                      opacity: 1, 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 2,
                      mt: 1,
                      borderTop: "1px solid",
                      borderColor: "divider",
                      pt: 2
                    }}
                  >
                    <Avatar 
                      sx={{ 
                        width: 40, 
                        height: 40, 
                        background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                        fontWeight: 700, 
                        fontSize: 18,
                        boxShadow: "0 2px 8px rgba(212, 175, 55, 0.3)",
                        color: "#1A1A1A"
                      }}
                    >
                      {initials(fullName || "")}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={600} color="text.primary">
                        {fullName}
                      </Typography>
                      <Chip
                        label={role}
                        size="small"
                        sx={{
                          background: role === "admin" 
                            ? "linear-gradient(135deg, #DC143C 0%, #B22222 100%)"
                            : "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                          color: role === "admin" ? "white" : "#1A1A1A",
                          fontWeight: 600,
                          fontSize: "0.7rem",
                          height: 18
                        }}
                      />
                    </Box>
                  </MenuItem>
                )}
              </Menu>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
