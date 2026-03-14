import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Award } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import StatsCard from '../components/StatsCard';
import { getAdminAnalytics } from '../services/api';

export default function Analytics() {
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

  const totalRecommendations = data?.popular_careers?.reduce((sum, c) => sum + c.count, 0) || 0;
  const topCareer = data?.popular_careers?.[0];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Career Analytics</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Recommendations"
            value={totalRecommendations}
            icon={TrendingUp}
            color="green"
          />
          <StatsCard
            title="Unique Careers"
            value={data?.popular_careers?.length || 0}
            icon={BarChart3}
            color="blue"
          />
          <StatsCard
            title="Most Popular"
            value={topCareer?.career || 'N/A'}
            icon={Award}
            color="orange"
          />
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Career Popularity</h2>
          
          <div className="space-y-4">
            {data?.popular_careers?.map((career, index) => {
              const percentage = totalRecommendations > 0 
                ? Math.round((career.count / totalRecommendations) * 100) 
                : 0;
              
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">
                        {index + 1}
                      </span>
                      <span className="font-medium text-gray-900">{career.career}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-gray-900">{career.count}</span>
                      <span className="text-gray-500 text-sm ml-2">({percentage}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {(!data?.popular_careers || data.popular_careers.length === 0) && (
              <p className="text-gray-500 text-center py-8">No career analytics data yet</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
