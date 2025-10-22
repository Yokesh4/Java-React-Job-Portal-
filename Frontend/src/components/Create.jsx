import React, { useState } from "react";
import axios from "axios";
import { 
  Briefcase, 
  FileText, 
  Clock, 
  Code, 
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Create.css";

const initial = {
  postId: "",
  postProfile: "",
  reqExperience: 0,
  postTechStack: [],
  postDesc: "",
};

const Create = () => {
  const navigate = useNavigate();
  
  // Enhanced skill categories with modern tech stack
  const skillCategories = {
    Frontend: ["React", "Vue", "Angular", "TypeScript", "Next.js"],
    Backend: ["Node.js", "Python", "Java", "Django", "Spring Boot"],
    Database: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
    DevOps: ["Docker", "Kubernetes", "AWS", "Azure", "CI/CD"],
    Mobile: ["React Native", "Flutter", "Swift", "Kotlin"],
  };

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!form.postProfile.trim()) {
      newErrors.postProfile = "Job profile is required";
    }
    
    if (!form.reqExperience || form.reqExperience < 0) {
      newErrors.reqExperience = "Valid experience is required";
    }
    
    if (!form.postDesc.trim() || form.postDesc.length < 50) {
      newErrors.postDesc = "Description must be at least 50 characters";
    }
    
    if (form.postTechStack.length === 0) {
      newErrors.postTechStack = "Select at least one skill";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle skill selection toggle
  const handleSkillToggle = (skill) => {
    setForm((prevForm) => {
      const isSelected = prevForm.postTechStack.includes(skill);
      return {
        ...prevForm,
        postTechStack: isSelected
          ? prevForm.postTechStack.filter((s) => s !== skill)
          : [...prevForm.postTechStack, skill],
      };
    });
    
    if (errors.postTechStack) {
      setErrors((prev) => ({ ...prev, postTechStack: null }));
    }
  };

  // Remove skill from selected list
  const handleRemoveSkill = (skill) => {
    setForm((prevForm) => ({
      ...prevForm,
      postTechStack: prevForm.postTechStack.filter((s) => s !== skill),
    }));
  };

  // Display notification
  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showNotification("error", "Please fix the errors before submitting");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const resp = await axios.post("http://localhost:8080/jobPost", form);
      console.log("Response:", resp.data);
      showNotification("success", "Job post created successfully!");
      
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Error creating post:", error);
      showNotification(
        "error",
        error.response?.data?.message || "Failed to create job post. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle cancel action
  const handleCancel = () => {
    setForm(initial);
    setErrors({});
    navigate("/");
  };

  return (
    <div className="create-job-section">
      <div className="create-job-container">
        
        {/* Header Section */}
        <div className="form-header">
          <div className="header-icon">
            <Briefcase />
          </div>
          <h1 className="form-title">Create Job Posting</h1>
          <p className="form-subtitle">
            Fill in the details to post a new job opportunity
          </p>
        </div>

        {/* Notification Banner */}
        {notification && (
          <div className={`notification ${notification.type}`}>
            <div className="notification-content">
              {notification.type === "success" ? (
                <CheckCircle2 size={20} />
              ) : (
                <XCircle size={20} />
              )}
              <span>{notification.message}</span>
            </div>
          </div>
        )}

        {/* Main Form */}
        <div className="form-paper">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              
              {/* Post ID Field */}
              <div className="form-group">
                <label className="form-label">
                  <Briefcase size={18} className="label-icon" />
                  Post ID (Optional)
                </label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="Auto-generated if empty"
                  value={form.postId}
                  onChange={(e) =>
                    setForm({ ...form, postId: e.target.value })
                  }
                />
                <span className="helper-text">Leave empty for auto-generation</span>
              </div>

              {/* Job Profile Field */}
              <div className="form-group">
                <label className="form-label">
                  <FileText size={18} className="label-icon" />
                  Job Profile <span className="required">*</span>
                </label>
                <input
                  type="text"
                  className={`form-input ${errors.postProfile ? "error" : ""}`}
                  placeholder="e.g., Senior Frontend Developer"
                  value={form.postProfile}
                  onChange={(e) => {
                    setForm({ ...form, postProfile: e.target.value });
                    if (errors.postProfile) {
                      setErrors({ ...errors, postProfile: null });
                    }
                  }}
                />
                {errors.postProfile && (
                  <span className="error-message">
                    <AlertCircle size={14} /> {errors.postProfile}
                  </span>
                )}
              </div>

              {/* Experience Field */}
              <div className="form-group">
                <label className="form-label">
                  <Clock size={18} className="label-icon" />
                  Years of Experience <span className="required">*</span>
                </label>
                <input
                  type="number"
                  className={`form-input ${errors.reqExperience ? "error" : ""}`}
                  placeholder="0"
                  min="0"
                  max="50"
                  value={form.reqExperience}
                  onChange={(e) => {
                    setForm({ ...form, reqExperience: e.target.value });
                    if (errors.reqExperience) {
                      setErrors({ ...errors, reqExperience: null });
                    }
                  }}
                />
                {errors.reqExperience && (
                  <span className="error-message">
                    <AlertCircle size={14} /> {errors.reqExperience}
                  </span>
                )}
              </div>

              {/* Job Description Field */}
              <div className="form-group full-width">
                <label className="form-label">
                  <FileText size={18} className="label-icon" />
                  Job Description <span className="required">*</span>
                </label>
                <textarea
                  className={`form-textarea ${errors.postDesc ? "error" : ""}`}
                  placeholder="Describe the role, responsibilities, requirements, and what makes this opportunity unique..."
                  rows="6"
                  value={form.postDesc}
                  onChange={(e) => {
                    setForm({ ...form, postDesc: e.target.value });
                    if (errors.postDesc) {
                      setErrors({ ...errors, postDesc: null });
                    }
                  }}
                />
                <div className="char-count">
                  {form.postDesc.length} characters
                  {form.postDesc.length < 50 && (
                    <span className="min-char"> • Minimum 50 characters required</span>
                  )}
                </div>
                {errors.postDesc && (
                  <span className="error-message">
                    <AlertCircle size={14} /> {errors.postDesc}
                  </span>
                )}
              </div>

              {/* Skills Section */}
              <div className="form-group full-width">
                <label className="form-label">
                  <Code size={18} className="label-icon" />
                  Required Skills <span className="required">*</span>
                </label>

                <div className="skills-section">
                  {Object.entries(skillCategories).map(([category, skills]) => (
                    <div key={category} className="skill-category">
                      <span className="category-label">{category}</span>
                      <div className="skills-chips">
                        {skills.map((skill) => (
                          <button
                            key={skill}
                            type="button"
                            className={`skill-chip ${
                              form.postTechStack.includes(skill) ? "selected" : ""
                            }`}
                            onClick={() => handleSkillToggle(skill)}
                          >
                            {skill}
                            {form.postTechStack.includes(skill) && (
                              <CheckCircle2 size={16} className="check-icon" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {errors.postTechStack && (
                  <span className="error-message">
                    <AlertCircle size={14} /> {errors.postTechStack}
                  </span>
                )}

                {/* Selected Skills Summary */}
                {form.postTechStack.length > 0 && (
                  <div className="selected-skills">
                    <span className="selected-label">
                      Selected Skills ({form.postTechStack.length})
                    </span>
                    <div className="selected-chips">
                      {form.postTechStack.map((skill) => (
                        <span key={skill} className="selected-chip">
                          {skill}
                          <button
                            type="button"
                            className="remove-chip"
                            onClick={() => handleRemoveSkill(skill)}
                            aria-label={`Remove ${skill}`}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Form Action Buttons */}
            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Creating Post...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Create Job Post
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Create;