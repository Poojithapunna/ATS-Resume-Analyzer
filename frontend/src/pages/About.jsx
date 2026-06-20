import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
function About() {
  const navigate = useNavigate();

  return (
    <>
    <Navbar/>
    <div style={styles.container}>
    <div style={styles.content}>

  <h1 style={styles.heading}>
    About AI Resume Builder
  </h1>

  <p style={styles.paragraph}>
    AI Resume Builder is an intelligent web application designed to help
    job seekers create stronger, ATS-friendly resumes and improve their
    chances of securing interviews in today's competitive job market.
  </p>

  <p style={styles.paragraph}>
    Modern recruitment processes rely heavily on Applicant Tracking
    Systems (ATS) to screen resumes before they reach recruiters.
    Many qualified candidates are often overlooked because their resumes
    fail to meet ATS requirements. Our platform helps bridge this gap
    by providing detailed resume analysis and actionable insights.
  </p>

  <p style={styles.paragraph}>
    Users can upload their resumes, select their target role, and
    instantly receive ATS scores, skill-gap analysis, section evaluation,
    and AI-powered recommendations that help improve resume quality and
    increase visibility to recruiters.
  </p>

  <p style={styles.paragraph}>
    The platform combines Artificial Intelligence, Natural Language
    Processing (NLP), and modern web technologies to deliver fast,
    accurate, and personalized resume feedback.
  </p>

  <div style={styles.techSection}>

    <h2 style={styles.subHeading}>
      Technologies Used
    </h2>

    <div style={styles.techGrid}>

      <div style={styles.techCard}>
        ⚛️ React.js
      </div>

      <div style={styles.techCard}>
        ⚡ FastAPI
      </div>

      <div style={styles.techCard}>
        🍃 MongoDB Atlas
      </div>

      <div style={styles.techCard}>
        🤖 Ollama (Qwen 2.5)
      </div>

      <div style={styles.techCard}>
        📄 PDF Processing
      </div>

      <div style={styles.techCard}>
        🧠 NLP Techniques
      </div>

      <div style={styles.techCard}>
        🔍 ATS Evaluation
      </div>

      <div style={styles.techCard}>
        ☁️ Cloud Database
      </div>

    </div>

  </div>

  <div style={styles.missionCard}>

    <h2 style={styles.subHeading}>
      Our Mission
    </h2>

    <p style={styles.paragraph}>
      Our mission is to empower job seekers with AI-driven guidance and
      data-backed resume analysis, helping them showcase their skills,
      achievements, and experience more effectively while meeting
      modern ATS standards.
    </p>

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
  heading: {
  color: "#1e3a8a",
  marginBottom: "25px",
  textAlign: "center",
},

subHeading: {
  color: "#1e3a8a",
  marginBottom: "15px",
},

paragraph: {
  fontSize: "17px",
  lineHeight: "1.8",
  color: "#444",
  marginBottom: "20px",
},

content: {
  maxWidth: "1100px",
  margin: "40px auto",
  padding: "40px",
  backgroundColor: "white",
  borderRadius: "20px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
},

techSection: {
  marginTop: "40px",
},

techGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "15px",
  marginTop: "20px",
},

techCard: {
  backgroundColor: "#eef2ff",
  padding: "15px",
  borderRadius: "12px",
  textAlign: "center",
  fontWeight: "600",
  color: "#1e3a8a",
},

missionCard: {
  marginTop: "40px",
  backgroundColor: "#f8fafc",
  padding: "25px",
  borderRadius: "15px",
  borderLeft: "5px solid #2563eb",
},
};

export default About;