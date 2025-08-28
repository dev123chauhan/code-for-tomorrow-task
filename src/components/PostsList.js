import { Container, Row, Col } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import PostCard from './PostCard';
import Pagination from './Pagination';
import { setCurrentPage } from '../redux/postsSlice';

const PostsList = () => {
  const { posts, currentPage, postsPerPage, totalPosts } = useSelector(state => state.posts);
  const dispatch = useDispatch();

  const totalPages = Math.ceil(totalPosts / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = posts.slice(startIndex, startIndex + postsPerPage);

  return (
    <Container className="py-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold mb-2">Posts Collection</h1>
        <p className="text-muted">Showing {currentPosts.length} of {totalPosts} posts</p>
      </div>

      {currentPosts.length > 0 ? (
        <>
          <Row className="g-4">
            {currentPosts.map(post => (
              <Col md={6} lg={4} key={post.id}>
                <PostCard post={post} />
              </Col>
            ))}
          </Row>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => dispatch(setCurrentPage(page))}
            />
          )}
        </>
      ) : (
        <div className="text-center py-5">
          <p className="fs-5 text-muted">No posts available</p>
        </div>
      )}
    </Container>
  );
};

export default PostsList;
