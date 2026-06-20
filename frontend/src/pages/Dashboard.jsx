import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CircleProgress from "../components/CircleProgress";


function Dashboard() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const resultRef = React.useRef(null);
  const [role, setRole] = useState("");
  const [showForm, setShowForm] = useState(false);
  const formRef = React.useRef(null);
  // 📄 handle file upload
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // 🚀 submit PDF
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!file || !role) {
    alert("Please upload a resume and enter a role");
    return;
  }

  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("role", role); // 🔥 NEW
    formData.append(
      "userId",
      localStorage.getItem("userId")
);

    const response = await fetch("http://127.0.0.1:8000/upload-resume", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setResult(data);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);

  } catch (error) {
    console.error(error);
    alert("Error uploading file");
  }
};

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div>

      {/* 🔵 NAVBAR */}
      <div style={styles.navbar}>
        <h2>AI Resume Builder</h2>

        <div style={styles.navLinks}>
          <span onClick={() => navigate("/home")} style={styles.activeLink}>Home</span>
          <span onClick={() => navigate("/about")} style={styles.link}>About</span>
          <span onClick={() => navigate("/features")} style={styles.link}>Features</span>
          <span onClick={() => navigate("/history")}style={styles.link}>History</span>
          <button onClick={logout} style={styles.logoutBtn}>Logout</button>

        </div>
      </div>

      {/* 🔥 HERO */}
      <div style={styles.heroSection}>
        <div style={styles.heroCard}>
          
          <h1 style={styles.heroTitle}>
            Build an ATS-Optimized Resume with AI 🚀
          </h1>

          <p style={styles.heroSubtitle}>
            Get instant insights on how well your resume performs against Applicant Tracking Systems.
          </p>

          <p style={styles.heroDescription}>
            Upload your resume and receive:
            <br />
            ✔ ATS Score Analysis  
            ✔ Missing Skills & Sections  
            ✔ Smart Improvement Suggestions  
          </p>

          <p style={styles.heroTagline}>
            Land more interviews with a resume that truly stands out.
          </p>

          <button 
            style={styles.ctaButton}
            onClick={() => setShowForm(true)}
          >
            Get Started 🚀
          </button>

        </div>
      </div>

      {/* 📄 UPLOAD SECTION */}
      {showForm && !result && (
        <div ref={formRef} style={styles.formSection}>
        <div style={styles.formContainer}>
          <h2 style={styles.formTitle}>Upload Your Resume 📄</h2>

          <form onSubmit={handleSubmit} style={styles.form}>

            <input
              type="text"
              placeholder="Enter target role (e.g. Data Scientist)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={styles.input}
          />
            
            <input 
              type="file" 
              accept=".pdf"
              onChange={handleFileChange}
              style={styles.input}
            />

            <button style={styles.button}>Analyze Resume</button>
          </form>
        </div>
      </div>
)}

      {/* 🔥 RESULT */}
      {/* 🔥 RESULT */}
{result && (
  <div ref={resultRef} style={styles.resultWrapper}>
    
    <div style={styles.analysisCard}>
      
      <h2 style={styles.analysisTitle}>ATS Analysis</h2>

      {/* 🔵 ATS SCORE */}
      <div style={styles.bigCircleWrapper}>
        <CircleProgress
          value={result.final_score}
          label="ATS Score"
          color="#16a34a"
          size={220}
        />
      </div>

      {/* 🔥 TWO COLUMN FEEDBACK */}
      <div style={styles.feedbackContainer}>

        {/* ✅ WHAT IS GOOD */}
        <div style={styles.goodCard}>
          <h3 style={{ color: "#16a34a" }}>✅ What’s Good</h3>

          {/* Sections */}
          {Object.entries(result.section_details || {})
            .filter(([_, v]) => v)
            .map(([key], i) => (
              <p key={i}>✔ {key} section present</p>
            ))}

          {/* Skills */}
          {result.missing_skills?.length === 0 && (
            <p>✔ All required skills present</p>
          )}

          {/* Keywords */}
          {result.keyword_score >= 10 && (
            <p>✔ Good use of action words</p>
          )}
        </div>

        {/* ❗ NEEDS IMPROVEMENT */}
        <div style={styles.badCard}>
          <h3 style={{ color: "#dc2626" }}>⚠️ Needs Improvement</h3>

          {/* 🔥 Missing Sections */}
          {Object.entries(result.section_details || {})
            .filter(([_, v]) => !v)
            .map(([key], i) => (
              <p key={`sec-${i}`}>❌ Add {key} section</p>
            ))}

          {/* 🔥 Missing Skills */}
          {result.missing_skills?.length > 0 && (
            <>
              <p>❌ Missing Skills:</p>
              <div style={styles.tagContainer}>
                {result.missing_skills.map((s, i) => (
                  <span key={`skill-${i}`} style={styles.tag}>{s}</span>
                ))}
              </div>
            </>
          )}

          {/* 🔥 Weak Keywords */}
          {result.keyword_score < 10 && (
            <p>❌ Use more action verbs (developed, built, optimized)</p>
          )}

          {/* 🔥 Length Issue */}
          {result.length_score < 15 && (
            <p>
              ❌ Resume length is not optimal ({result.pages} page, {result.word_count} words)
            </p>
          )}

          {/* 🔥 FILTERED SUGGESTIONS */}
          {result.suggestions
            ?.filter(
              (s) =>
                !s.toLowerCase().includes("section") &&
                !s.toLowerCase().includes("skill") &&
                !s.toLowerCase().includes("experience")
            )
            .map((s, i) => (
              <p key={`sug-${i}`}>💡 {s}</p>
            ))}

          {/* ✅ If everything is good */}
          {Object.values(result.section_details || {}).every(v => v) &&
            result.missing_skills?.length === 0 &&
            result.keyword_score >= 10 &&
            result.length_score >= 15 && (
              <p style={{ color: "green", fontWeight: "500" }}>
                Your resume looks great 🚀
              </p>
          )}
        </div>
        {/* 🤖 AI Suggestions */}
{result.ai_suggestions && (
  <div
    style={{
      marginTop: "30px",
      background: "#eff6ff",
      padding: "25px",
      borderRadius: "16px",
      textAlign: "left",
      border: "1px solid #bfdbfe",
      boxShadow: "0 8px 20px rgba(37,99,235,0.15)"
    }}
  >
    <h3 style={{ color: "#2563eb" }}>
      🤖 AI Resume Suggestions
    </h3>

    <pre
      style={{
        whiteSpace: "pre-wrap",
        fontFamily: "inherit",
        lineHeight: "1.7"
      }}
    >
      {result.ai_suggestions}
    </pre>
  </div>
)}

      </div>
          <button
            style={styles.secondaryButton}
            onClick={() => {
              setResult(null);
              setFile(null);
              setRole("");
              setShowForm(true);
            }}
          >
            Analyze Another Resume 🔁
          </button>
    </div>
  </div>
)}
    </div>
  );
}
const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    backgroundColor: "#1e3a8a",
    color: "white",
  },

  navLinks: {
    display: "flex",
    gap: "28px",
    alignItems: "center",
  },

  link: {
  cursor: "pointer",
  fontSize: "17px",
  fontWeight: "500",
  transition: "0.3s",
},

 activeLink: {
  cursor: "pointer",
  fontWeight: "700",
  borderBottom: "2px solid white",
  paddingBottom: "3px",
},
navButton: {
  background: "white",
  color: "#1e3a8a",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
  transition: "0.3s",
},
  // logoutBtn: {
  //   backgroundColor: "white",
  //   color: "#1e3a8a",
  //   border: "none",
  //   padding: "8px 16px",
  //   borderRadius: "6px",
  //   cursor: "pointer",
  //   fontWeight: "bold",
  // },
  logoutBtn: {
  backgroundColor: "white",
  color: "#1e3a8a",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "700",
},
  heroSection: {
    height: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  heroCard: {
    maxWidth: "800px",
    padding: "50px",
    backgroundColor: "#f9fafb",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },

  formSection: {
  display: "flex",
  justifyContent: "center",
  padding: "170px 50px",
  background: "#f1f5f9",
},

  formContainer: {
  maxWidth: "900px",
  width: "100%",
  // background: "#ffffff",
  padding: "45px",
  borderRadius: "16px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
  border: "1px solid #e5e7eb", // subtle border
  background: "linear-gradient(135deg, #eff3fc, #dde1ec)",
  color: "#201f1f",
  boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
},
formTitle: {
  fontSize: "26px",
  fontWeight: "600",
  marginBottom: "20px",
  color: "#1e293b",
},

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    background: "linear-gradient(135deg, #eff3fc, #dde1ec)",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    background: "linear-gradient(135deg, #eff3fc, #dde1ec)",
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    minHeight: "90px",
  },

  button: {
  padding: "14px",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(135deg, #2563eb, #4f46e5)",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "0.3s",
},
  resultSection: {
  maxWidth: "900px",
  margin: "180px auto",
  paddingTop:"20px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
},

scoreCard: {
  padding: "30px",
  borderRadius: "16px",
  background: "linear-gradient(135deg, #2563eb, #4f46e5)",
  color: "white",
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
},

progressBar: {
  width: "100%",
  height: "25px",
  backgroundColor: "rgba(255,255,255,0.2)",
  borderRadius: "20px",
  overflow: "hidden",
},

progressFill: {
  height: "100%",
  backgroundColor: "#22c55e",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  fontWeight: "bold",
  transition: "0.5s",
},
secondaryButton: {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#10b981",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "15px",
},
card: {
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
},

tagContainer: {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
  marginTop: "10px",
},

tag: {
  backgroundColor: "#fee2e2",
  color: "#b91c1c",
  padding: "8px 12px",
  borderRadius: "20px",
  fontSize: "14px",
  fontWeight: "500",
},

list: {
  marginTop: "10px",
  paddingLeft: "20px",
  color: "#444",
},
circleContainer: {
  display: "flex",
  justifyContent: "space-around",
  flexWrap: "wrap",
  gap: "30px",
  marginTop: "30px",
},
resultWrapper: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "80px 20px",
  minHeight: "80vh", // 🔥 vertical center feel
  background: "linear-gradient(135deg, #eff3fc, #dde1ec)",
  color: "#201f1f",
  boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
},

analysisCard: {
  width: "100%",
  maxWidth: "1000px",
  background: "#ffffff",
  borderRadius: "20px",
  padding: "50px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
  textAlign: "center",
  border: "1px solid #e5e7eb",
},

analysisTitle: {
  marginBottom: "30px",
  fontSize: "30px",
  fontWeight: "700",
  color: "#1e293b",
},

circleContainer: {
  display: "flex",
  justifyContent: "space-around",
  flexWrap: "wrap",
  marginBottom: "30px",
},

innerCard: {
  background: "#f9fafb",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px",
  textAlign: "left",
},

tagContainer: {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  marginTop: "10px",
},

tag: {
  backgroundColor: "#fee2e2",
  color: "#b91c1c",
  padding: "6px 14px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "500",
},

list: {
  marginTop: "10px",
  paddingLeft: "20px",
},
bigCircleWrapper: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: "50px",
  padding: "20px",
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(34,197,94,0.15), transparent)",
},
feedbackContainer: {
  display: "flex",
  gap: "25px",
  marginTop: "30px",
  flexWrap: "wrap",
  justifyContent: "center",
},

goodCard: {
  flex: 1,
  minWidth: "300px",
  background: "#ecfdf5",
  padding: "25px",
  borderRadius: "16px",
  textAlign: "left",
  boxShadow: "0 8px 20px rgba(34,197,94,0.15)",
  border: "1px solid #bbf7d0",
},
badCard: {
  flex: 1,
  minWidth: "300px",
  background: "#fef2f2",
  padding: "25px",
  borderRadius: "16px",
  textAlign: "left",
  boxShadow: "0 8px 20px rgba(239,68,68,0.15)",
  border: "1px solid #fecaca",
},
heroSection: {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "130px 20px",
  background: "#f1f5f9", // light gray-blue
},

heroCard: {
  maxWidth: "800px",
  textAlign: "center",
  padding: "40px",
  borderRadius: "20px",
  background: "linear-gradient(135deg, #eff3fc, #dde1ec)",
  color: "#201f1f",
  boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
},

heroTitle: {
  fontSize: "36px",
  fontWeight: "700",
  marginBottom: "15px",
},

heroDescription: {
  fontSize: "16px",
  lineHeight: "1.8",
  marginBottom: "20px",
},

heroSubtitle: {
  fontSize: "18px",
  color: "#131211",
  marginBottom: "20px",
},

heroTagline: {
  fontSize: "14px",
  color: "#0e0d0d",
  fontStyle: "italic",
},
ctaButton: {
  marginTop: "25px",
  padding: "14px 28px",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(135deg, #eff3fc, #dde1ec)",
  color: "black",
  fontWeight: "600",
  fontSize: "16px",
  cursor: "pointer",
  boxShadow: "0 8px 20px rgba(49, 48, 48, 0.4)",
  transition: "0.3s",
},
secondaryButton: {
  marginTop: "30px",
  padding: "12px 24px",
  borderRadius: "8px",
  border: "none",
  background: "#e2e6ec",
  color: "black",
  cursor: "pointer",
},
};
export default Dashboard;