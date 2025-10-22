import React, { useEffect, useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Chip,
  Alert,
  Snackbar,
  CircularProgress,
  InputAdornment,
  Skeleton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import DescriptionIcon from "@mui/icons-material/Description";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Edit.css";

const initialForm = {
  postId: "",
  postProfile: "",
  reqExperience: "",
  postTechStack: [],
  postDesc: "",
};

const skillSet = [
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Java", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "Django", category: "Backend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "SQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "AWS", category: "Cloud" },
];

const Edit = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [currId] = useState(location.state?.id);

  useEffect(() => {
    if (!currId) {
      setSnackbar({
        open: true,
        message: "No job ID provided. Redirecting...",
        severity: "error",
      });
      setTimeout(() => navigate("/"), 2000);
      return;
    }

    const fetchJobData = async () => {
      setFetchingData(true);
      try {
        const response = await axios.get(`http://localhost:8080/jobPost/${currId}`);
        setForm(response.data);
      } catch (error) {
        console.error("Error fetching job data:", error);
        setSnackbar({
          open: true,
          message: "Failed to load job data",
          severity: "error",
        });
      } finally {
        setFetchingData(false);
      }
    };

    fetchJobData();
  }, [currId, navigate]);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleSkillToggle = (skillName) => {
    setForm((prevForm) => {
      const isSelected = prevForm.postTechStack.includes(skillName);
      return {
        ...prevForm,
        postTechStack: isSelected
          ? prevForm.postTechStack.filter((skill) => skill !== skillName)
          : [...prevForm.postTechStack, skillName],
      };
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.postProfile.trim()) {
      newErrors.postProfile = "Job title is required";
    }

    if (!form.reqExperience || form.reqExperience < 0) {
      newErrors.reqExperience = "Valid experience is required";
    }

    if (!form.postDesc.trim()) {
      newErrors.postDesc = "Job description is required";
    } else if (form.postDesc.trim().length < 50) {
      newErrors.postDesc = "Description should be at least 50 characters";
    }

    if (form.postTechStack.length === 0) {
      newErrors.postTechStack = "Please select at least one skill";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setSnackbar({
        open: true,
        message: "Please fix the errors in the form",
        severity: "error",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.put(
       "http://localhost:8080/jobPost",
        form
      );
      console.log("Updated:", response.data);

      setSnackbar({
        open: true,
        message: "Job post updated successfully!",
        severity: "success",
      });

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.error("Error updating job:", error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || "Failed to update job post",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const groupedSkills = skillSet.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  if (fetchingData) {
    return (
      <section className="edit-job-section">
        <div className="edit-job-container">
          <div className="form-header">
            <Skeleton variant="circular" width={64} height={64} />
            <Skeleton variant="text" width={300} height={60} />
            <Skeleton variant="text" width={400} height={30} />
          </div>
          <Paper className="form-paper" elevation={0}>
            <div className="form-grid">
              <Skeleton variant="rectangular" height={56} />
              <Skeleton variant="rectangular" height={56} />
              <Skeleton variant="rectangular" height={150} className="full-width" />
              <Skeleton variant="rectangular" height={200} className="full-width" />
            </div>
          </Paper>
        </div>
      </section>
    );
  }

  return (
    <section className="edit-job-section">
      <div className="edit-job-container">
        {/* Header */}
        <div className="form-header">
          <div className="header-icon edit-icon">
            <EditIcon />
          </div>
          <Typography variant="h4" className="form-title">
            Edit Job Posting
          </Typography>
          <Typography variant="body1" className="form-subtitle">
            Update the job details and save changes
          </Typography>
        </div>

        {/* Form */}
        <Paper className="form-paper" elevation={0}>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              
              {/* Job Title */}
              <div className="form-group">
                <TextField
                  label="Job Title"
                  placeholder="e.g., Senior Frontend Developer"
                  fullWidth
                  required
                  value={form.postProfile}
                  onChange={handleChange("postProfile")}
                  error={!!errors.postProfile}
                  helperText={errors.postProfile}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <WorkOutlineIcon className="input-icon" />
                      </InputAdornment>
                    ),
                  }}
                  className="form-input"
                />
              </div>

              {/* Experience */}
              <div className="form-group">
                <TextField
                  label="Years of Experience"
                  type="number"
                  placeholder="e.g., 3"
                  fullWidth
                  required
                  value={form.reqExperience}
                  onChange={handleChange("reqExperience")}
                  error={!!errors.reqExperience}
                  helperText={errors.reqExperience}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AccessTimeIcon className="input-icon" />
                      </InputAdornment>
                    ),
                    inputProps: { min: 0, max: 50 },
                  }}
                  className="form-input"
                />
              </div>

              {/* Job Description */}
              <div className="form-group full-width">
                <TextField
                  label="Job Description"
                  placeholder="Describe the role, responsibilities, and requirements..."
                  fullWidth
                  required
                  multiline
                  rows={5}
                  value={form.postDesc}
                  onChange={handleChange("postDesc")}
                  error={!!errors.postDesc}
                  helperText={
                    errors.postDesc ||
                    `${form.postDesc.length} / 500 characters (minimum 50)`
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <DescriptionIcon className="input-icon desc-icon" />
                      </InputAdornment>
                    ),
                  }}
                  inputProps={{ maxLength: 500 }}
                  className="form-input"
                />
              </div>

              {/* Skills Selection */}
              <div className="form-group full-width">
                <Typography variant="h6" className="skills-title">
                  Required Skills *
                </Typography>
                {errors.postTechStack && (
                  <Typography variant="caption" className="error-text">
                    {errors.postTechStack}
                  </Typography>
                )}

                <div className="skills-section">
                  {Object.entries(groupedSkills).map(([category, skills]) => (
                    <div key={category} className="skill-category">
                      <Typography variant="caption" className="category-label">
                        {category}
                      </Typography>
                      <div className="skills-chips">
                        {skills.map(({ name }) => (
                          <Chip
                            key={name}
                            label={name}
                            onClick={() => handleSkillToggle(name)}
                            color={
                              form.postTechStack.includes(name)
                                ? "primary"
                                : "default"
                            }
                            icon={
                              form.postTechStack.includes(name) ? (
                                <CheckCircleIcon />
                              ) : undefined
                            }
                            className={`skill-chip ${
                              form.postTechStack.includes(name) ? "selected" : ""
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {form.postTechStack.length > 0 && (
                  <div className="selected-skills">
                    <Typography variant="caption" className="selected-label">
                      Selected Skills ({form.postTechStack.length}):
                    </Typography>
                    <div className="selected-chips">
                      {form.postTechStack.map((skill) => (
                        <Chip
                          key={skill}
                          label={skill}
                          size="small"
                          onDelete={() => handleSkillToggle(skill)}
                          className="selected-chip"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="form-actions full-width">
                <Button
                  variant="outlined"
                  className="cancel-btn"
                  onClick={() => navigate("/")}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  className="submit-btn update-btn"
                  disabled={loading}
                  startIcon={
                    loading ? <CircularProgress size={20} /> : <CheckCircleIcon />
                  }
                >
                  {loading ? "Updating..." : "Update Job Post"}
                </Button>
              </div>
            </div>
          </form>
        </Paper>
      </div>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </section>
  );
};

export default Edit;