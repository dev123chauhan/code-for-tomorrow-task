import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LoadingSpinner from './components/LoadingSpinner';
import PostsList from './components/PostsList';
import { fetchPosts } from './services/api';
import { setPosts, setLoading } from './redux/postsSlice';


const App = () => {
  const dispatch = useDispatch();
  const { isLoading } = useSelector(state => state.posts);

  useEffect(() => {
    const loadPosts = async () => {
      setTimeout(async () => {
        const posts = await fetchPosts();
        dispatch(setPosts(posts));
        dispatch(setLoading(false));
      }, 3000);
    };
    loadPosts();
  }, [dispatch]);

  if (isLoading) return <LoadingSpinner />;
  return <PostsList />;
};

export default App;
