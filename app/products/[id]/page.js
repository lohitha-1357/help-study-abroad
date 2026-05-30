import { create } from "zustand";

// WHY ZUSTAND: Simple API, no boilerplate, async works out of the box
// Better than Redux for small-medium apps like this dashboard

export const useProductsStore = create((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  page: 0,
  limit: 12,
  searchQuery: "",
  category: "",
  categories: [],

  // CACHING: Avoid repeat API calls for same search/category/page
  cache: {},

  setPage: (page) => set({ page }),
  setSearchQuery: (q) => set({ searchQuery: q, page: 0 }),
  setCategory: (category) => set({ category, page: 0 }),

  fetchCategories: async () => {
    const res = await fetch("https://dummyjson.com/products/categories");
    const data = await res.json();
    set({ categories: data });
  },

  fetchProducts: async () => {
    const { page, limit, searchQuery, category, cache } = get();
    const skip = page * limit;
    const cacheKey = `${searchQuery}-${category}-${skip}`;

    // Use cached data if available — avoids unnecessary network calls
    if (cache[cacheKey]) {
      return set({
        products: cache[cacheKey].products,
        total: cache[cacheKey].total,
      });
    }

    set({ loading: true });

    let url;
    if (searchQuery) {
      url = `https://dummyjson.com/products/search?q=${searchQuery}&limit=${limit}&skip=${skip}`;
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    } else {
      url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    set((state) => ({
      products: data.products,
      total: data.total,
      loading: false,
      cache: {
        ...state.cache,
        [cacheKey]: { products: data.products, total: data.total },
      },
    }));
  },
}));