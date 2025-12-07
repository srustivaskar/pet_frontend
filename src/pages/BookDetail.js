import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import axios from 'axios';
import '../styles/BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/books/${id}`);
        setBook(data);
        setError('');
      } catch (err) {
        setError('Failed to fetch book details. Please try again later.');
        console.error('Error fetching book:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleAddToCart = () => {
    // Implement add to cart functionality
    console.log('Added to cart:', { bookId: book._id, quantity });
    // Show success message or redirect to cart
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error}</Alert>
        <Button variant="secondary" onClick={() => navigate(-1)} className="mt-3">
          Go Back
        </Button>
      </Container>
    );
  }

  if (!book) {
    return (
      <Container className="my-5 text-center">
        <h2>Book not found</h2>
        <Button variant="primary" onClick={() => navigate('/books')} className="mt-3">
          Browse Books
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Button variant="outline-secondary" onClick={() => navigate(-1)} className="mb-4">
        &larr; Back to Books
      </Button>

      <Row className="g-4">
        <Col md={5} lg={4}>
          <div className="book-cover-large mb-4">
            {book.coverImage ? (
              <img 
                src={book.coverImage} 
                alt={book.title} 
                className="img-fluid rounded shadow"
              />
            ) : (
              <div className="no-cover-large d-flex align-items-center justify-content-center">
                <span>No Cover Available</span>
              </div>
            )}
          </div>
        </Col>

        <Col md={7} lg={8}>
          <Card className="border-0">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h1 className="h2 mb-1">{book.title}</h1>
                  <h2 className="h4 text-muted mb-3">by {book.author}</h2>
                </div>
                <div className="text-end">
                  <Badge bg="secondary" className="fs-6">{book.category}</Badge>
                  <div className="mt-2">
                    <span className="h4 text-primary">${book.price.toFixed(2)}</span>
                  </div>
                  <div className={`mt-1 text-${book.quantity > 0 ? 'success' : 'danger'}`}>
                    {book.quantity > 0 ? 'In Stock' : 'Out of Stock'}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h5 className="mb-2">Description</h5>
                <p className="lead">{book.description}</p>
              </div>

              <div className="mb-4">
                <h5 className="mb-3">Details</h5>
                <Row>
                  <Col md={6}>
                    <p><strong>ISBN:</strong> {book.isbn}</p>
                    <p><strong>Published:</strong> {new Date(book.publishedDate).toLocaleDateString()}</p>
                  </Col>
                  <Col md={6}>
                    <p><strong>Available:</strong> {book.quantity} units</p>
                    <p><strong>Category:</strong> {book.category}</p>
                  </Col>
                </Row>
              </div>

              {book.quantity > 0 && (
                <div className="d-flex align-items-center mb-4">
                  <div className="me-3">
                    <label htmlFor="quantity" className="form-label mb-0 me-2">Quantity:</label>
                    <select 
                      id="quantity" 
                      className="form-select d-inline-block" 
                      style={{width: '80px'}}
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                    >
                      {[...Array(Math.min(10, book.quantity)).keys()].map((num) => (
                        <option key={num + 1} value={num + 1}>
                          {num + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="px-4"
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </Button>
                </div>
              )}

              <div className="d-flex gap-2">
                <Button variant="outline-secondary" className="me-2">
                  <i className="bi bi-heart me-2"></i>Add to Wishlist
                </Button>
                <Button variant="outline-secondary">
                  <i className="bi bi-share me-2"></i>Share
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BookDetail;
