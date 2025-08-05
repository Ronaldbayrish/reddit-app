import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
  'post/fetchPosts',
  async (term = '') => {
    const endpoint = term
      ? `https://www.reddit.com/search.json?q=${term}`
      : 'https://www.reddit.com/r/popular.json';

          console.log("Fetching from:", endpoint);

    // Use the AllOrigins CORS proxy here
    const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(endpoint)}`);
    const json = await response.json();

    return json.contents.data.children.map((child) => child.data);
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default postsSlice.reducer;
