import Link from 'next/link';
import { FaFacebookF, FaLinkedinIn, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { FaGraduationCap } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaGraduationCap className="text-blue-500 text-3xl" />
              <span className="font-bold text-xl text-white">MediQueue</span>
            </div>
            <p className="text-sm text-gray-400">
              Your trusted platform for finding and booking the best tutors online.
            </p>
          </div>

          {/* Learning Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Learning Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/tutors" className="hover:text-white transition-colors">
                  Browse Tutors
                </Link>
              </li>
              <li>
                <Link href="/add-tutor" className="hover:text-white transition-colors">
                  Become a Tutor
                </Link>
              </li>
              <li>
                <Link href="/my-bookings" className="hover:text-white transition-colors">
                  My Sessions
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Subjects */}
          <div>
            <h3 className="text-white font-semibold mb-4">Popular Subjects</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white transition-colors cursor-pointer">Mathematics</li>
              <li className="hover:text-white transition-colors cursor-pointer">Physics</li>
              <li className="hover:text-white transition-colors cursor-pointer">Chemistry</li>
              <li className="hover:text-white transition-colors cursor-pointer">English</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MdEmail className="text-blue-500" />
                support@mediqueue.com
              </li>
              <li className="flex items-center gap-2">
                <FaPhoneAlt className="text-blue-500" />
                +880 1234-567890
              </li>
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-500" />
                Dhaka, Bangladesh
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <FaFacebookF className="text-white text-sm" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <FaXTwitter className="text-white text-sm" />
              </a>

              <a
                href="#"
                className="w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors"
              >
                <FaLinkedinIn className="text-white text-sm" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>© 2025 MediQueue. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}