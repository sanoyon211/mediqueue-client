import { FaSearch, FaCalendarAlt, FaGraduationCap } from 'react-icons/fa';

const steps = [
  {
    icon: <FaSearch className="text-4xl text-blue-600" />,
    title: 'Find a Tutor',
    description:
      'Browse our list of expert tutors by subject, location, or availability.',
    step: '01',
  },
  {
    icon: <FaCalendarAlt className="text-4xl text-blue-600" />,
    title: 'Book a Session',
    description:
      'Select your preferred time slot and book your session instantly.',
    step: '02',
  },
  {
    icon: <FaGraduationCap className="text-4xl text-blue-600" />,
    title: 'Start Learning',
    description:
      'Connect with your tutor and start your personalized learning journey.',
    step: '03',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            How It Works
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Getting started with MediQueue is simple. Follow these easy steps.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(item => (
            <div
              key={item.step}
              className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {item.step}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
