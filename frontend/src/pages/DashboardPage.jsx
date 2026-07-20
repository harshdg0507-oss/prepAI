import React from 'react';
import useAuth from '../hooks/useAuth';
import WelcomeCard from '../components/WelcomeCard';
import ProfileCard from '../components/ProfileCard';
import QuickStatsCard from '../components/QuickStatsCard';
import UpcomingFeaturesCard from '../components/UpcomingFeaturesCard';
import { Video, Award, Percent } from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Welcome Card Row */}
      <WelcomeCard name={user?.name || 'User'} />

      {/* Grid containing Profile Details and Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Profile Summary Card */}
        <div className="lg:col-span-1">
          <ProfileCard user={user} />
        </div>

        {/* Right Side: Quick Stats Column Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          <QuickStatsCard 
            title="Mocks Completed"
            value="0"
            icon={Video}
            description="Start custom scenarios in Milestone 2."
            trendColor="text-brand-purple"
          />

          <QuickStatsCard 
            title="Average Evaluation"
            value="--"
            icon={Award}
            description="Graded scorecard reports will show here."
            trendColor="text-brand-blue"
          />

          <QuickStatsCard 
            title="Readiness Index"
            value="0%"
            icon={Percent}
            description="Calculated based on your progress metrics."
            trendColor="text-brand-indigo"
          />

        </div>

      </div>

      {/* Upcoming Features Cards Row */}
      <UpcomingFeaturesCard />

    </div>
  );
};
export default DashboardPage;
