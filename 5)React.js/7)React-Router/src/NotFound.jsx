import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex flex-col items-center gap-4 rounded-xl bg-white p-8 text-center shadow-lg">
      <h1 className="text-6xl font-bold text-red-600">404</h1>
      <h2 className="text-2xl font-semibold">Page Not Found</h2>
      <p>The page you requested does not exist.</p>
      <Link
        to="/"
        className="rounded-full bg-green-500 px-5 py-2 text-white"
      >
        Go to Home
      </Link>
    </main>
  );
}

export default NotFound;
