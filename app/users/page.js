"use client";
import { useEffect, useState } from "react";
import { useUsersStore } from "@/store/usersStore";
import {
  Box, Table, TableBody, TableCell, TableHead,
  TableRow, TextField, TablePagination,
  CircularProgress, Typography, Paper, Avatar
} from "@mui/material";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function UsersPage() {
  const users = useUsersStore((state) => state.users);
  const total = useUsersStore((state) => state.total);
  const loading = useUsersStore((state) => state.loading);
  const page = useUsersStore((state) => state.page);
  const limit = useUsersStore((state) => state.limit);
  const searchQuery = useUsersStore((state) => state.searchQuery);
  const setSearchQuery = useUsersStore((state) => state.setSearchQuery);
  const setPage = useUsersStore((state) => state.setPage);
  const fetchUsers = useUsersStore((state) => state.fetchUsers);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [page, searchQuery]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <Navbar />
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 3, py: 4 }}>
        <Typography variant="h4" fontWeight={700} mb={3}>
          Users
        </Typography>

        <TextField
          placeholder="Search users..."
          value={search}
          onChange={handleSearch}
          sx={{ mb: 3, width: 300 }}
          size="small"
        />

        {loading ? (
          <Box display="flex" justifyContent="center" mt={6}>
            <CircularProgress />
          </Box>
        ) : (
          <Paper>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                  <TableCell><b>Name</b></TableCell>
                  <TableCell><b>Email</b></TableCell>
                  <TableCell><b>Gender</b></TableCell>
                  <TableCell><b>Phone</b></TableCell>
                  <TableCell><b>Company</b></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id} hover>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Avatar src={u.image} sx={{ width: 32, height: 32 }} />
                        <Link
                          href={`/users/${u.id}`}
                          style={{
                            textDecoration: "none",
                            color: "#1976d2",
                            fontWeight: 500,
                          }}
                        >
                          {u.firstName} {u.lastName}
                        </Link>
                      </Box>
                    </TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell sx={{ textTransform: "capitalize" }}>
                      {u.gender}
                    </TableCell>
                    <TableCell>{u.phone}</TableCell>
                    <TableCell>{u.company?.name}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <TablePagination
              component="div"
              count={total}
              page={page}
              rowsPerPage={limit}
              onPageChange={(_, newPage) => setPage(newPage)}
              rowsPerPageOptions={[10]}
            />
          </Paper>
        )}
      </Box>
    </>
  );
}