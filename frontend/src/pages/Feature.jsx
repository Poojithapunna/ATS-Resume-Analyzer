import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
function Feature() {
  const navigate = useNavigate();

  return (
    <>
    <Navbar/>
    <div style={styles.container}>
      

      <div style={styles.content}>

  <h1 style={styles.heading}>
    Platform Features
  </h1>

  <p style={styles.subtitle}>
    Explore the powerful tools designed to help job seekers build stronger,
    ATS-friendly resumes and improve their chances of landing interviews.
  </p>

  <div style={styles.featureGrid}>

    <div style={styles.featureCard}>
      <h2>📊 ATS Score Analysis</h2>
      <p>
        Evaluate how well your resume performs against Applicant Tracking
        Systems and receive a detailed ATS score.
      </p>
    </div>

    <div style={styles.featureCard}>
      <h2>🤖 AI Resume Suggestions</h2>
      <p>
        Receive intelligent recommendations powered by AI to improve your
        resume content, keywords, and presentation.
      </p>
    </div>

    <div style={styles.featureCard}>
      <h2>🎯 Skill Gap Detection</h2>
      <p>
        Identify missing skills required for your target role and understand
        areas that need improvement.
      </p>
    </div>

    <div style={styles.featureCard}>
      <h2>📄 Resume Upload</h2>
      <p>
        Upload PDF resumes directly and receive instant analysis without
        manual data entry.
      </p>
    </div>

    <div style={styles.featureCard}>
      <h2>📚 Resume History</h2>
      <p>
        Access previous resume analyses and track your progress over time.
      </p>
    </div>

    <div style={styles.featureCard}>
      <h2>🔐 Secure Authentication</h2>
      <p>
        Create accounts, log in securely, and maintain personalized resume
        records.
      </p>
    </div>

    <div style={styles.featureCard}>
      <h2>⚡ Fast Processing</h2>
      <p>
        Built with FastAPI and optimized AI models for quick and responsive
        resume evaluation.
      </p>
    </div>

    <div style={styles.featureCard}>
      <h2>☁️ Cloud Storage</h2>
      <p>
        Resume analysis history is stored securely using MongoDB Atlas for
        easy access anytime.
      </p>
    </div>

  </div>

</div>

    </div>
    </>
  );
}

const styles = {
  container: {
    fontFamily: "sans-serif",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    backgroundColor: "#1e3a8a",
    color: "white",
  },

  navLinks: {
    display: "flex",
    gap: "20px",
  },

  link: {
    cursor: "pointer",
  },

  active: {
    fontWeight: "bold",
    textDecoration: "underline",
  },

  content: {
    padding: "80px 20px",
    textAlign: "center",
  },

  list: {
    marginTop: "20px",
    lineHeight: "2",
    listStyle: "none",
  },
  heading: {
  textAlign: "center",
  color: "#1e3a8a",
  marginBottom: "15px",
},

subtitle: {
  textAlign: "center",
  color: "#555",
  marginBottom: "40px",
  maxWidth: "700px",
  margin: "0 auto 40px",
},

content: {
  maxWidth: "1200px",
  margin: "40px auto",
  padding: "20px",
},

featureGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "25px",
},

featureCard: {
  background: "white",
  padding: "25px",
  borderTop: "2px solid #2563eb",
  borderRadius: "18px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  transition: "0.3s",
  cursor: "pointer",
},
};

export default Feature;