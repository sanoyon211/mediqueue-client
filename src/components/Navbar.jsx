'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Button,
  Avatar,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from '@heroui/react';
import { useSession, signOut } from '@/lib/auth-client';
import { FaGraduationCap } from 'react-icons/fa';
import { MdLogout, MdMenu, MdClose } from 'react-icons/md';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await signOut();
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/tutors', label: 'Tutors' },
    ...(user
      ? [
          { href: '/add-tutor', label: 'Add Tutor' },
          { href: '/my-tutors', label: 'My Tutors' },
          { href: '/my-bookings', label: 'My Booked Sessions' },
        ]
      : []),
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <FaGraduationCap className="text-blue-600 text-3xl" />
          <span className="font-bold text-xl text-blue-600">MediQueue</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                pathname === link.href
                  ? 'text-blue-600 font-semibold'
                  : 'text-gray-600'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  as="button"
                  src={user.image || ''}
                  name={user.name}
                  size="sm"
                  className="cursor-pointer"
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </DropdownItem>
                <DropdownItem
                  key="logout"
                  color="danger"
                  startContent={<MdLogout />}
                  onPress={handleSignOut}
                >
                  Logout
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          ) : (
            <div className="flex gap-2">
              <Link href="/login">
                <Button variant="flat" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button color="primary" size="sm">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl text-gray-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium ${
                pathname === link.href
                  ? 'text-blue-600 font-semibold'
                  : 'text-gray-600'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {user ? (
            <div className="flex items-center gap-3 pt-2 border-t">
              <Avatar src={user.image || ''} name={user.name} size="sm" />
              <div>
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <button onClick={handleSignOut} className="ml-auto text-red-500">
                <MdLogout className="text-xl" />
              </button>
            </div>
          ) : (
            <div className="flex gap-2 pt-2 border-t">
              <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                <Button variant="flat" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                <Button color="primary" size="sm">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
