import Banner from '@/components/home/Banner';
import AvailableTutors from '@/components/home/AvailableTutors';
import HowItWorks from '@/components/home/HowItWorks';
import PopularSubjects from '@/components/home/PopularSubjects';

export const metadata = {
  title: 'MediQueue - Find Your Perfect Tutor',
};

export default function HomePage() {
  return   <div>
      <Banner />
      <AvailableTutors />
      <HowItWorks />
      <PopularSubjects />
    </div>;
}
