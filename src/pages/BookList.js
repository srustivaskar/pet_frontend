import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/BookList.css';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');

  const categories = [
    'Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Technology', 'Other'
  ];

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/books', {
          params: { search: searchTerm, category: category || undefined }
        });
        setBooks(data);
        setError('');
      } catch (err) {
        setError('Failed to fetch books. Please try again later.');
        console.error('Error fetching books:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchBooks();
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, category]);

  const handleSearch = (e) => {
    e.preventDefault();
    // The useEffect will handle the search when searchTerm or category changes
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

  return (
    <Container className="my-5">
      <h1 className="mb-4">Book Store</h1>
      
      <Form onSubmit={handleSearch} className="mb-4">
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Search by title, author, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col md={2}>
            <Button variant="primary" type="submit" className="w-100">
              Search
            </Button>
          </Col>
        </Row>
      </Form>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row xs={1} md={2} lg={3} xl={4} className="g-4">
        {books.map((book) => (
          <Col key={book._id}>
            <Card className="h-100 book-card">
              <div className="book-cover">
                {book.coverImage ? (
                  <Card.Img variant="top" src={book.coverImage} alt={book.title} />
                ) : (
                  <div className="no-cover">No Cover Available</div>
                )}
              </div>
              <Card.Body>
                <Card.Title className="text-truncate">{book.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{book.author}</Card.Subtitle>
                <Card.Text className="text-truncate-2">
                  {book.description}
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="h5 mb-0">${book.price.toFixed(2)}</span>
                  <span className={`badge bg-${book.quantity > 0 ? 'success' : 'danger'}`}>
                    {book.quantity > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </Card.Body>
              <Card.Footer className="bg-transparent border-top-0">
                <Button 
                  as={Link} 
                  to={`/books/${book._id}`} 
                  variant="primary" 
                  className="w-100"
                  disabled={book.quantity === 0}
                >
                  {book.quantity > 0 ? 'View Details' : 'Out of Stock'}
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      {!loading && books.length === 0 && (
        <div className="text-center my-5">
          <h4>No books found</h4>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </Container>
  );
};

export default BookList;
