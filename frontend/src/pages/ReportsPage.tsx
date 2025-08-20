import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  CircularProgress,
  Snackbar,
  Button,
  Stack,
  Grid,
  Chip,
  useTheme,
  useMediaQuery,
  Fade
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import AssessmentIcon from "@mui/icons-material/Assessment";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleIcon from "@mui/icons-material/People";
import MosqueIcon from "@mui/icons-material/Mosque";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from "recharts";

/** نوع صف التقرير القادم من backend */
interface FollowersReportRow {
  id: number;
  destination: string;
  followersCount: number;
}

/**
 * صفحة التقارير (Reports)
 * تعرض عدد المتابعين لكل عطلة، مع دعم تصدير CSV
 */
export default function ReportsPage() {
  const { token } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [rows, setRows] = useState<FollowersReportRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false, message: "", severity: "success"
  });

  // تحميل البيانات من الباك اند
  const fetchReport = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await axios.get<FollowersReportRow[]>("http://localhost:4000/api/reports/followers", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRows(res.data);
    } catch (e: any) {
      setSnackbar({ open: true, message: e?.response?.data || e.message || "Failed to load report", severity: "error" });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReport();
    // eslint-disable-next-line
  }, [token]);

  // تصدير CSV
  const handleExportCsv = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/reports/followers/csv", {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob"
      });
      // إنشاء رابط لتحميل الملف
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "followers_report.csv");
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      setSnackbar({ open: true, message: "CSV exported successfully!", severity: "success" });
    } catch (e: any) {
      setSnackbar({ open: true, message: e?.response?.data || e.message || "CSV export failed", severity: "error" });
    }
  };

  // حساب الإحصائيات
  const totalFollowers = rows.reduce((sum, row) => sum + row.followersCount, 0);
  const averageFollowers = rows.length > 0 ? Math.round(totalFollowers / rows.length) : 0;
  const topVacation = rows.length > 0 ? rows.reduce((max, row) => row.followersCount > max.followersCount ? row : max) : null;

  // ألوان للرسم البياني الدائري
  const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#8b5cf6', '#ec4899', '#84cc16'];

  return (
    <Box sx={{ 
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FDF8F0 0%, #F5E6D3 50%, #E8D5B7 100%)",
      py: { xs: 3, md: 6 }
    }}>
      <Container maxWidth="xl">
        {/* Header Section */}
        <Box textAlign="center" mb={6}>
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 4,
              boxShadow: "0 12px 40px rgba(212, 175, 55, 0.4)",
              animation: "pulse 2s ease-in-out infinite",
              border: "3px solid rgba(255, 255, 255, 0.3)"
            }}
          >
            <MosqueIcon sx={{ fontSize: 50, color: "#1A1A1A" }} />
          </Box>
          
          <Typography 
            variant="h1" 
            sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 3,
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              fontFamily: '"Playfair Display", serif'
            }}
          >
            Holy Land Heritage Analytics
          </Typography>
          
          <Typography 
            variant="h5" 
            sx={{ 
              mb: 4, 
              maxWidth: 700, 
              mx: "auto",
              fontWeight: 500,
              lineHeight: 1.6,
              color: "#8B7355",
              fontFamily: '"Inter", sans-serif'
            }}
          >
            Comprehensive analytics and insights about vacation follower engagement across all destinations.
          </Typography>

          {/* Export Button */}
          <Button
            variant="contained"
            size="large"
            startIcon={<DownloadIcon />}
            onClick={handleExportCsv}
            sx={{
              fontWeight: 700,
              borderRadius: 4,
              fontSize: 18,
              py: 2,
              px: 5,
              background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
              color: "#1A1A1A",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.4)",
              transition: "all 0.3s ease",
              "&:hover": {
                background: "linear-gradient(135deg, #B8941F 0%, #A67C00 100%)",
                boxShadow: "0 12px 40px rgba(212, 175, 55, 0.5)",
                transform: "translateY(-3px)"
              }
            }}
          >
            Export CSV Report
          </Button>
        </Box>

        {/* Stats Cards */}
        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 3, 
            mb: 6,
            justifyContent: 'center'
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              border: "2px solid",
              borderColor: "rgba(212, 175, 55, 0.2)",
              textAlign: "center",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 15px 50px rgba(212, 175, 55, 0.2)",
                borderColor: "rgba(212, 175, 55, 0.4)"
              }
            }}
          >
            <PeopleIcon sx={{ fontSize: 50, color: "#D4AF37", mb: 3 }} />
            <Typography variant="h2" sx={{ color: "#2C1810", fontWeight: 700, fontFamily: '"Playfair Display", serif', mb: 1 }}>
              {totalFollowers}
            </Typography>
            <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
              Total Followers
            </Typography>
          </Paper>
          
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              border: "2px solid",
              borderColor: "rgba(212, 175, 55, 0.2)",
              textAlign: "center",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 15px 50px rgba(212, 175, 55, 0.2)",
                borderColor: "rgba(212, 175, 55, 0.4)"
              }
            }}
          >
            <AssessmentIcon sx={{ fontSize: 50, color: "#D4AF37", mb: 3 }} />
            <Typography variant="h2" sx={{ color: "#2C1810", fontWeight: 700, fontFamily: '"Playfair Display", serif', mb: 1 }}>
              {rows.length}
            </Typography>
            <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
              Total Vacations
            </Typography>
          </Paper>
          
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              border: "2px solid",
              borderColor: "rgba(212, 175, 55, 0.2)",
              textAlign: "center",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 15px 50px rgba(212, 175, 55, 0.2)",
                borderColor: "rgba(212, 175, 55, 0.4)"
              }
            }}
          >
            <TrendingUpIcon sx={{ fontSize: 50, color: "#D4AF37", mb: 3 }} />
            <Typography variant="h2" sx={{ color: "#2C1810", fontWeight: 700, fontFamily: '"Playfair Display", serif', mb: 1 }}>
              {averageFollowers}
            </Typography>
            <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
              Avg. Followers
            </Typography>
          </Paper>
          
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              border: "2px solid",
              borderColor: "rgba(212, 175, 55, 0.2)",
              textAlign: "center",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: "0 15px 50px rgba(212, 175, 55, 0.2)",
                borderColor: "rgba(212, 175, 55, 0.4)"
              }
            }}
          >
            <TrendingUpIcon sx={{ fontSize: 50, color: "#D4AF37", mb: 3 }} />
            <Typography variant="h2" sx={{ color: "#2C1810", fontWeight: 700, fontFamily: '"Playfair Display", serif', mb: 1 }}>
              {topVacation?.followersCount || 0}
            </Typography>
            <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
              Top Vacation
            </Typography>
          </Paper>
        </Box>

        {/* Charts Section - Vertical Layout for Better Readability */}
        <Stack spacing={4} mb={6}>
          {/* Bar Chart - Full Width */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              border: "2px solid",
              borderColor: "rgba(212, 175, 55, 0.2)",
              minHeight: 650,
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)"
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: "#2C1810", textAlign: "center", fontFamily: '"Playfair Display", serif' }}>
              Followers by Destination
            </Typography>
            
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" flex={1}>
                <CircularProgress size={60} sx={{ color: "#D4AF37" }} />
              </Box>
            ) : (
              <Box sx={{ flex: 1, width: "100%", height: "100%" }}>
                <ResponsiveContainer width="100%" height={550}>
                  <BarChart
                    data={rows}
                    margin={{ top: 20, right: 30, left: 20, bottom: 100 }}
                    barCategoryGap="20%"
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.1)" />
                    <XAxis 
                      dataKey="destination" 
                      angle={-45} 
                      textAnchor="end" 
                      height={100}
                      interval={0}
                      tick={{ fontSize: 14, fill: "#666", fontWeight: 500 }}
                      tickLine={false}
                    />
                    <YAxis 
                      allowDecimals={false}
                      tick={{ fontSize: 14, fill: "#666", fontWeight: 500 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip 
                      cursor={{ fill: 'rgba(6, 182, 212, 0.1)' }}
                      contentStyle={{ 
                        borderRadius: 12,
                        border: "none",
                        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        backdropFilter: "blur(10px)",
                        fontSize: 14,
                        fontWeight: 500
                      }}
                    />
                    <Legend />
                    <Bar 
                      dataKey="followersCount" 
                      name="Followers" 
                      fill="url(#colorGradient)"
                      barSize={60}
                      radius={[6, 6, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#B8941F" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            )}
          </Paper>

          {/* Pie Chart - Full Width */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(20px)",
              border: "2px solid",
              borderColor: "rgba(212, 175, 55, 0.2)",
              boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)"
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: "#2C1810", textAlign: "center", fontFamily: '"Playfair Display", serif' }}>
              Distribution by Destination
            </Typography>
            
            {loading ? (
              <Box display="flex" justifyContent="center" alignItems="center" flex={1}>
                <CircularProgress size={60} sx={{ color: "#D4AF37" }} />
              </Box>
            ) : rows.length > 0 ? (
              <Box sx={{ flex: 1, width: "100%", height: "100%" }}>
                <ResponsiveContainer width="100%" height={550}>
                  <PieChart>
                    <Pie
                      data={rows.slice(0, 8)}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ destination, percent }) => {
                        const shortName = destination.length > 20 
                          ? destination.substring(0, 17) + '...' 
                          : destination;
                        return `${shortName}\n${(percent * 100).toFixed(0)}%`;
                      }}
                      outerRadius={200}
                      fill="#8884d8"
                      dataKey="followersCount"
                    >
                      {rows.slice(0, 8).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: 12,
                        border: "none",
                        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        backdropFilter: "blur(10px)",
                        fontSize: 14,
                        fontWeight: 500
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            ) : (
              <Box display="flex" justifyContent="center" alignItems="center" flex={1}>
                <Typography sx={{ color: "#8B7355", variant: "h6", fontFamily: '"Inter", sans-serif' }}>No data available</Typography>
              </Box>
            )}
          </Paper>
        </Stack>

        {/* Table Section */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(20px)",
            border: "2px solid",
            borderColor: "rgba(212, 175, 55, 0.2)",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(212, 175, 55, 0.1)"
          }}
        >
          <Box sx={{ p: 3, borderBottom: "2px solid", borderColor: "rgba(212, 175, 55, 0.2)" }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#2C1810", fontFamily: '"Playfair Display", serif' }}>
              Detailed Report
            </Typography>
          </Box>
          
          {loading ? (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight={300}>
              <Box textAlign="center">
                <CircularProgress size={60} sx={{ color: "#D4AF37", mb: 2 }} />
                <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
                  Loading report data...
                </Typography>
              </Box>
            </Box>
          ) : (
            <Fade in={!loading} timeout={500}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: "rgba(212, 175, 55, 0.05)" }}>
                      <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "#2C1810", fontFamily: '"Inter", sans-serif' }}>
                        #
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700, fontSize: "1rem", color: "#2C1810", fontFamily: '"Inter", sans-serif' }}>
                        Destination
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, fontSize: "1rem", color: "#2C1810", fontFamily: '"Inter", sans-serif' }}>
                        Followers
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, fontSize: "1rem", color: "#2C1810", fontFamily: '"Inter", sans-serif' }}>
                        Status
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          <Box sx={{ py: 6 }}>
                            <AssessmentIcon sx={{ fontSize: 60, color: "#8B7355", mb: 2 }} />
                            <Typography variant="h6" sx={{ color: "#8B7355", fontWeight: 600, fontFamily: '"Inter", sans-serif' }}>
                              No data found
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#8B7355", mt: 1, fontFamily: '"Inter", sans-serif' }}>
                              Start adding vacations to see analytics here.
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ) : (
                      rows.map((row, idx) => (
                        <TableRow 
                          key={row.id}
                          sx={{ 
                            "&:hover": { 
                              background: "rgba(212, 175, 55, 0.05)" 
                            },
                            transition: "background 0.2s ease-in-out"
                          }}
                        >
                          <TableCell>
                            <Typography sx={{ fontWeight: 600, color: "#D4AF37", fontFamily: '"Inter", sans-serif' }}>
                              {idx + 1}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ fontWeight: 600, color: "#2C1810", fontFamily: '"Inter", sans-serif' }}>
                              {row.destination}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Typography sx={{ fontWeight: 700, color: "#D4AF37", fontSize: "1.1rem", fontFamily: '"Inter", sans-serif' }}>
                              {row.followersCount.toLocaleString()}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              label={row.followersCount > averageFollowers ? "Popular" : "Standard"}
                              color={row.followersCount > averageFollowers ? "success" : "default"}
                              size="small"
                              sx={{ fontWeight: 600 }}
                            />
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Fade>
          )}
        </Paper>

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
              fontWeight: 600,
              color: snackbar.severity === "error" ? "white" : "#1A1A1A",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)"
            }
          }}
        />
      </Container>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </Box>
  );
}
