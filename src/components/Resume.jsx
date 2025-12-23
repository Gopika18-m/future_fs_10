import React from "react";

function Resume() {
  return (
    <section style={{ padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
        My Resume
      </h2>

      <p style={{ marginBottom: "20px", fontSize: "18px" }}>
        Click below to view or download my resume.
      </p>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: "12px 24px",
          backgroundColor: "#111",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "6px",
          fontSize: "16px"
        }}
      >
        View Resume
      </a>
    </section>
  );
}

export default Resume;
