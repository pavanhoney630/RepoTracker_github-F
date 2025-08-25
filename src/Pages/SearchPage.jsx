import React, { useState } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Spinner,
  Card,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function SearchPage() {
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!keyword) {
      setAlert({ type: "danger", message: "Please enter a keyword" });
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(
        `https://repotracker-b.onrender.com/api/repos/search?keyword=${keyword}`
      );
      setAlert({ type: "success", message: res.data.message });
      setKeyword("");
      setTimeout(() => navigate("/dashboard"), 1000); // redirect after search
    } catch (err) {
      setAlert({
        type: "danger",
        message: err.response?.data?.error || "Something went wrong",
      });
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
        minHeight: "100vh",
        padding: "40px 0",
      }}
    >
      <Container>
        <Row>
          <Col md={6} className="mx-auto">
            <Card className="shadow-lg p-4 rounded-4 bg-light bg-opacity-75">
              <h2 className="text-center mb-4 fw-bold text-danger">
                🔍 Search GitHub Repos
              </h2>

              {alert && (
                <Alert
                  variant={alert.type}
                  onClose={() => setAlert(null)}
                  dismissible
                >
                  {alert.message}
                </Alert>
              )}

              <Form onSubmit={handleSearch} className="d-flex">
                <Form.Control
                  type="text"
                  placeholder="Enter keyword (e.g. react, node, express)"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="shadow-sm"
                />
                <Button
                  type="submit"
                  className="ms-2 px-4 fw-bold"
                  disabled={loading}
                  variant="danger"
                >
                  {loading ? <Spinner animation="border" size="sm" /> : "Search"}
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default SearchPage;
