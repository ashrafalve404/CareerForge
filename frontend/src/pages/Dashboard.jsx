import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Briefcase, ClipboardCheck, TrendingUp, Users } from 'lucide-react';
import Section from '../components/Section';
import Container from '../components/Container';
import Button from '../components/Button';
import Card from '../components/Card';
import { getDashboard } from '../services/api';

function StatCard({ icon: Icon, label, value, color }) {
  const colors = {
    gray: 'bg-gray-100 text-gray-700',
    green: 'bg-green-100 text-green-700',
    purple: 'bg-purple-100 text-purple-700',
    orange: 'bg-orange-100 text-orange-700',
  };

  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${colors[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const dashboardData = await getDashboard();
        setData(dashboardData);
      } catch (error) {
        console.error('Failed to fetch dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-gray-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Section background="gray">
      <Container>
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-xl text-gray-600">Track your career discovery journey</p>
          </div>
          <Link to="/quiz">
            <Button leftIcon={<Plus className="h-4 w-4" />}>
              New Quiz
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <StatCard icon={ClipboardCheck} label="Quizzes Completed" value={data?.quiz_responses?.length || 0} color="gray" />
          <StatCard icon={Briefcase} label="Career Matches" value={data?.career_matches?.length || 0} color="green" />
          <StatCard icon={TrendingUp} label="This Month" value="+12%" color="purple" />
          <StatCard icon={Users} label="Active Users" value="1,234" color="orange" />
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Career Matches</h2>
          
          {data?.career_matches && data.career_matches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.career_matches.slice().reverse().flatMap((match, idx) =>
                match.careers?.map((career, careerIndex) => (
                  <div key={`${idx}-${careerIndex}`} className="bg-white p-6 rounded-xl shadow-md">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{career.title}</h3>
                        <p className="text-green-600 font-semibold mt-2">{career.salary_range}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">{career.reason}</p>
                    <ul className="space-y-2">
                      {career.action_plan.slice(0, 3).map((step, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="mt-1 w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-700">
                            {i + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          ) : (
            <Card className="text-center">
              <div className="mx-auto mb-4 w-14 h-14 flex items-center justify-center rounded-xl bg-gray-100">
                <Briefcase className="h-7 w-7 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No career matches yet</h3>
              <p className="text-gray-600 mb-6">
                Take the career quiz to get personalized recommendations
              </p>
              <Link to="/quiz">
                <Button rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Take Career Quiz
                </Button>
              </Link>
            </Card>
          )}
        </div>

        {data?.quiz_responses && data.quiz_responses.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Quiz History</h2>
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Work Style</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Environment</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Problem Solving</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Physical Work</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Education</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Salary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {data.quiz_responses.slice().reverse().map((quiz, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-700 capitalize">{quiz.work_style}</td>
                        <td className="px-6 py-4 text-sm text-gray-700 capitalize">{quiz.indoor_outdoor}</td>
                        <td className="px-6 py-4 text-sm text-gray-700 capitalize">{quiz.problem_solving}</td>
                        <td className="px-6 py-4 text-sm text-gray-700 capitalize">{quiz.physical_work}</td>
                        <td className="px-6 py-4 text-sm text-gray-700 capitalize">{quiz.education_preference}</td>
                        <td className="px-6 py-4 text-sm text-gray-700 capitalize">{quiz.salary_expectation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </Container>
    </Section>
  );
}
