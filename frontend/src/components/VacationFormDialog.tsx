// src/components/VacationFormDialog.tsx
import React, { useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  InputAdornment,
  IconButton,
  Avatar,
  CircularProgress,
} from "@mui/material";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import type { Vacation } from "../services/types";

export interface VacationFormValues {
  destination: string;
  description: string;
  startDate: string;
  endDate: string;
  price: number;
  image?: File | null;
  imageFileName?: string; // for edit mode only
}

interface VacationFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => Promise<void>;
  title: string;
  initialValues?: Vacation;
  loading?: boolean;
}

// Validation helper
function validate(values: VacationFormValues) {
  const errors: Partial<Record<keyof VacationFormValues, string>> = {};
  const today = new Date().toISOString().split("T")[0];
  if (!values.destination) errors.destination = "Destination is required";
  if (!values.description) errors.description = "Description is required";
  if (!values.startDate) errors.startDate = "Start date is required";
  if (!values.endDate) errors.endDate = "End date is required";
  if (values.startDate && values.startDate < today) errors.startDate = "Start date cannot be in the past";
  if (values.endDate && values.endDate < values.startDate) errors.endDate = "End date must be after start date";
  if (values.price === undefined || values.price === null || isNaN(values.price))
    errors.price = "Price is required";
  if (values.price < 1 || values.price > 10000) errors.price = "Price must be between 1 and 10,000";
  // On add mode, image is required. On edit, image is required if not present in initialValues.
  if (!values.image && !values.imageFileName)
    errors.image = "Image is required";
  return errors;
}

/**
 * Dialog form for adding/editing a vacation.
 * Handles image upload, preview, and all fields with validation.
 */
export default function VacationFormDialog({
  open,
  onClose,
  onSubmit,
  title,
  initialValues,
  loading,
}: VacationFormDialogProps) {
  const [values, setValues] = useState<VacationFormValues>({
    destination: "",
    description: "",
    startDate: "",
    endDate: "",
    price: 0,
    image: null,
    imageFileName: "",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof VacationFormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Reset form fields on open or initialValues change
    if (initialValues) {
      setValues({
        destination: initialValues.destination,
        description: initialValues.description,
        startDate: initialValues.startDate.split("T")[0],
        endDate: initialValues.endDate.split("T")[0],
        price: initialValues.price,
        image: null,
        imageFileName: initialValues.imageFileName,
      });
      setImagePreview(
        initialValues.imageFileName
          ? `http://localhost:4000/uploads/images/${initialValues.imageFileName}`
          : null
      );
    } else {
      setValues({
        destination: "",
        description: "",
        startDate: "",
        endDate: "",
        price: 0,
        image: null,
        imageFileName: "",
      });
      setImagePreview(null);
    }
    setErrors({});
    setSubmitting(false);
  }, [open, initialValues]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setValues((prev) => ({ ...prev, image: file }));
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  // Assemble form-data and validate before submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formErrors = validate(values);
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;
    setSubmitting(true);
    try {
      // Use FormData for multipart/form-data requests (file upload)
      const formData = new FormData();
      formData.append("destination", values.destination);
      formData.append("description", values.description);
      formData.append("startDate", values.startDate);
      formData.append("endDate", values.endDate);
      formData.append("price", values.price.toString());
      if (values.image) {
        formData.append("image", values.image);
      }
      // If editing and not changing image, keep the existing image filename
      if (values.imageFileName && !values.image) {
        formData.append("imageFileName", values.imageFileName);
      }
      await onSubmit(formData);
      // Form resets on dialog close
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: {
          overflow: "hidden"
        }
      }}
    >
      <DialogTitle 
        sx={{
          textAlign: "center",
          py: 3,
          px: 4
        }}
      >
        {title}
      </DialogTitle>
      <form onSubmit={handleSubmit} noValidate>
        <DialogContent sx={{ p: 4, background: "rgba(255,255,255,0.8)" }}>
          <TextField
            label="Destination"
            name="destination"
            value={values.destination}
            onChange={handleChange}
            fullWidth
            margin="normal"
            error={!!errors.destination}
            helperText={errors.destination}
            required
            inputProps={{ maxLength: 70 }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.9)",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,1)"
                },
                "&.Mui-focused": {
                  backgroundColor: "rgba(255,255,255,1)"
                }
              },
              "& .MuiInputLabel-root": {
                fontWeight: 600
              }
            }}
          />
          <TextField
            label="Description"
            name="description"
            value={values.description}
            onChange={handleChange}
            fullWidth
            margin="normal"
            error={!!errors.description}
            helperText={errors.description}
            required
            multiline
            minRows={3}
            inputProps={{ maxLength: 220 }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.9)",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,1)"
                },
                "&.Mui-focused": {
                  backgroundColor: "rgba(255,255,255,1)"
                }
              },
              "& .MuiInputLabel-root": {
                fontWeight: 600
              }
            }}
          />
          <Box display="flex" gap={2}>
            <TextField
              label="Start Date"
              name="startDate"
              type="date"
              value={values.startDate}
              onChange={handleChange}
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              error={!!errors.startDate}
              helperText={errors.startDate}
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.9)",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,1)"
                  },
                  "&.Mui-focused": {
                    backgroundColor: "rgba(255,255,255,1)"
                  }
                },
                "& .MuiInputLabel-root": {
                  fontWeight: 600
                }
              }}
            />
            <TextField
              label="End Date"
              name="endDate"
              type="date"
              value={values.endDate}
              onChange={handleChange}
              fullWidth
              margin="normal"
              InputLabelProps={{ shrink: true }}
              error={!!errors.endDate}
              helperText={errors.endDate}
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.9)",
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,1)"
                  },
                  "&.Mui-focused": {
                    backgroundColor: "rgba(255,255,255,1)"
                  }
                },
                "& .MuiInputLabel-root": {
                  fontWeight: 600
                }
              }}
            />
          </Box>
          <TextField
            label="Price (USD)"
            name="price"
            type="number"
            value={values.price}
            onChange={handleChange}
            fullWidth
            margin="normal"
            InputProps={{
              startAdornment: <InputAdornment position="start">$</InputAdornment>,
            }}
            error={!!errors.price}
            helperText={errors.price}
            required
            inputProps={{ min: 1, max: 10000, step: 1 }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.9)",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,1)"
                },
                "&.Mui-focused": {
                  backgroundColor: "rgba(255,255,255,1)"
                }
              },
              "& .MuiInputLabel-root": {
                fontWeight: 600
              }
            }}
          />
          <Box mt={3} display="flex" alignItems="center" gap={2}>
            <Button
              component="label"
              variant="outlined"
              startIcon={<PhotoCamera />}
              color={errors.image ? "error" : "primary"}
              sx={{ 
                minWidth: 160, 
                mr: 2,
                borderRadius: 20,
                fontWeight: 600,
                fontSize: 16,
                py: 1.5,
                border: "2px solid",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(108, 99, 255, 0.3)"
                }
              }}
            >
              {values.image ? values.image.name : "Select Image"}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageChange}
              />
            </Button>
            {imagePreview && (
              <Avatar
                variant="rounded"
                src={imagePreview}
                alt="Preview"
                sx={{ 
                  width: 160, 
                  height: 120, 
                  borderRadius: 20, 
                  boxShadow: "0 8px 32px rgba(108, 99, 255, 0.3)", 
                  border: "2px solid rgba(108, 99, 255, 0.2)",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.05)"
                  }
                }}
              />
            )}
            {errors.image && (
              <Typography 
                color="error" 
                variant="body2" 
                sx={{ 
                  ml: 2,
                  fontWeight: 600,
                  fontSize: 14,
                  padding: 1.5,
                  borderRadius: 12,
                  backgroundColor: "rgba(244, 67, 54, 0.1)",
                  border: "1px solid rgba(244, 67, 54, 0.2)"
                }}
              >
                {errors.image}
              </Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions 
          sx={{ 
            px: 4, 
            pb: 3, 
            pt: 2,
            background: "rgba(255,255,255,0.9)",
            borderTop: "1px solid rgba(108, 99, 255, 0.1)"
          }}
        >
          <Button 
            onClick={onClose} 
            disabled={submitting || loading}
            sx={{
              fontWeight: 600,
              fontSize: 16,
              borderRadius: 20,
              px: 3,
              py: 1.5,
              color: "#6C63FF",
              border: "2px solid #6C63FF",
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "rgba(108, 99, 255, 0.1)",
                transform: "translateY(-1px)"
              }
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={submitting || loading}
            startIcon={(submitting || loading) ? <CircularProgress size={20} color="inherit" /> : undefined}
            sx={{ 
              minWidth: 120, 
              fontWeight: 700,
              fontSize: 16,
              borderRadius: 24,
              py: 1.5,
              px: 4,
              background: "linear-gradient(90deg, #6C63FF 0%, #00BFAE 100%)",
              boxShadow: "0 8px 32px rgba(108, 99, 255, 0.3)",
              transition: "all 0.3s ease",
              "&:hover": {
                background: "linear-gradient(90deg, #00BFAE 0%, #6C63FF 100%)",
                boxShadow: "0 12px 40px rgba(108, 99, 255, 0.4)",
                transform: "translateY(-2px)"
              },
              "&:disabled": {
                background: "linear-gradient(90deg, #ccc 0%, #ddd 100%)",
                boxShadow: "none"
              }
            }}
          >
            {title}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
