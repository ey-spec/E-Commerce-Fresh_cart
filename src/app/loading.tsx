import { FaSpinner } from "react-icons/fa6";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <FaSpinner
        role="status"
        aria-label="Loading"
        className="h-12 w-12 animate-spin text-primary-600"
      />
    </div>
  );
}