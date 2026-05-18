import Link from 'next/link';

const subjects = [
  {
    name: 'Mathematics',
    emoji: '📐',
    color: 'bg-blue-50 border-blue-200',
    count: '50+ Tutors',
  },
  {
    name: 'Physics',
    emoji: '⚡',
    color: 'bg-purple-50 border-purple-200',
    count: '30+ Tutors',
  },
  {
    name: 'Chemistry',
    emoji: '🧪',
    color: 'bg-green-50 border-green-200',
    count: '25+ Tutors',
  },
  {
    name: 'Biology',
    emoji: '🧬',
    color: 'bg-red-50 border-red-200',
    count: '20+ Tutors',
  },
  {
    name: 'English',
    emoji: '📝',
    color: 'bg-yellow-50 border-yellow-200',
    count: '40+ Tutors',
  },
  {
    name: 'Computer Science',
    emoji: '💻',
    color: 'bg-teal-50 border-teal-200',
    count: '35+ Tutors',
  },
];

export default function PopularSubjects() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Popular Subjects
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Explore tutors across a wide range of subjects tailored to your
            needs.
          </p>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {subjects.map(subject => (
            <Link href="/tutors" key={subject.name}>
              <div
                className={`${subject.color} border rounded-2xl p-4 flex flex-col items-center text-center hover:shadow-md transition-shadow cursor-pointer`}
              >
                <span className="text-4xl mb-3">{subject.emoji}</span>
                <h3 className="font-semibold text-gray-800 text-sm">
                  {subject.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{subject.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
