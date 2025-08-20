import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  CircularProgress,
  Tooltip,
  Container,
  useTheme,
  Fab,
  Pagination,
  Paper,
  useMediaQuery,
  Fade
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MosqueIcon from "@mui/icons-material/Mosque";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { getVacations, addVacation, updateVacation, deleteVacation } from "../services/vacationsService";
import type { Vacation } from "../services/types";
import { useAuth } from "../context/AuthContext";
import ImageModal from "../components/ImageModal";

/**
 * AdminDashboard: Full CRUD for vacations management (Admin only)
 */
export default function AdminDashboard() {
  const { token } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [vacations, setVacations] = useState<Vacation[]>([]);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success",
  });
  const [page, setPage] = useState(1);
  const [totalVacations, setTotalVacations] = useState(0);

  // Dialog States
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [editVacation, setEditVacation] = useState<Vacation | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [vacationToDelete, setVacationToDelete] = useState<Vacation | null>(null);

  // Vacation Form State
  const [form, setForm] = useState<Omit<Vacation, "id" | "followers" | "isFollowed"> & { id?: number; image?: File | null }>(
    {
      destination: "",
      description: "",
      startDate: "",
      endDate: "",
      price: 0,
      imageFileName: "",
      image: null,
      followersCount: 0
    }
  );
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string>("");
  
  // Image Modal State
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  // Fetch vacations from backend
  const fetchVacations = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const { vacations, totalCount } = await getVacations(token, page);
      setVacations(vacations);
      setTotalVacations(totalCount);
    } catch (e: any) {
      setSnackbar({ open: true, message: e.message || "Failed to load vacations", severity: "error" });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchVacations();
    // eslint-disable-next-line
  }, [token, page]);

  // Handlers
  const openAddDialog = () => {
    setForm({ destination: "", description: "", startDate: "", endDate: "", price: 0, imageFileName: "", image: null, followersCount: 0 });
    setImagePreview(null);
    setEditVacation(null);
    setFormDialogOpen(true);
  };

  const openEditDialog = (vac: Vacation) => {
    setForm({
      id: vac.id,
      destination: vac.destination,
      description: vac.description,
      startDate: vac.startDate.split("T")[0],
      endDate: vac.endDate.split("T")[0],
      price: vac.price,
      imageFileName: vac.imageFileName,
      image: null,
      followersCount: vac.followersCount
    });
    setImagePreview(vac.imageFileName ? `http://localhost:4000/uploads/images/${vac.imageFileName}` : null);
    setEditVacation(vac);
    setFormDialogOpen(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setFormLoading(true);
    setFormError("");

    try {
      if (editVacation) {
        await updateVacation(token, editVacation.id, form);
        setSnackbar({ open: true, message: "Vacation updated successfully.", severity: "success" });
      } else {
        await addVacation(token, form);
        setSnackbar({ open: true, message: "Vacation added successfully.", severity: "success" });
      }
      setFormDialogOpen(false);
      fetchVacations();
    } catch (e: any) {
      setFormError(e.message || "Failed to save vacation");
    } finally {
      setFormLoading(false);
    }
  };

  const confirmDelete = (vac: Vacation) => {
    setVacationToDelete(vac);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!token || !vacationToDelete) return;
    try {
      await deleteVacation(token, vacationToDelete.id);
      setSnackbar({ open: true, message: "Vacation deleted.", severity: "success" });
      setDeleteDialogOpen(false);
      setVacationToDelete(null);
      fetchVacations();
    } catch (e: any) {
      setSnackbar({ open: true, message: e.message || "Delete failed", severity: "error" });
    }
  };

  // Handle image click
  const handleImageClick = (imageUrl: string, destination: string) => {
    setSelectedImage({ url: imageUrl, title: destination });
    setImageModalOpen(true);
  };

  return (
    <Box sx={{ 
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FDF8F0 0%, #F5E6D3 50%, #E8D5B7 100%)",
      py: { xs: 2, sm: 3, md: 4, lg: 6 },
      px: { xs: 1, sm: 2, md: 3 }
    }}>
      <Container 
        maxWidth={false}
        sx={{
          px: { xs: 1, sm: 2, md: 3, lg: 4 },
          mx: 'auto',
          width: '100%'
        }}
      >
        {/* Header Section */}
        <Box textAlign="center" mb={{ xs: 4, sm: 5, md: 6 }}>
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
            variant="h1"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: { xs: 1, sm: 2 },
              fontFamily: '"Playfair Display", serif',
              fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.8rem", lg: "3.5rem" },
              px: { xs: 1, sm: 2 }
            }}
          >
            Holy Land Heritage
          </Typography>
          
          <Typography
            variant="h5"
            sx={{
              color: "#8B7355",
              fontWeight: 500,
              maxWidth: { xs: "100%", sm: 600, md: 700 },
              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.25rem" },
              px: { xs: 2, sm: 3 },
              mb: { xs: 3, sm: 4 },
              fontFamily: '"Inter", sans-serif',
              textAlign: "center",
              mx: "auto",
              display: "block"
            }}
          >
            Manage sacred destinations and pilgrimage experiences for the Holy Land
          </Typography>

          {/* Stats Cards */}
          <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: { xs: 3, sm: 4 }, justifyContent: 'center' }}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 3, md: 4 },
                  borderRadius: 4,
                  background: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(20px)",
                  border: "2px solid rgba(212, 175, 55, 0.2)",
                  textAlign: "center",
                  transition: "all 0.2s ease-in-out",
                  boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(212, 175, 55, 0.2)"
                  }
                }}
              >
                <Typography variant="h2" sx={{ 
                  color: "#D4AF37", 
                  fontWeight: 700, 
                  fontFamily: '"Playfair Display", serif',
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }
                }}>
                  {totalVacations}
                </Typography>
                <Typography variant="h6" sx={{ 
                  color: "#8B7355", 
                  fontWeight: 600, 
                  fontFamily: '"Inter", sans-serif',
                  fontSize: { xs: "0.9rem", sm: "1rem", md: "1.25rem" }
                }}>
                  Total Destinations
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(20px)",
                  border: "2px solid rgba(212, 175, 55, 0.2)",
                  textAlign: "center",
                  transition: "all 0.2s ease-in-out",
                  boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(212, 175, 55, 0.2)"
                  }
                }}
              >
                <Typography variant="h2" sx={{ color: "#10B981", fontWeight: 700, fontFamily: '"Playfair Display", serif' }}>
                  {vacations.filter(v => new Date(v.startDate) > new Date()).length}
                </Typography>
                <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
                  Upcoming
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(20px)",
                  border: "2px solid rgba(212, 175, 55, 0.2)",
                  textAlign: "center",
                  transition: "all 0.2s ease-in-out",
                  boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(212, 175, 55, 0.2)"
                  }
                }}
              >
                <Typography variant="h2" sx={{ color: "#3B82F6", fontWeight: 700, fontFamily: '"Playfair Display", serif' }}>
                  {vacations.reduce((sum, v) => sum + (v.followersCount || 0), 0)}
                </Typography>
                <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
                  Total Followers
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: "rgba(255, 255, 255, 0.9)",
                  backdropFilter: "blur(20px)",
                  border: "2px solid rgba(212, 175, 55, 0.2)",
                  textAlign: "center",
                  transition: "all 0.2s ease-in-out",
                  boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(212, 175, 55, 0.2)"
                  }
                }}
              >
                <Typography variant="h2" sx={{ color: "#F59E0B", fontWeight: 700, fontFamily: '"Playfair Display", serif' }}>
                  ${vacations.reduce((sum, v) => sum + v.price, 0).toLocaleString()}
                </Typography>
                <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
                  Total Value
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* Add Vacation FAB */}
        <Fab
          color="primary"
          aria-label="add vacation"
          sx={{
            position: "fixed",
            bottom: { xs: 16, sm: 24, md: 32 },
            right: { xs: 16, sm: 24, md: 32 },
            zIndex: 1200,
            background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
            color: "#1A1A1A",
            boxShadow: "0 8px 32px rgba(212, 175, 55, 0.3)",
            width: { xs: 56, sm: 64 },
            height: { xs: 56, sm: 64 },
            "&:hover": {
              background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)",
              transform: "scale(1.05)"
            }
          }}
          onClick={openAddDialog}
        >
          <AddIcon sx={{ fontSize: { xs: 24, sm: 28 } }} />
        </Fab>

        {/* Loading State */}
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
            <Box textAlign="center">
              <CircularProgress 
                size={60} 
                sx={{
                  color: "primary.main",
                  mb: 2
                }}
              />
              <Typography variant="h6" color="text.secondary" fontWeight={600}>
                Loading vacations...
              </Typography>
            </Box>
          </Box>
        ) : (
          <Fade in={!loading} timeout={500}>
            <Box sx={{ 
              display: 'grid', 
              gridTemplateColumns: { 
                xs: '1fr', 
                sm: 'repeat(2, 1fr)', 
                md: 'repeat(2, 1fr)', 
                lg: 'repeat(3, 1fr)', 
                xl: 'repeat(4, 1fr)' 
              }, 
              gap: { xs: 2, sm: 2, md: 3 },
              justifyItems: 'center'
            }}>
              {(!Array.isArray(vacations) || vacations.length === 0) ? (
                <Box sx={{ gridColumn: '1 / -1' }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 6,
                      borderRadius: 4,
                      background: "rgba(255, 255, 255, 0.9)",
                      backdropFilter: "blur(20px)",
                      border: "2px solid rgba(212, 175, 55, 0.2)",
                      textAlign: "center",
                      boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)"
                    }}
                  >
                    <DashboardIcon sx={{ fontSize: 80, color: "#8B7355", mb: 2 }} />
                    <Typography variant="h4" sx={{ color: "#2C1810", fontWeight: 600, fontFamily: '"Playfair Display", serif', mb: 2 }}>
                      No destinations found
                    </Typography>
                    <Typography variant="h6" sx={{ color: "#8B7355", fontFamily: '"Inter", sans-serif' }}>
                      Start by adding your first destination using the + button.
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={openAddDialog}
                      sx={{
                        mt: 3,
                        background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                        color: "#1A1A1A",
                        borderRadius: 3,
                        fontWeight: 600,
                        fontFamily: '"Inter", sans-serif',
                        "&:hover": {
                          background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)"
                        }
                      }}
                    >
                      Add First Destination
                    </Button>
                  </Paper>
                </Box>
              ) : (
                vacations.map((vac) => (
                  <Box key={vac.id}>
                    <Card
                      elevation={0}
                      sx={{
                        width: { xs: "100%", sm: 320, md: 350 },
                        maxWidth: { xs: 350, sm: 320, md: 350 },
                        height: { xs: 450, sm: 460, md: 480 },
                        display: "flex",
                        flexDirection: "column",
                        borderRadius: "20px",
                        background: "rgba(255, 255, 255, 0.95)",
                        backdropFilter: "blur(20px)",
                        border: "2px solid rgba(212, 175, 55, 0.2)",
                        overflow: "hidden",
                        position: "relative",
                        transition: "all 0.3s ease-in-out",
                        boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 20px 40px rgba(212, 175, 55, 0.2)",
                          "& .vacation-image": {
                            transform: "scale(1.05)"
                          }
                        }
                      }}
                    >
                      {/* Action Buttons */}
                      <Box sx={{ 
                        position: "absolute", 
                        top: { xs: 10, sm: 15 }, 
                        left: { xs: 10, sm: 15 }, 
                        zIndex: 10,
                        display: "flex",
                        gap: { xs: 0.5, sm: 1 }
                      }}>
                        <Tooltip title="Edit destination">
                          <IconButton
                            onClick={() => openEditDialog(vac)}
                            sx={{
                              background: "rgba(255, 255, 255, 0.95)",
                              backdropFilter: "blur(10px)",
                              boxShadow: "0 4px 12px rgba(212, 175, 55, 0.2)",
                              border: "2px solid rgba(212, 175, 55, 0.3)",
                              fontSize: { xs: 16, sm: 18 },
                              width: { xs: 32, sm: 36 },
                              height: { xs: 32, sm: 36 },
                              "&:hover": {
                                background: "rgba(212, 175, 55, 0.1)",
                                transform: "scale(1.05)"
                              }
                            }}
                          >
                            <EditIcon sx={{ color: "#D4AF37", fontSize: { xs: 18, sm: 20 } }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete destination">
                          <IconButton
                            onClick={() => confirmDelete(vac)}
                            sx={{
                              background: "rgba(255, 255, 255, 0.95)",
                              backdropFilter: "blur(10px)",
                              boxShadow: "0 4px 12px rgba(220, 20, 60, 0.2)",
                              border: "2px solid rgba(220, 20, 60, 0.3)",
                              fontSize: { xs: 16, sm: 18 },
                              width: { xs: 32, sm: 36 },
                              height: { xs: 32, sm: 36 },
                              "&:hover": {
                                background: "rgba(220, 20, 60, 0.1)",
                                transform: "scale(1.05)"
                              }
                            }}
                          >
                            <DeleteIcon sx={{ color: "#DC143C", fontSize: { xs: 18, sm: 20 } }} />
                          </IconButton>
                        </Tooltip>
                      </Box>

                      {/* Image Section */}
                      <Box sx={{ position: "relative", overflow: "hidden", height: { xs: "200px", sm: "220px", md: "250px" } }}>
                        <CardMedia
                          component="img"
                          image={vac.imageFileName ? `http://localhost:4000/uploads/images/${vac.imageFileName}` : "/no-image.png"}
                          alt={vac.destination}
                          className="vacation-image"
                          sx={{
                            height: "100%",
                            width: "100%",
                            objectFit: "cover",
                            transition: "transform 0.3s ease-in-out",
                            cursor: "pointer"
                          }}
                          onClick={() => handleImageClick(
                            vac.imageFileName ? `http://localhost:4000/uploads/images/${vac.imageFileName}` : "/no-image.png",
                            vac.destination
                          )}
                        />
                        
                        {/* Zoom Button */}
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleImageClick(
                              vac.imageFileName ? `http://localhost:4000/uploads/images/${vac.imageFileName}` : "/no-image.png",
                              vac.destination
                            );
                          }}
                          sx={{
                            position: "absolute",
                            top: 10,
                            right: 10,
                            background: "rgba(255, 255, 255, 0.9)",
                            backdropFilter: "blur(10px)",
                            color: "#D4AF37",
                            "&:hover": {
                              background: "rgba(255, 255, 255, 1)",
                              transform: "scale(1.1)",
                            },
                            transition: "all 0.3s ease",
                            zIndex: 3,
                          }}
                        >
                          <ZoomInIcon />
                        </IconButton>
                        
                        {/* Gradient Overlay */}
                        <Box
                          sx={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: "60%",
                            background: "linear-gradient(transparent 40%, rgba(0,0,0,0.8) 100%)"
                          }}
                        />

                        {/* Destination Name and Date Overlay */}
                        <Box
                          sx={{
                            position: "absolute",
                            bottom: { xs: 15, sm: 20 },
                            left: { xs: 15, sm: 20 },
                            right: { xs: 15, sm: 20 },
                            zIndex: 2,
                            pointerEvents: "none"
                          }}
                        >
                          {/* Destination Name */}
                          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                            <LocationOnIcon sx={{ 
                              fontSize: { xs: 18, sm: 20 }, 
                              color: "#D4AF37", 
                              mr: 1, 
                              filter: "drop-shadow(0 1px 4px rgba(0,0,0,0.7))" 
                            }} />
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 700,
                                color: "#fff",
                                fontSize: { xs: "1rem", sm: "1.1rem" },
                                textShadow: "0 2px 8px rgba(0,0,0,0.7), 0 1px 2px rgba(0,0,0,0.5)",
                                letterSpacing: 0.2,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: { xs: 180, sm: 220 },
                                fontFamily: '"Playfair Display", serif'
                              }}
                            >
                              {vac.destination}
                            </Typography>
                          </Box>
                          
                          {/* Date Range */}
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <CalendarTodayIcon sx={{ 
                              fontSize: { xs: 14, sm: 16 }, 
                              color: "#D4AF37", 
                              mr: 1, 
                              filter: "drop-shadow(0 1px 4px rgba(0,0,0,0.7))" 
                            }} />
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 600,
                                color: "#fff",
                                fontSize: { xs: "0.7rem", sm: "0.8rem" },
                                textShadow: "0 2px 8px rgba(0,0,0,0.7), 0 1px 2px rgba(0,0,0,0.5)",
                                letterSpacing: 0.1,
                                fontFamily: '"Inter", sans-serif'
                              }}
                            >
                              {new Date(vac.startDate).toLocaleDateString('en-GB')} – {new Date(vac.endDate).toLocaleDateString('en-GB')}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      {/* Content Section Below Image */}
                      <Box sx={{ p: { xs: 2, sm: 3 }, flex: 1, display: "flex", flexDirection: "column" }}>
                        {/* Description */}
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#8B7355",
                            fontSize: { xs: "0.8rem", sm: "0.9rem" },
                            lineHeight: 1.6,
                            textAlign: "center",
                            mb: 2,
                            fontFamily: '"Inter", sans-serif',
                            flex: 1
                          }}
                        >
                          {vac.description || "Experience the magic of this amazing destination. Book now and create unforgettable memories!"}
                        </Typography>

                        {/* Additional Info Row */}
                        <Box sx={{ 
                          display: "flex", 
                          justifyContent: "space-between", 
                          alignItems: "center",
                          mt: 2,
                          pt: 2,
                          borderTop: "1px solid rgba(212, 175, 55, 0.2)"
                        }}>
                          {/* Followers */}
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <FavoriteIcon sx={{ fontSize: { xs: 16, sm: 18 }, color: "#D4AF37", mr: 1 }} />
                            <Typography variant="body2" sx={{ 
                              color: "#8B7355", 
                              fontFamily: '"Inter", sans-serif',
                              fontSize: { xs: "0.8rem", sm: "0.875rem" }
                            }}>
                              {vac.followersCount ?? 0}
                            </Typography>
                          </Box>
                          
                          {/* Price */}
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <AttachMoneyIcon sx={{ fontSize: { xs: 16, sm: 18 }, color: "#D4AF37", mr: 1 }} />
                            <Typography variant="body2" sx={{ 
                              color: "#8B7355", 
                              fontFamily: '"Inter", sans-serif',
                              fontSize: { xs: "0.8rem", sm: "0.875rem" }
                            }}>
                              {vac.price}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Card>
                  </Box>
                ))
              )}
            </Box>
          </Fade>
        )}

        {/* Pagination */}
        {totalVacations > 10 && (
          <Box display="flex" justifyContent="center" mt={6}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                border: "2px solid rgba(212, 175, 55, 0.2)",
                p: 1,
                boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)"
              }}
            >
              <Pagination
                count={Math.ceil(totalVacations / 10) || 1}
                page={page}
                onChange={(_, value) => setPage(value)}
                color="primary"
                size="large"
                sx={{
                  "& .MuiPaginationItem-root": {
                    borderRadius: 3,
                    fontWeight: 600,
                    fontFamily: '"Inter", sans-serif',
                    "&.Mui-selected": {
                      background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                      color: "#1A1A1A",
                      "&:hover": {
                        background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)"
                      }
                    }
                  }
                }}
              />
            </Paper>
          </Box>
        )}

        {/* Add/Edit Dialog */}
        <Dialog 
          open={formDialogOpen} 
          onClose={() => setFormDialogOpen(false)} 
          maxWidth="sm" 
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(20px)",
              border: "2px solid rgba(212, 175, 55, 0.2)",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.2)"
            }
          }}
        >
          <form onSubmit={handleFormSubmit} autoComplete="off">
            <DialogTitle sx={{ 
              background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
              color: "#1A1A1A",
              fontWeight: 700,
              fontFamily: '"Playfair Display", serif'
            }}>
              {editVacation ? "Edit Destination" : "Add New Destination"}
            </DialogTitle>
            <DialogContent sx={{ p: 3 }}>
              <Box display="flex" flexDirection="column" alignItems="center" width="100%" mb={3}>
                {imagePreview && (
                  <CardMedia
                    component="img"
                    src={imagePreview}
                    alt="Preview"
                    sx={{
                      width: "100%",
                      maxWidth: 320,
                      height: 200,
                      objectFit: "cover",
                      mb: 2,
                      borderRadius: 2
                    }}
                  />
                )}
                <Button
                  component="label"
                  variant="outlined"
                  startIcon={<CloudUploadIcon />}
                  sx={{ 
                    minWidth: 200,
                    borderRadius: 3,
                    borderWidth: "2px",
                    borderColor: "rgba(212, 175, 55, 0.3)",
                    fontWeight: 600,
                    fontFamily: '"Inter", sans-serif',
                    color: "#8B7355",
                    "&:hover": {
                      borderColor: "#D4AF37",
                      background: "rgba(212, 175, 55, 0.05)"
                    }
                  }}
                >
                  {form.image ? form.image.name : "Select Image"}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                  />
                </Button>
              </Box>
              
              <TextField
                label="Destination"
                name="destination"
                fullWidth
                margin="normal"
                value={form.destination}
                onChange={handleFormChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    background: "rgba(255, 255, 255, 0.9)",
                    border: "2px solid rgba(212, 175, 55, 0.2)",
                    "&:hover": {
                      borderColor: "#D4AF37"
                    },
                    "&.Mui-focused": {
                      borderColor: "#D4AF37"
                    }
                  },
                  "& .MuiInputLabel-root": {
                    color: "#8B7355",
                    fontFamily: '"Inter", sans-serif'
                  },
                  "& .MuiInputBase-input": {
                    color: "#2C1810",
                    fontFamily: '"Inter", sans-serif'
                  }
                }}
              />
              <TextField
                label="Description"
                name="description"
                fullWidth
                multiline
                minRows={3}
                maxRows={4}
                margin="normal"
                value={form.description}
                onChange={handleFormChange}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    background: "rgba(255, 255, 255, 0.9)",
                    border: "2px solid rgba(212, 175, 55, 0.2)",
                    "&:hover": {
                      borderColor: "#D4AF37"
                    },
                    "&.Mui-focused": {
                      borderColor: "#D4AF37"
                    }
                  },
                  "& .MuiInputLabel-root": {
                    color: "#8B7355",
                    fontFamily: '"Inter", sans-serif'
                  },
                  "& .MuiInputBase-input": {
                    color: "#2C1810",
                    fontFamily: '"Inter", sans-serif'
                  }
                }}
              />
              <Stack direction="row" spacing={2}>
                <TextField
                  label="Start Date"
                  name="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={handleFormChange}
                  margin="normal"
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      background: "rgba(255, 255, 255, 0.9)",
                      border: "2px solid rgba(212, 175, 55, 0.2)",
                      "&:hover": {
                        borderColor: "#D4AF37"
                      },
                      "&.Mui-focused": {
                        borderColor: "#D4AF37"
                      }
                    },
                    "& .MuiInputLabel-root": {
                      color: "#8B7355",
                      fontFamily: '"Inter", sans-serif'
                    },
                    "& .MuiInputBase-input": {
                      color: "#2C1810",
                      fontFamily: '"Inter", sans-serif'
                    }
                  }}
                />
                <TextField
                  label="End Date"
                  name="endDate"
                  type="date"
                  value={form.endDate}
                  onChange={handleFormChange}
                  margin="normal"
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      background: "rgba(255, 255, 255, 0.9)",
                      border: "2px solid rgba(212, 175, 55, 0.2)",
                      "&:hover": {
                        borderColor: "#D4AF37"
                      },
                      "&.Mui-focused": {
                        borderColor: "#D4AF37"
                      }
                    },
                    "& .MuiInputLabel-root": {
                      color: "#8B7355",
                      fontFamily: '"Inter", sans-serif'
                    },
                    "& .MuiInputBase-input": {
                      color: "#2C1810",
                      fontFamily: '"Inter", sans-serif'
                    }
                  }}
                />
              </Stack>
              <TextField
                label="Price"
                name="price"
                type="number"
                value={form.price}
                onChange={handleFormChange}
                margin="normal"
                fullWidth
                required
                inputProps={{ min: 1 }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    background: "rgba(255, 255, 255, 0.9)",
                    border: "2px solid rgba(212, 175, 55, 0.2)",
                    "&:hover": {
                      borderColor: "#D4AF37"
                    },
                    "&.Mui-focused": {
                      borderColor: "#D4AF37"
                    }
                  },
                  "& .MuiInputLabel-root": {
                    color: "#8B7355",
                    fontFamily: '"Inter", sans-serif'
                  },
                  "& .MuiInputBase-input": {
                    color: "#2C1810",
                    fontFamily: '"Inter", sans-serif'
                  }
                }}
              />
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 0 }}>
              <Button 
                onClick={() => setFormDialogOpen(false)} 
                variant="outlined"
                sx={{ 
                  borderRadius: 3, 
                  fontWeight: 600,
                  fontFamily: '"Inter", sans-serif',
                  borderColor: "rgba(212, 175, 55, 0.3)",
                  color: "#8B7355",
                  "&:hover": {
                    borderColor: "#D4AF37",
                    background: "rgba(212, 175, 55, 0.05)"
                  }
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={formLoading}
                sx={{
                  borderRadius: 3,
                  fontWeight: 600,
                  fontFamily: '"Inter", sans-serif',
                  background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                  color: "#1A1A1A",
                  "&:hover": {
                    background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)"
                  },
                  "&:disabled": {
                    opacity: 0.6
                  }
                }}
              >
                {formLoading ? <CircularProgress size={22} sx={{ color: "#1A1A1A" }} /> : editVacation ? "Update" : "Add"}
              </Button>
            </DialogActions>
            
            {/* Error Message */}
            {formError && (
              <Box sx={{ 
                p: 2, 
                m: 2, 
                borderRadius: 3, 
                backgroundColor: "rgba(220, 20, 60, 0.1)", 
                border: "2px solid #DC143C",
                color: "#DC143C" 
              }}>
                <Typography fontWeight={600} textAlign="center" fontFamily='"Inter", sans-serif'>
                  {formError}
                </Typography>
              </Box>
            )}
          </form>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog 
          open={deleteDialogOpen} 
          onClose={() => setDeleteDialogOpen(false)}
          PaperProps={{
            sx: {
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(20px)",
              border: "2px solid rgba(220, 20, 60, 0.2)",
              boxShadow: "0 8px 32px rgba(220, 20, 60, 0.2)"
            }
          }}
        >
          <DialogTitle sx={{ 
            background: "linear-gradient(135deg, #DC143C 0%, #B22222 100%)",
            color: "white",
            fontWeight: 700,
            fontFamily: '"Playfair Display", serif'
          }}>
            Delete Destination
          </DialogTitle>
          <DialogContent sx={{ p: 3 }}>
            <Typography variant="body1" sx={{ fontFamily: '"Inter", sans-serif', color: "#2C1810" }}>
              Are you sure you want to delete destination{" "}
              <strong>{vacationToDelete?.destination}</strong>?
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, color: "#8B7355", fontFamily: '"Inter", sans-serif' }}>
              This action cannot be undone.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 0 }}>
            <Button 
              onClick={() => setDeleteDialogOpen(false)}
              variant="outlined"
              sx={{ 
                borderRadius: 3, 
                fontWeight: 600,
                fontFamily: '"Inter", sans-serif',
                borderColor: "rgba(212, 175, 55, 0.3)",
                color: "#8B7355",
                "&:hover": {
                  borderColor: "#D4AF37",
                  background: "rgba(212, 175, 55, 0.05)"
                }
              }}
            >
              Cancel
            </Button>
            <Button
              color="error"
              variant="contained"
              onClick={handleDelete}
              disabled={loading}
              sx={{
                borderRadius: 3,
                fontWeight: 600,
                fontFamily: '"Inter", sans-serif',
                background: "linear-gradient(135deg, #DC143C 0%, #B22222 100%)",
                color: "white",
                "&:hover": {
                  background: "linear-gradient(135deg, #B22222 0%, #8B0000 100%)"
                },
                "&:disabled": {
                  opacity: 0.6
                }
              }}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          message={snackbar.message}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          sx={{
            "& .MuiSnackbarContent-root": {
              borderRadius: 4,
              background: snackbar.severity === "error" 
                ? "linear-gradient(135deg, #DC143C 0%, #B22222 100%)"
                : "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
              color: snackbar.severity === "error" ? "white" : "#1A1A1A",
              fontWeight: 600,
              fontFamily: '"Inter", sans-serif',
              boxShadow: "0 4px 20px rgba(212, 175, 55, 0.2)"
            }
          }}
        />
      </Container>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          open={imageModalOpen}
          onClose={() => {
            setImageModalOpen(false);
            setSelectedImage(null);
          }}
          imageUrl={selectedImage.url}
          title={selectedImage.title}
        />
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </Box>
  );
}

