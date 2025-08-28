import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  posts: [],
  currentPage: 1,
  postsPerPage: 6,
  totalPosts: 0,
  isLoading: true,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action) => {
      state.posts = action.payload;
      state.totalPosts = action.payload.length;
    },
    removePost: (state, action) => {
      state.posts = state.posts.filter(p => p.id !== action.payload);
      state.totalPosts = state.posts.length;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setPosts, removePost, setCurrentPage, setLoading } = postsSlice.actions;
export default postsSlice.reducer;
