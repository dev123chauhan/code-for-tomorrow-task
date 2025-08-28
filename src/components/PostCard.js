import { Card, Button } from 'react-bootstrap';
import { X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { removePost, setCurrentPage } from '../redux/postsSlice';
import { useSelector } from 'react-redux';
import noimage from "../image/No_image_available.svg.png"
const PostCard = ({ post }) => {
  const dispatch = useDispatch();
  const { totalPosts, postsPerPage, currentPage } = useSelector(state => state.posts);

  const handleRemove = (id) => {
    dispatch(removePost(id));

    const newTotalPosts = totalPosts - 1;
    const newTotalPages = Math.ceil(newTotalPosts / postsPerPage);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      dispatch(setCurrentPage(newTotalPages));
    }
  };

  return (
    <Card className="shadow-sm h-100">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <Card.Title className="fs-6 fw-bold text-truncate" style={{ maxWidth: '80%' }}>
            {post.title}
          </Card.Title>
          <Button variant="light" size="sm" onClick={() => handleRemove(post.id)} className="text-danger border-0">
            <X size={18} />
          </Button>
        </div>
        <Card.Text className="text-muted small mt-2" style={{ minHeight: '60px' }}>
          {post.body}
        </Card.Text>
        <div className="border-top pt-2 text-muted small">Mon, 21 Dec 2020 14:57GMT</div>
        <img src={noimage} alt="" className='w-100' />
      </Card.Body>
    </Card>
  );
};

export default PostCard;
