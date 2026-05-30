"use client";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Link from "next/link";
import { signOut } from "next-auth/react";

export default function Navbar() {
  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 0, mr: 4 }}>
          Help Study Abroad
        </Typography>
        <Box sx={{ flexGrow: 1, display: "flex", gap: 2 }}>
          <Button color="inherit" component={Link} href="/dashboard">
            Dashboard
          </Button>
          <Button color="inherit" component={Link} href="/users">
            Users
          </Button>
          <Button color="inherit" component={Link} href="/products">
            Products
          </Button>
        </Box>
        <Button
          color="inherit"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}