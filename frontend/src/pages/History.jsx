import { useEffect, useState } from "react";
import Navbar from "./Navbar";
function History() {

  const [history, setHistory] = useState([]);

  useEffect(() => {

    const userId = localStorage.getItem("userId");

    fetch(`http://127.0.0.1:8000/history/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        console.log(Array.isArray(data));
        setHistory(Array.isArray(data) ? data : []);
    })
      .catch((err) => console.error(err));

  }, []);
  useEffect(() => {

  const userId = localStorage.getItem("userId");

  console.log("USER ID:", userId);

  fetch(`http://127.0.0.1:8000/history/${userId}`)
    .then((res) => res.json())
    .then((data) => {
      console.log("HISTORY:", data);
      setHistory(data);
    })
    .catch((err) => console.error(err));

}, []);

  return (
    <>
    <Navbar/>
    <div style={styles.container}>

      <h1 style={styles.heading}>
        Resume Analysis History
      </h1>

      {history.length === 0 ? (
        <p>No history found.</p>
      ) : (
        history.map((item, index) => (

          <div
            key={index}
            style={styles.card}
          >

            <h2>{item.role}</h2>

            <p>
              ATS Score:
              <strong> {item.finalScore}%</strong>
            </p>

            <p>
              Skill Match:
              <strong>
                {" "}
                {item.skillMatchPercentage}%
              </strong>
            </p>

            <p>
              Missing Skills:
              {" "}
              {item.missingSkills?.join(", ")}
            </p>

            <p>
              Missing Sections:
              {" "}
              {item.missingSections?.join(", ")}
            </p>
            <p>
                Date:
                {" "}
                {new Date(item.createdAt).toLocaleString()}
            </p>

            <details>
              <summary>
                AI Suggestions
              </summary>

              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  marginTop: "10px"
                }}
              >
                {item.aiSuggestions}
              </pre>

            </details>

          </div>

        ))
      )}

    </div>
    </>
  );
}

const styles = {

  container: {
    padding: "40px",
    maxWidth: "1000px",
    margin: "auto"
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px"
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.1)"
  }

};

export default History;