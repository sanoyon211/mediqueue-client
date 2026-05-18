import Link from 'next/link';
import { MdError } from 'react-icons/md';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <MdError className="text-blue-600 text-8xl" />
      <h1 className="text-6xl font-bold text-blue-600">404</h1>
      <p className="text-xl text-gray-600">Page Not Found</p>
      <Link
        href="/"
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
}
