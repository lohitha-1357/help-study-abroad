"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Box, Typography, Avatar, Chip, Divider,
  Grid, Paper, Button, CircularProgress
} from "@mui/material";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function UserDetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <Box display="flex" justifyContent="center" mt={8}>
          <CircularProgress />
        </Box>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Box sx={{ maxWidth: 900, mx: "auto", px: 3, py: 4 }}>
        <Button component={Link} href="/users" variant="outlined" sx={{ mb: 3 }}>
          ← Back to Users
        </Button>
        <Paper sx={{ p: 4, borderRadius: 3 }}>
          <Box display="flex" alignItems="center" gap={3} mb={4}>
            <Avatar src={user.image} sx={{ width: 100, height: 100 }} />
            <Box>
              <Typography variant="h4" fontWeight={700}>
                {user.firstName} {user.lastName}
              </Typography>
              <Typography color="text.secondary">{user.email}</Typography>
              <Chip label={user.role} size="small" color="primary" sx={{ mt: 1 }} />
            </Box>
          </Box>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            {[
              ["Phone", user.phone],
              ["Age", user.age],
              ["Gender", user.gender],
              ["Blood Group", user.bloodGroup],
              ["Company", user.company?.name],
              ["Department", user.company?.department],
              ["City", user.address?.city],
              ["Country", user.address?.country],
              ["University", user.university],
              ["Birth Date", user.birthDate],
            ].map(([label, value]) => (
              <Grid item xs={12} sm={6} md={4} key={label}>
                <Typography variant="caption" color="text.secondary" display="block">
                  {label}
                </Typography>
                <Typography fontWeight={500}>{value || "—"}</Typography>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Box>
    </>
  );
}