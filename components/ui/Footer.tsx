import React from "react";
import Link from "next/link";

interface FooterProps {
  className?: string;
  variant?: "light" | "dark";
}

export default function Footer({
  className = "",
  variant = "light",
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const baseClasses =
    variant === "dark"
      ? "bg-black/20 backdrop-blur-sm border-t border-white/10 text-white/80"
      : "bg-gray-50 border-t border-gray-200 text-gray-600";

  return (
    <footer className={`py-4 mt-auto ${baseClasses} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <div className="text-sm">
            © {currentYear} Resume Builder. All rights reserved.
          </div>

          <div className="flex items-center space-x-4 text-sm">
            <span
              className={variant === "dark" ? "text-white/70" : "text-gray-600"}
            >
              Built with ❤️ by{" "}
              <Link
                href="https://gunasekaran-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={
                  variant === "dark"
                    ? "text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
                    : "text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
                }
              >
                Gunasekaran
              </Link>
            </span>

            <div
              className={`hidden sm:block w-px h-3 ${
                variant === "dark" ? "bg-white/20" : "bg-gray-300"
              }`}
            ></div>

            <Link
              href="https://gunasekaran-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={
                variant === "dark"
                  ? "text-white/70 hover:text-blue-400 transition-colors duration-200"
                  : "text-gray-600 hover:text-blue-600 transition-colors duration-200"
              }
            >
              Portfolio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
