"use client";
import { useEffect, useState, memo } from "react";
import { useProductsStore } from "@/store/productsStore";
import {
  Box, Grid, Card, CardMedia, CardContent,
  Typography, TextField, Select, MenuItem,
  FormControl, InputLabel, Pagination,
  CircularProgress, Rating, Chip
} from "@mui/material";
import Link from "next/link";
import Navbar from "@/components/Navbar";

// React.memo prevents re-render if product props don't change
const ProductCard = memo(({ product }) => (
  <Card
    component={Link}
    href={`/products/${product.id}`}
    sx={{
      textDecoration: "none",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      "&:hover": { boxShadow: 6 },
      transition: "box-shadow 0.2s",
    }}
  >
    <CardMedia
      component="img"
      height="180"
      image={product.thumbnail}
      alt={product.title}
      sx={{ objectFit: "contain", p: 1, bgcolor: "#fafafa" }}
    />
    <CardContent sx={{ flexGrow: 1 }}>
      <Chip label={product.category} size="small" sx={{ mb: 1 }} />
      <Typography variant="subtitle1" fontWeight={600} noWrap>
        {product.title}
      </Typography>
      <Typography variant="h6" color="primary">
        ${product.price}
      </Typography>
      <Rating value={product.rating} precision={0.5} readOnly size="small" />
    </CardContent>
  </Card>
));

ProductCard.displayName = "ProductCard";

export default function ProductsPage() {
  const products = useProductsStore((state) => state.products);
  const total = useProductsStore((state) => state.total);
  const loading = useProductsStore((state) => state.loading);
  const page = useProductsStore((state) => state.page);
  const limit = useProductsStore((state) => state.limit);
  const searchQuery = useProductsStore((state) => state.searchQuery);
  const category = useProductsStore((state) => state.category);
  const categories = useProductsStore((state) => state.categories);
  const setSearchQuery = useProductsStore((state) => state.setSearchQuery);
  const setCategory = useProductsStore((state) => state.setCategory);
  const setPage = useProductsStore((state) => state.setPage);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);
  const fetchCategories = useProductsStore((state) => state.fetchCategories);

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [page, searchQuery, category]);

  const totalPages = Math.ceil(total / limit);

  return (
    <>
      <Navbar />
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 3, py: 4 }}>
        <Typography variant="h4" fontWeight={700} mb={3}>
          Products
        </Typography>

        {/* Search & Filter */}
        <Box display="flex" gap={2} mb={3} flexWrap="wrap">
          <TextField
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSearchQuery(e.target.value);
            }}
            size="small"
            sx={{ width: 250 }}
          />
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => setCategory(e.target.value)}
            >
              <MenuItem value="">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.slug} value={cat.slug}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Products Grid */}
        {loading ? (
          <Box display="flex" justifyContent="center" mt={8}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {products.map((p) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                  <ProductCard product={p} />
                </Grid>
              ))}
            </Grid>

            {/* Pagination */}
            <Box display="flex" justifyContent="center" mt={4}>
              <Pagination
                count={totalPages}
                page={page + 1}
                onChange={(_, val) => setPage(val - 1)}
                color="primary"
              />
            </Box>
          </>
        )}
      </Box>
    </>
  );
}