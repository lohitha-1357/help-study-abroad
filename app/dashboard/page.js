"use client";
import { Box, Typography, Paper, Grid } from "@mui/material";
import Navbar from "@/components/Navbar";

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 3, py: 4 }}>
        <Typography variant="h4" fontWeight={700} mb={1}>
          Welcome to Dashboard 👋
        </Typography>
        <Typography color="text.secondary" mb={4}>
          Here's your admin overview
        </Typography>
        <Grid container spacing={3}>
          {[
            { label: "Total Users", value: "208", color: "#1976d2" },
            { label: "Total Products", value: "194", color: "#388e3c" },
            { label: "Categories", value: "35", color: "#f57c00" },
          ].map((card) => (
            <Grid item xs={12} sm={4} key={card.label}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  borderLeft: `5px solid ${card.color}`,
                }}
              >
                <Typography variant="h3" fontWeight={700} color={card.color}>
                  {card.value}
                </Typography>
                <Typography color="text.secondary">{card.label}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}