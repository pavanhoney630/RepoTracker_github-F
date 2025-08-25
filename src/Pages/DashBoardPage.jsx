import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Alert, Spinner, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa"; // back arrow icon
import RepoTable from "../components/RepoTable";
import PaginationComponent from "../components/PaginationComponent";

function DashboardPage() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  const fetchRepos = async (pageNum = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://repotracker-b.onrender.com/api/repos/getallSearchResults?page=${pageNum}&limit=${limit}`
      );
      setRepos(res.data.Results);
      setPage(res.data.page);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      setAlert({ type: "danger", message: err.message || "Failed to fetch repos" });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRepos(page);
  },[]);

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
        minHeight: "100vh",
        padding: "40px 0",
      }}
    >
      <Container>
        <Row>
          <Col md={10} className="mx-auto">
            <Card className="shadow-lg p-4 rounded-4 position-relative">
              
              {/* Back Arrow */}
              <Button
                variant="light"
                className="position-absolute top-0 start-0 m-3 d-flex align-items-center shadow-sm"
                onClick={() => navigate(-1)}
              >
                <FaArrowLeft className="me-2" color="red"/>
                
              </Button>

              <h2 className="text-center mb-4 fw-bold text-primary">
                📊 Stored Repositories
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

              {loading ? (
                <div className="text-center my-4">
                  <Spinner animation="border" variant="primary" />
                </div>
              ) : (
                <>
                  <RepoTable repos={repos} page={page} limit={limit} />
                  <div className="mt-4 d-flex justify-content-center">
                    <PaginationComponent
                      totalPages={totalPages}
                      currentPage={page}
                      onPageChange={fetchRepos}
                    />
                  </div>
                </>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default DashboardPage;
