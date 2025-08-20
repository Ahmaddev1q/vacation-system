// src/components/ImageModal.tsx
import React from "react";
import {
  Dialog,
  DialogContent,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ZoomInIcon from "@mui/icons-material/ZoomIn";

interface ImageModalProps {
  open: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
}

export default function ImageModal({ open, onClose, imageUrl, title }: ImageModalProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
            background: "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
            color: "#fff",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              fontFamily: '"Playfair Display", serif',
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <ZoomInIcon />
            {title}
          </Typography>
          <IconButton
            onClick={onClose}
            sx={{
              color: "#fff",
              "&:hover": {
                background: "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Image Content */}
        <DialogContent
          sx={{
            p: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#000",
            minHeight: "60vh",
            maxHeight: "80vh",
          }}
        >
          <Box
            component="img"
            src={imageUrl}
            alt={title}
            sx={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              borderRadius: 1,
            }}
          />
        </DialogContent>
      </Box>
    </Dialog>
  );
} 