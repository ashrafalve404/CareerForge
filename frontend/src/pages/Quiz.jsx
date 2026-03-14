import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Brain, Search, Target, Zap } from 'lucide-react';
import Section from '../components/Section';
import Container from '../components/Container';
import Button from '../components/Button';
import Card from '../components/Card';
import { getCareerResults } from '../services/api';

const questions = [
  { key: 'work_environment', question: 'What type of work environment do you prefer?', options: [
    { value: 'indoor', label: 'Indoor - Office, Shop, Facility' },
    { value: 'outdoor', label: 'Outdoor - Construction, Landscaping, Agriculture' },
    { value: 'both', label: 'Both - Mix of indoor and outdoor' },
    { value: 'mobile', label: 'Mobile - Traveling to different locations' },
  ]},
  { key: 'work_style', question: 'What work style suits you best?', options: [
    { value: 'structured', label: 'Structured - Following procedures and schedules' },
    { value: 'flexible', label: 'Flexible - Adapting to changing situations' },
    { value: 'independent', label: 'Independent - Working alone with autonomy' },
    { value: 'team', label: 'Team - Collaborative with colleagues' },
  ]},
  { key: 'physical_activity', question: 'What level of physical activity do you prefer?', options: [
    { value: 'high', label: 'High - Active, physical work, lifting, moving' },
    { value: 'moderate', label: 'Moderate - Some movement, combination of sitting and standing' },
    { value: 'low', label: 'Low - Primarily desk work, minimal physical effort' },
    { value: 'varied', label: 'Varied - Mix of sedentary and active tasks' },
  ]},
  { key: 'problem_solving', question: 'How do you feel about solving problems?', options: [
    { value: 'love', label: 'I love complex technical problems' },
    { value: 'moderate', label: 'I enjoy solving everyday problems' },
    { value: 'minimal', label: 'I prefer following established procedures' },
    { value: 'creative', label: 'I like creative problem-solving' },
  ]},
  { key: 'technical_skills', question: 'Which technical skills interest you most?', options: [
    { value: 'electrical', label: 'Electrical - Wiring, circuits, systems' },
    { value: 'mechanical', label: 'Mechanical - Engines, machinery, repair' },
    { value: 'construction', label: 'Construction - Building, carpentry, plumbing' },
    { value: 'technology', label: 'Technology - Computers, IT, automation' },
    { value: 'healthcare', label: 'Healthcare - Medical, nursing, technician' },
    { value: 'business', label: 'Business - Management, sales, accounting' },
  ]},
  { key: 'tools_equipment', question: 'What tools/equipment do you prefer working with?', options: [
    { value: 'power_tools', label: 'Power tools and heavy equipment' },
    { value: 'computers', label: 'Computers and digital devices' },
    { value: 'medical_equipment', label: 'Medical instruments and equipment' },
    { value: 'hand_tools', label: 'Hand tools and precision instruments' },
    { value: 'vehicle', label: 'Vehicles and transportation equipment' },
  ]},
  { key: 'education_preference', question: 'What type of education/training do you prefer?', options: [
    { value: 'apprenticeship', label: 'Apprenticeship - Learn while earning' },
    { value: 'vocational', label: 'Vocational/Trade school' },
    { value: 'college', label: 'College degree (2-4 years)' },
    { value: 'certification', label: 'Short-term certifications' },
    { value: 'military', label: 'Military training' },
  ]},
  { key: 'work_hours', question: 'What work schedule do you prefer?', options: [
    { value: 'standard', label: 'Standard 9-5, Monday-Friday' },
    { value: 'shift', label: 'Shift work (nights, weekends)' },
    { value: 'flexible', label: 'Flexible hours / Varies' },
    { value: 'overtime', label: 'Overtime available for extra income' },
  ]},
  { key: 'salary_expectation', question: 'What salary range are you targeting?', options: [
    { value: '30k_50k', label: '$30k - $50k per year' },
    { value: '50k_75k', label: '$50k - $75k per year' },
    { value: '75k_100k', label: '$75k - $100k per year' },
    { value: '100k_plus', label: '$100k+ per year' },
  ]},
  { key: 'job_stability', question: 'How important is job stability to you?', options: [
    { value: 'critical', label: 'Very important - Need secure, long-term employment' },
    { value: 'important', label: 'Important - Prefer stable industries' },
    { value: 'flexible', label: 'Somewhat - Open to different opportunities' },
    { value: 'adventure', label: 'Not important - Prefer variety and change' },
  ]},
  { key: 'career_growth', question: 'What career growth opportunities interest you?', options: [
    { value: 'skilled_trades', label: 'Skilled trades - Master craftsperson' },
    { value: 'management', label: 'Management track - Team leader/manager' },
    { value: 'entrepreneur', label: 'Entrepreneur - Start own business' },
    { value: 'specialist', label: 'Specialist - Expert in specific field' },
    { value: 'technical', label: 'Technical expert - Advanced certifications' },
  ]},
  { key: 'work_stress', question: 'How do you handle work stress?', options: [
    { value: 'high_pressure', label: 'Thrives under pressure' },
    { value: 'moderate', label: 'Can handle moderate stress' },
    { value: 'low', label: 'Prefers low-stress environment' },
    { value: 'balanced', label: 'Balanced - Manageable deadlines' },
  ]},
];

const analyzingSteps = [
  { icon: Search, text: "Analyzing your work preferences..." },
  { icon: Brain, text: "Processing your skills and interests..." },
  { icon: Target, text: "Matching with compatible careers..." },
  { icon: Zap, text: "Generating personalized recommendations..." },
];

export default function Quiz() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzingStep, setAnalyzingStep] = useState(0);
  const [error, setError] = useState('');

  const handleSelect = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      setError('Please answer all questions');
      return;
    }

    setIsAnalyzing(true);
    setError('');

    // Animate through steps
    const stepInterval = setInterval(() => {
      setAnalyzingStep((prev) => (prev + 1) % analyzingSteps.length);
    }, 1500);

    try {
      console.log('Submitting answers:', answers);
      const results = await getCareerResults(answers);
      console.log('Career results:', results);
      sessionStorage.setItem('careerResults', JSON.stringify(results));
      clearInterval(stepInterval);
      navigate('/results');
    } catch (err) {
      console.error('Error:', err);
      clearInterval(stepInterval);
      setIsAnalyzing(false);
      setError(err.response?.data?.detail || 'Failed to get career results. Please try again.');
    }
  };

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <>
      {/* Analyzing Overlay */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          >
            <div className="text-center">
              {/* Animated Brain Icon */}
              <div className="relative w-40 h-40 mx-auto mb-10">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 bg-orange-500/20 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                  className="absolute inset-4 bg-orange-500/30 rounded-full"
                />
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                  className="absolute inset-8 bg-orange-500/40 rounded-full"
                />
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-24 h-24 bg-orange-600 rounded-full flex items-center justify-center shadow-2xl">
                    <Brain className="h-12 w-12 text-white" />
                  </div>
                </motion.div>
              </div>

              {/* Analyzing Text */}
              <motion.div
                key={analyzingStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex items-center justify-center gap-3 mb-4"
              >
                {(() => {
                  const StepIcon = analyzingSteps[analyzingStep].icon;
                  return <StepIcon className="h-6 w-6 text-orange-500" />;
                })()}
                <h2 className="text-2xl font-bold text-white">
                  {analyzingSteps[analyzingStep].text}
                </h2>
              </motion.div>

              <p className="text-gray-400">This will only take a moment...</p>

              {/* Progress Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {analyzingSteps.map((_, index) => (
                  <motion.div
                    key={index}
                    animate={{ 
                      backgroundColor: index === analyzingStep ? '#f97316' : '#4b5563',
                      scale: index === analyzingStep ? 1.2 : 1
                    }}
                    className="w-2 h-2 rounded-full"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Section background="gray">
        <Container>
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Discovery Quiz</h1>
              <p className="text-gray-600">Question {currentStep + 1} of {questions.length}</p>
            </div>

            <div className="mb-8">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  className="bg-orange-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-8">
                {currentQuestion.question}
              </h2>

              <div className="space-y-3 mb-8">
                {currentQuestion.options.map((option) => (
                  <label
                    key={option.value}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      answers[currentQuestion.key] === option.value
                        ? 'border-orange-600 bg-orange-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name={currentQuestion.key}
                      value={option.value}
                      checked={answers[currentQuestion.key] === option.value}
                      onChange={() => handleSelect(currentQuestion.key, option.value)}
                      className="h-5 w-5 text-orange-600"
                    />
                    <span className="font-medium text-gray-900">{option.label}</span>
                  </label>
                ))}
              </div>

              {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-600">
                  {error}
                </div>
              )}

              <div className="flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={currentStep === 0 || isAnalyzing}
                  leftIcon={<ArrowLeft className="h-4 w-4" />}
                >
                  Back
                </Button>

                {currentStep < questions.length - 1 ? (
                  <Button
                    onClick={handleNext}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Next
                  </Button>
                ) : (
                  <Button 
                    onClick={handleSubmit} 
                    disabled={isAnalyzing}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Get My Results
                  </Button>
                )}
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
