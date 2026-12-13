import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="container">
        <h1>404</h1>
        <h2 style={{ marginBottom: 8 }}>Page not found</h2>
        <p>
          Sorry, we couldn&apos;t find the page you were looking for. It may have
          moved — try heading back to the homepage.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to home <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
