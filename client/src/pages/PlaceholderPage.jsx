import { Link } from "react-router-dom";

function PlaceholderPage({ title, description }) {
  return (
    <section
      className="container"
      style={{
        padding: "3rem 1rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "2.5rem 1.5rem",
          maxWidth: "560px",
          margin: "0 auto",
        }}
      >
        <h1 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{title}</h1>
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>{description}</p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default PlaceholderPage;
