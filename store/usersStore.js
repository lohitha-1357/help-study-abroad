import { create } from "zustand";

// WHY ZUSTAND: No boilerplate, built-in async, tiny bundle size
// Perfect for small-medium apps like this dashboard

export const useUsersStore = create((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  searchQuery: "",
  page: 0,
  limit: 10,

  // CACHING: Stores fetched data by key to avoid repeat API calls
  cache: {},

  setSearchQuery: (q) => set({ searchQuery: q, page: 0 }),
  setPage: (page) => set({ page }),

  fetchUsers: async () => {
    const { page, limit, searchQuery, cache } = get();
    const skip = page * limit;
    const cacheKey = `${searchQuery}-${skip}`;

    // Return cached data if available
    if (cache[cacheKey]) {
      return set({
        users: cache[cacheKey].users,
        total: cache[cacheKey].total,
      });
    }

    set({ loading: true });

    const url = searchQuery
      ? `https://dummyjson.com/users/search?q=${searchQuery}&limit=${limit}&skip=${skip}`
      : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

    const res = await fetch(url);
    const data = await res.json();

    set((state) => ({
      users: data.users,
      total: data.total,
      loading: false,
      cache: {
        ...state.cache,
        [cacheKey]: { users: data.users, total: data.total },
      },
    }));
  },
}));