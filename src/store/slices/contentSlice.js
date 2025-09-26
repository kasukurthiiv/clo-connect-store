import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchContents = createAsyncThunk(
  "content/fetchContents",
  async () => {
    try {
      const response = await fetch(
        "https://closet-recruiting-api.azurewebsites.net/api/data"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error("Failed to fetch data: " + error.message);
    }
  }
);

const contentSlice = createSlice({
  name: "content",
  initialState: {
    items: [],
    loading: false,
    error: null,
    filters: {
      pricingOptions: [],
      keyword: "",
    },
    pagination: {
      page: 1,
      itemsPerPage: 12,
      hasMore: true,
    },
  },
  reducers: {
    setPricingFilter: (state, action) => {
      state.filters.pricingOptions = action.payload;
      state.pagination.page = 1;
    },
    setKeywordFilter: (state, action) => {
      state.filters.keyword = action.payload;
      state.pagination.page = 1;
    },
    loadMoreItems: (state) => {
      state.pagination.page += 1;
    },
    resetFilters: (state) => {
      state.filters = {
        pricingOptions: [],
        keyword: "",
      };
      state.pagination.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContents.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.pagination.page = 1;
      })
      .addCase(fetchContents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  setPricingFilter,
  setKeywordFilter,
  loadMoreItems,
  resetFilters,
} = contentSlice.actions;

export default contentSlice.reducer;
