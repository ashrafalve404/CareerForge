import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Briefcase, 
  DollarSign, 
  Award, 
  CheckCircle, 
  ChevronRight,
  Brain,
  Search,
  Target,
  Zap
} from 'lucide-react';
import Section from '../components/Section';
import Container from '../components/Container';
import Button from '../components/Button';

const analyzingSteps = [
  { icon: Search, text: "Analyzing your work preferences..." },
  { icon: Brain, text: "Processing your skills and interests..." },
  { icon: Target, text: "Matching with compatible careers..." },
  { icon: Zap, text: "Generating personalized recommendations..." },
];

export default function Results() {
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [analyzingStep, setAnalyzingStep] = useState(0);

  useEffect(() => {
    const storedResults = sessionStorage.getItem('careerResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    } else {
      navigate('/quiz');
    }
    setIsLoading(false);
  }, [navigate]);

  // Animate through analyzing steps
  useEffect(() => {
    if (!results) {
      const interval = setInterval(() => {
        setAnalyzingStep((prev) => (prev + 1) % analyzingSteps.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [results]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-gray-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Show analyzing animation if results just loaded
  if (!results) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="text-center">
          <div className="relative w-32 h-32 mx-auto mb-8">
            {/* Animated circles */}
            <div className="absolute inset-0 border-4 border-orange-200 rounded-full animate-ping" />
            <div className="absolute inset-2 border-4 border-orange-300 rounded-full animate-pulse" />
            <div className="absolute inset-4 bg-orange-600 rounded-full flex items-center justify-center">
              <Brain className="h-12 w-12 text-white animate-pulse" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Analyzing Your Responses</h2>
          <p className="text-gray-600">Our AI is working on finding your perfect career match</p>
        </div>
      </div>
    );
  }

  return (
    <Section background="gray">
      <Container>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700 mb-4">
              <Sparkles className="h-4 w-4" />
              AI-Powered Recommendations
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Career Matches</h1>
            <p className="text-xl text-gray-600">
              Based on your quiz responses, here are your top career recommendations
            </p>
          </div>

          {results?.careers && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {results.careers.map((career, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white p-6 rounded-xl shadow-md relative ${index === 0 ? 'ring-2 ring-gray-900' : ''}`}
                >
                  {index === 0 && (
                    <div className="absolute top-4 right-4 bg-gray-900 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Best Match
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{career.title}</h3>
                      <div className="flex items-center gap-2 mt-2 text-green-600">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-semibold">{career.salary_range}</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100">
                      <Briefcase className="h-6 w-6 text-gray-700" />
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">{career.reason}</p>

                  <div className="mb-4">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                      <Award className="h-4 w-4 text-gray-700" />
                      Certifications Required
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {career.certifications.map((cert, i) => (
                        <span key={i} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Action Plan
                    </h4>
                    <ul className="space-y-2">
                      {career.action_plan.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="mt-1 flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-700">
                            {i + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-gray-700">
                    <span className="text-sm font-medium">Learn more</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-12 flex justify-center gap-4">
            <Link to="/quiz">
              <Button variant="outline">Retake Quiz</Button>
            </Link>
            <Link to="/dashboard">
              <Button rightIcon={<ArrowRight className="h-4 w-4" />}>
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
