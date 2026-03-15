import { useEffect, useState } from 'react';
import { Users, ClipboardCheck, TrendingUp, Award } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import StatsCard from '../components/StatsCard';
import { getAdminAnalytics } from '../services/api';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const analytics = await getAdminAnalytics();
        setData(analytics);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="h-12 w-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <StatsCard
            title="Total Users"
            value={data?.total_users || 0}
            icon={Users}
            color="blue"
          />
          <StatsCard
            title="Quiz Completions"
            value={data?.quiz_completions || 0}
            icon={ClipboardCheck}
            color="green"
          />
          <StatsCard
            title="Career Matches"
            value={data?.popular_careers?.reduce((sum, c) => sum + c.count, 0) || 0}
            icon={TrendingUp}
            color="orange"
          />
          <StatsCard
            title="Top Career"
            value={data?.popular_careers?.[0]?.career || 'N/A'}
            icon={Award}
            color="purple"
          />
        </div>

        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Popular Careers</h2>
          <div className="space-y-4">
            {data?.popular_careers?.map((career, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </span>
                  <span className="font-medium text-gray-900 text-sm sm:text-base">{career.career}</span>
                </div>
                <span className="text-gray-600 text-sm sm:text-base ml-11 sm:ml-0">{career.count} recommendations</span>
              </div>
            ))}
            {(!data?.popular_careers || data.popular_careers.length === 0) && (
              <p className="text-gray-500 text-center py-4">No career data yet</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
