import React, { useEffect, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import {
  Box,
  Card,
  Grid,
  InputAdornment,
  TextField,
  Typography,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AllPosts.css";

const AllPosts = () => {
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleEdit = (id) => {
    navigate("/edit", { state: { id } });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this job post?")) {
      try {
        await axios.delete(`http://localhost:8080/jobPost/${id}`);
        setPosts((prev) => prev.filter((p) => p.postId !== id));
        console.log("Post deleted successfully");
      } catch (error) {
        console.error("Error deleting post:", error);
      }
    }
  };

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        let response;
        if (query.trim().length > 0) {
          response = await axios.get(
            `http://localhost:8080/jobPosts/keyword/${query}`
          );
        } else {
          response = await axios.get(`http://localhost:8080/jobPosts`);
        }
        setPosts(response.data || []);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      fetchPosts();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [query]);

  return (
    <section className="jobs-section">
      <div className="jobs-container">
        
        {/* Header */}
        <div className="jobs-header">
          <div className="header-content">
            <WorkOutlineIcon className="header-icon" />
            <div>
              <h1 className="section-title">Job Postings</h1>
              <p className="section-subtitle">
                Browse and manage available positions
              </p>
            </div>
          </div>
          <div className="jobs-count">
            <span className="count-number">{posts.length}</span>
            <span className="count-label">
              {posts.length === 1 ? "Position" : "Positions"}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="search-wrapper">
          <TextField
            placeholder="Search by title, skills, or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-field"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon className="search-icon" />
                </InputAdornment>
              ),
            }}
            fullWidth
          />
        </div>

        {/* Job Posts Grid */}
        <Grid container spacing={3} className="jobs-grid">
          {loading ? (
            // Loading skeleton
            [1, 2, 3].map((n) => (
              <Grid item xs={12} md={6} lg={4} key={n}>
                <Card className="job-card skeleton-card">
                  <div className="skeleton-line title"></div>
                  <div className="skeleton-line"></div>
                  <div className="skeleton-line short"></div>
                </Card>
              </Grid>
            ))
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <Grid item xs={12} md={6} lg={4} key={post.postId}>
                <Card className="job-card">
                  {/* Card Header */}
                  <div className="card-header">
                    <div className="job-icon">
                      <WorkOutlineIcon />
                    </div>
                    <div className="card-actions">
                      <Tooltip title="Edit Post" arrow>
                        <IconButton
                          className="action-btn edit-btn"
                          onClick={() => handleEdit(post.postId)}
                          size="small"
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Post" arrow>
                        <IconButton
                          className="action-btn delete-btn"
                          onClick={() => handleDelete(post.postId)}
                          size="small"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </div>
                  </div>

                  {/* Job Title */}
                  <Typography variant="h6" className="job-title">
                    {post.postProfile}
                  </Typography>

                  {/* Job Description */}
                  <Typography variant="body2" className="job-description">
                    {post.postDesc}
                  </Typography>

                  {/* Experience Badge */}
                  <div className="experience-badge">
                    <span className="badge-label">Experience:</span>
                    <span className="badge-value">
                      {post.reqExperience} {post.reqExperience === 1 ? "year" : "years"}
                    </span>
                  </div>

                  {/* Tech Stack */}
                  {post.postTechStack && post.postTechStack.length > 0 && (
                    <div className="tech-stack">
                      <Typography variant="caption" className="tech-label">
                        Required Skills
                      </Typography>
                      <div className="tech-chips">
                        {post.postTechStack.map((tech, index) => (
                          <Chip
                            key={index}
                            label={tech}
                            size="small"
                            className="tech-chip"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              </Grid>
            ))
          ) : (
            // No results
            <Grid item xs={12}>
              <div className="no-results">
                <div className="no-results-icon">
                  <SearchIcon />
                </div>
                <Typography variant="h6" className="no-results-title">
                  No job posts found
                </Typography>
                <Typography variant="body2" className="no-results-text">
                  {query
                    ? `No results for "${query}". Try a different search term.`
                    : "There are currently no job postings available."}
                </Typography>
              </div>
            </Grid>
          )}
        </Grid>
      </div>
    </section>
  );
};

export default AllPosts;