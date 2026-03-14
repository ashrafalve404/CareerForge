import { useEffect, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getAdminCareerMatches, deleteCareerMatch } from '../services/api';

export default function CareerMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [expandedMatch, setExpandedMatch] = useState(null);

  const fetchMatches = async () => {
    try {
      const data = await getAdminCareerMatches();
      setMatches(data);
    } catch (error) {
      console.error('Error fetching career matches:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const handleDelete = async (matchId) => {
    if (!window.confirm('Are you sure you want to delete this career match?')) {
      return;
    }
    setDeleting(matchId);
    try {
      await deleteCareerMatch(matchId);
      setMatches(matches.filter(m => m.id !== matchId));
    } catch (error) {
      console.error('Error deleting career match:', error);
      alert('Failed to delete career match');
    } finally {
      setDeleting(null);
    }
  };

  const getCareerTitles = (results) => {
    if (!results || !results.careers) return 'No careers';
    return results.careers.map(c => c.title).join(', ');
  };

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
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Career Matches</h1>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Careers</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {matches.map((match) => (
                <tr key={match.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-600">{match.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{match.user_email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {match.created_at ? new Date(match.created_at).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <button
                      onClick={() => setExpandedMatch(expandedMatch === match.id ? null : match.id)}
                      className="text-orange-600 hover:text-orange-800 font-medium"
                    >
                      {expandedMatch === match.id ? 'Hide' : 'View'} ({match.results?.careers?.length || 0} careers)
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleDelete(match.id)}
                      disabled={deleting === match.id}
                      className="text-red-600 hover:text-red-800 disabled:opacity-50 font-medium"
                    >
                      {deleting === match.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
              {expandedMatch && (
                <tr key={`expanded-${expandedMatch}`}>
                  <td colSpan="5" className="px-6 py-4 bg-gray-50">
                    <div className="space-y-4">
                      {matches.find(m => m.id === expandedMatch)?.results?.careers?.map((career, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-lg text-gray-900">{career.title}</h3>
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                              {career.salary_range}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-3">{career.reason}</p>
                          {career.certifications && career.certifications.length > 0 && (
                            <div className="mb-2">
                              <p className="text-sm font-medium text-gray-700">Certifications:</p>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {career.certifications.map((cert, i) => (
                                  <span key={i} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                                    {cert}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {career.action_plan && career.action_plan.length > 0 && (
                            <div>
                              <p className="text-sm font-medium text-gray-700">Action Plan:</p>
                              <ol className="list-decimal list-inside text-sm text-gray-600 mt-1">
                                {career.action_plan.map((step, i) => (
                                  <li key={i}>{step}</li>
                                ))}
                              </ol>
                            </div>
                          )}
                        </div>
                      ))
                      }
                    </div>
                  </td>
                </tr>
              )}
              {matches.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                    No career matches found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
