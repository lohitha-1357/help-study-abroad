import { create } from "zustand";

export const useProductsStore = create((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  page: 0,
  limit: 12,
  searchQuery: "",
  category: "",
  categories: [],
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