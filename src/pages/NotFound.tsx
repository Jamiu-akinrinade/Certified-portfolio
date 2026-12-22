import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="container not-found">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>This page doesn’t exist.</h1>
      <Link className="text-link" to="/">Return to the portfolio →</Link>
    </main>
  );
}
