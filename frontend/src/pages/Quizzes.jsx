import { useEffect, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { getAdminQuizzes, deleteQuiz } from '../services/api';

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [expandedQuiz, setExpandedQuiz] = useState(null);

  const fetchQuizzes = async () => {
    try {
      const data = await getAdminQuizzes();
      setQuizzes(data);
    } catch (error) {
      console.error('Error fetching quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const handleDelete = async (quizId) => {
    if (!window.confirm('Are you sure you want to delete this quiz? This will also delete all related career matches.')) {
      return;
    }
    setDeleting(quizId);
    try {
      await deleteQuiz(quizId);
      setQuizzes(quizzes.filter(q => q.id !== quizId));
    } catch (error) {
      console.error('Error deleting quiz:', error);
      alert('Failed to delete quiz');
    } finally {
      setDeleting(null);
    }
  };

  const getAnswerSummary = (answers) => {
    if (!answers || typeof answers !== 'object') return 'No answers';
    const keys = Object.keys(answers);
    return `${keys.length} questions answered`;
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Quiz Responses</h1>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Summary</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {quizzes.map((quiz) => (
                <tr key={quiz.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-600">{quiz.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{quiz.user_email}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {quiz.created_at ? new Date(quiz.created_at).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <button
                      onClick={() => setExpandedQuiz(expandedQuiz === quiz.id ? null : quiz.id)}
                      className="text-orange-600 hover:text-orange-800 font-medium"
                    >
                      {expandedQuiz === quiz.id ? 'Hide' : 'View'} Answers ({getAnswerSummary(quiz.answers)})
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleDelete(quiz.id)}
                      disabled={deleting === quiz.id}
                      className="text-red-600 hover:text-red-800 disabled:opacity-50 font-medium"
                    >
                      {deleting === quiz.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
              {expandedQuiz && (
                <tr key={`expanded-${expandedQuiz}`}>
                  <td colSpan="5" className="px-6 py-4 bg-gray-50">
                    <div className="space-y-3">
                      {quizzes.find(q => q.id === expandedQuiz)?.answers && 
                        Object.entries(quizzes.find(q => q.id === expandedQuiz).answers).map(([question, answer]) => (
                          <div key={question} className="bg-white p-3 rounded-lg border border-gray-200">
                            <p className="text-sm font-medium text-gray-700 mb-1">Q{question}:</p>
                            <p className="text-sm text-gray-900">{answer}</p>
                          </div>
                        ))
                      }
                    </div>
                  </td>
                </tr>
              )}
              {quizzes.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                    No quiz responses found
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
