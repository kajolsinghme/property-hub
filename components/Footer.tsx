
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="text-2xl font-bold text-purple-700">
              Property Hub
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Find a place you will love. Explore properties and discover your
              perfect home with Property Hub.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">Quick Links</h3>
            <div className="mt-3 flex flex-col gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-purple-700 transition-colors">
                Home
              </Link>
              <Link href="/properties" className="hover:text-purple-700 transition-colors">
                Properties
              </Link>
              <Link href="/about" className="hover:text-purple-700 transition-colors">
                About Us
              </Link>
              <Link href="/contact" className="hover:text-purple-700 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-5 text-center text-sm text-gray-500">
          © 2026 Property Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
