'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button, Chip, Spinner } from '@heroui/react';
import { FaStar, FaMapMarkerAlt, FaClock, FaMoneyBillWave } from 'react-icons/fa';
import { MdArrowForward } from 'react-icons/md';

export default function AvailableTutors() {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/tutors?limit=6`)
      .then((res) => res.json())
      .then((data) => {
        setTutors(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Available Tutors</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Browse our expert tutors and book your session today.
          </p>
        </div>

        {loading && (
          <div className="flex justify-center py-12">
            <Spinner size="lg" color="primary" />
          </div>
        )}

        {!loading && tutors.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-xl">No tutors available yet.</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map((tutor) => (
            <div
              key={tutor._id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition-shadow flex flex-col"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={tutor.photo || 'https://placehold.co/400x200'}
                  alt={tutor.tutorName}
                  className="w-full h-48 object-cover rounded-t-2xl"
                />
                <div className="absolute top-3 right-3">
                  <Chip color="primary" size="sm">{tutor.subject}</Chip>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-gray-800 mb-1">{tutor.tutorName}</h3>
                <p className="text-sm text-gray-500 mb-3">{tutor.institution}</p>

                <div className="space-y-2 text-sm text-gray-600 flex-1">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-blue-500" />
                    <span>{tutor.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaClock className="text-blue-500" />
                    <span>{tutor.availableDays} • {tutor.availableTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaMoneyBillWave className="text-blue-500" />
                    <span>${tutor.hourlyFee}/hour</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaStar className="text-yellow-500" />
                    <span>{tutor.totalSlot} slots available</span>
                  </div>
                </div>

                {/* Button */}
                <div className="mt-4">
                  <Link href={`/tutors/${tutor._id}`} className="w-full">
                    <Button
                      color="primary"
                      className="w-full"
                      endContent={<MdArrowForward />}
                    >
                      Book Session
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!loading && tutors.length > 0 && (
          <div className="text-center mt-10">
            <Link href="/tutors">
              <Button
                color="primary"
                variant="bordered"
                size="lg"
                endContent={<MdArrowForward />}
              >
                View All Tutors
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}