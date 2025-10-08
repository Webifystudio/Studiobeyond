import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 3.5L29.5 12.25V21L16 29.5L2.5 21V12.25L16 3.5Z"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M16 16.75L2.5 9.25L16 2L29.5 9.25L16 16.75Z"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M2.5 21V12.25L7.33333 15.0833"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29.5 12.25V21L24.6667 18.1667"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 29.5V16.75L22.5 20.25"
          className="stroke-primary"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-xl font-bold font-headline">VividStream</span>
    </div>
  );
}
