import React from "react";
import Link from "next/link";
import {
  IoLogoFacebook,
  IoLogoTwitter,
  IoLogoInstagram,
  IoLogoGithub,
} from "react-icons/io5";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-airbnb">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/press" className="text-gray-600 hover:text-airbnb">
                  Press
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-airbnb">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-gray-600 hover:text-airbnb">
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/safety"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Safety information
                </Link>
              </li>
              <li>
                <Link
                  href="/cancellation"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Cancellation options
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Hosting */}
          <div>
            <h3 className="font-semibold mb-4">Hosting</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/become-host"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Become a host
                </Link>
              </li>
              <li>
                <Link
                  href="/host-resources"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Host resources
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Community forum
                </Link>
              </li>
              <li>
                <Link
                  href="/responsible-hosting"
                  className="text-gray-600 hover:text-airbnb"
                >
                  Responsible hosting
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Follow us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-gray-600 hover:text-airbnb">
                <IoLogoFacebook size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-airbnb">
                <IoLogoTwitter size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-airbnb">
                <IoLogoInstagram size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-airbnb">
                <IoLogoGithub size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Airbnb Experience Platform. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
