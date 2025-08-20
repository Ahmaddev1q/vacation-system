// src/pages/VacationsPage.tsx
import React, { useEffect, useState } from "react";
import {
  Box, Typography, Grid, Card, CardContent, CardMedia,
  Chip, Stack, IconButton, CircularProgress, Container, useTheme, Pagination, Snackbar, FormControlLabel, Checkbox, ToggleButtonGroup, ToggleButton,
  useMediaQuery, Paper, Fade
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import MosqueIcon from "@mui/icons-material/Mosque";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import { useAuth } from "../context/AuthContext";
import {
  getVacations, followVacation, unfollowVacation, type Vacation,
} from "../services/vacationsService";
import ImageModal from "../components/ImageModal";

export default function VacationsPage() {
  const { token, role } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [vacations, setVacations] = useState<Vacation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Record<number, boolean>>({});
  const [page, setPage] = useState(1);
  const [totalVacations, setTotalVacations] = useState(0);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success"
  });
  const [filter, setFilter] = useState<string>("all");
  
  // Image Modal State
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  // Fetch vacations
  const fetchVacations = () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    getVacations(token, page, filter)
      .then(({ vacations, totalCount }) => {
        setVacations(vacations);
        setTotalVacations(totalCount);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };
  useEffect(fetchVacations, [token, page, filter]);

  // Follow/Unfollow logic
  const handleToggleFollow = async (vac: Vacation, event: React.MouseEvent) => {
    event.stopPropagation();
    if (!token || role !== "user" || pending[vac.id]) return;
    setPending((p) => ({ ...p, [vac.id]: true }));

    // Optimistic update
    setVacations((prev) =>
      prev.map((v) =>
        v.id === vac.id
          ? {
              ...v,
              isFollowed: !v.isFollowed,
              followersCount: v.isFollowed
                ? v.followersCount - 1
                : v.followersCount + 1,
            }
          : v
      )
    );

    try {
      if (vac.isFollowed) {
        await unfollowVacation(token, vac.id);
        setSnackbar({ open: true, message: "Unfollowed successfully.", severity: "success" });
      } else {
        await followVacation(token, vac.id);
        setSnackbar({ open: true, message: "Followed successfully.", severity: "success" });
      }
    } catch (err: any) {
      // Rollback
      setVacations((prev) =>
        prev.map((v) =>
          v.id === vac.id ? { ...v, isFollowed: vac.isFollowed, followersCount: vac.followersCount } : v
        )
      );
      let msg = err?.response?.data || err?.message || "Failed to update follow status.";
      if (msg.includes("already follow")) msg = "You already follow this vacation.";
      if (msg.includes("Not following")) msg = "You are not following this vacation.";
      setSnackbar({ open: true, message: msg, severity: "error" });
    } finally {
      setPending((p) => ({ ...p, [vac.id]: false }));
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
        <Box textAlign="center" mb={6}>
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
            variant="h2"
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
              mx: "auto"
            }}
          >
            Discover the sacred heritage of the Holy Land with our premium pilgrimage experiences
          </Typography>

          {/* Filters */}
          <Paper
            elevation={0}
            sx={{
              display: "inline-flex",
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              border: "2px solid rgba(212, 175, 55, 0.2)",
              p: { xs: 0.25, sm: 0.5 },
              boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)",
              mx: { xs: 1, sm: 0 }
            }}
          >
            <ToggleButtonGroup
              value={filter}
              exclusive
              onChange={(_, val) => val && setFilter(val)}
              size="small"
              sx={{
                "& .MuiToggleButton-root": {
                  borderRadius: 3,
                  border: "none",
                  px: { xs: 2, sm: 3 },
                  py: { xs: 0.5, sm: 1 },
                  fontWeight: 600,
                  textTransform: "none",
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  fontFamily: '"Inter", sans-serif',
                  transition: "all 0.2s ease-in-out",
                  "&.Mui-selected": {
                    background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                    color: "#1A1A1A",
                    "&:hover": {
                      background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)"
                    }
                  },
                  "&:hover": {
                    background: "rgba(212, 175, 55, 0.08)"
                  }
                }
              }}
            >
              <ToggleButton value="all">All Vacations</ToggleButton>
              <ToggleButton value="followed">Followed</ToggleButton>
              <ToggleButton value="upcoming">Upcoming</ToggleButton>
              <ToggleButton value="active">Active</ToggleButton>
            </ToggleButtonGroup>
          </Paper>
        </Box>

        {/* Loading State */}
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight={{ xs: 300, sm: 350, md: 400 }}>
            <Box textAlign="center">
              <CircularProgress 
                size={{ xs: 50, sm: 55, md: 60 }} 
                sx={{
                  color: "#D4AF37",
                  mb: 2
                }}
              />
              <Typography variant="h5" sx={{ 
                color: "#8B7355", 
                fontWeight: 600, 
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" }
              }}>
                Loading luxury destinations...
              </Typography>
            </Box>
          </Box>
        ) : error ? (
          <Box textAlign="center" mt={{ xs: 6, sm: 7, md: 8 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: 4,
                background: "rgba(220, 20, 60, 0.1)",
                border: "2px solid #DC143C",
                maxWidth: { xs: "90%", sm: 400 },
                mx: "auto",
                boxShadow: "0 4px 20px rgba(220, 20, 60, 0.1)"
              }}
            >
              <Typography variant="h6" sx={{ 
                color: "#DC143C", 
                fontWeight: 600, 
                fontFamily: '"Inter", sans-serif',
                fontSize: { xs: "0.9rem", sm: "1rem", md: "1.25rem" }
              }}>
                {error}
              </Typography>
            </Paper>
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
                      p: { xs: 4, sm: 5, md: 6 },
                      borderRadius: 4,
                      background: "rgba(255, 255, 255, 0.9)",
                      backdropFilter: "blur(20px)",
                      border: "2px solid rgba(212, 175, 55, 0.2)",
                      textAlign: "center",
                      boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)"
                    }}
                  >
                    <FlightTakeoffIcon sx={{ 
                      fontSize: { xs: 60, sm: 70, md: 80 }, 
                      color: "#8B7355", 
                      mb: 2 
                    }} />
                    <Typography variant="h4" sx={{ 
                      color: "#2C1810", 
                      fontWeight: 600, 
                      fontFamily: '"Playfair Display", serif', 
                      mb: 2,
                      fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.125rem" }
                    }}>
                      No destinations found
                    </Typography>
                    <Typography variant="h6" sx={{ 
                      color: "#8B7355", 
                      fontFamily: '"Inter", sans-serif',
                      fontSize: { xs: "0.9rem", sm: "1rem", md: "1.25rem" }
                    }}>
                      Try adjusting your filters or check back later for new luxury destinations.
                    </Typography>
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
                          {vac.description}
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
                              {vac.followersCount}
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

                        {/* Follow Button for Users */}
                        {role === "user" && (
                          <Box sx={{ mt: 2 }}>
                            <IconButton
                              onClick={(e) => handleToggleFollow(vac, e)}
                              disabled={pending[vac.id]}
                              sx={{
                                width: "100%",
                                borderRadius: 3,
                                background: vac.isFollowed 
                                  ? "linear-gradient(135deg, #DC143C 0%, #B22222 100%)"
                                  : "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
                                color: "white",
                                py: { xs: 1, sm: 1.5 },
                                "&:hover": {
                                  background: vac.isFollowed 
                                    ? "linear-gradient(135deg, #B22222 0%, #8B0000 100%)"
                                    : "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)",
                                  transform: "translateY(-2px)"
                                },
                                "&:disabled": {
                                  opacity: 0.6
                                }
                              }}
                            >
                              {vac.isFollowed ? (
                                <>
                                  <FavoriteIcon sx={{ mr: 1, fontSize: { xs: 18, sm: 20 } }} />
                                  <Typography variant="body2" sx={{ 
                                    fontWeight: 600, 
                                    fontFamily: '"Inter", sans-serif',
                                    fontSize: { xs: "0.8rem", sm: "0.875rem" }
                                  }}>
                                    Unfollow
                                  </Typography>
                                </>
                              ) : (
                                <>
                                  <FavoriteBorderIcon sx={{ mr: 1, fontSize: { xs: 18, sm: 20 } }} />
                                  <Typography variant="body2" sx={{ 
                                    fontWeight: 600, 
                                    fontFamily: '"Inter", sans-serif',
                                    fontSize: { xs: "0.8rem", sm: "0.875rem" }
                                  }}>
                                    Follow
                                  </Typography>
                                </>
                              )}
                            </IconButton>
                          </Box>
                        )}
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
          <Box display="flex" justifyContent="center" mt={{ xs: 4, sm: 5, md: 6 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                border: "2px solid rgba(212, 175, 55, 0.2)",
                p: { xs: 0.5, sm: 1 },
                boxShadow: "0 4px 20px rgba(212, 175, 55, 0.1)"
              }}
            >
              <Pagination
                count={Math.ceil(totalVacations / 10) || 1}
                page={page}
                onChange={(_, value) => setPage(value)}
                color="primary"
                size={isMobile ? "medium" : "large"}
                sx={{
                  "& .MuiPaginationItem-root": {
                    borderRadius: 3,
                    fontWeight: 600,
                    fontFamily: '"Inter", sans-serif',
                    fontSize: { xs: "0.875rem", sm: "1rem" },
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
