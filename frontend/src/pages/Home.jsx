import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  Target,
  Cpu, 
  TrendingUp,
  CheckCircle2,
  Users,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Star,
  Zap,
  Shield,
  Heart,
  GraduationCap,
  Wrench,
  Hammer,
  Cog
} from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Electrical Apprentice",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    quote: "CareerForge helped me discover my passion for electrical work. The quiz was spot on!",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "HVAC Technician",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    quote: "I was lost in my career search until I found CareerForge. Now I'm doing what I love.",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Plumbing Apprentice",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    quote: "The personalized action plan gave me exactly what I needed to start my journey.",
    rating: 5
  }
];

const careers = [
  { 
    title: "Electrician", 
    icon: Zap, 
    count: "12k+",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop"
  },
  { 
    title: "HVAC Technician", 
    icon: Shield, 
    count: "8k+",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop"
  },
  { 
    title: "Plumber", 
    icon: Wrench, 
    count: "10k+",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop"
  },
  { 
    title: "Carpenter", 
    icon: Hammer, 
    count: "6k+",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop"
  },
  { 
    title: "Welder", 
    icon: Cog, 
    count: "5k+",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&h=300&fit=crop"
  },
  { 
    title: "Mechanic", 
    icon: Target, 
    count: "9k+",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=400&h=300&fit=crop"
  },
];

const stats = [
  { value: "50,000+", label: "Career Matches" },
  { value: "100+", label: "Career Paths" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24/7", label: "AI Support" },
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const brands = [
    { name: "U-Haul", color: "#0095D6" },
    { name: "Delta", color: "#C81130" },
    { name: "Siemens", color: "#009999" },
    { name: "Boeing", color: "#0039A6" },
    { name: "Union Pacific", color: "#C6102F" },
    { name: "Sysco", color: "#F58220" },
    { name: "John Deere", color: "#FFD100" },
    { name: "Caterpillar", color: "#FFCD00" },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-gray-50 via-white to-orange-50">
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-300 rounded-full blur-3xl opacity-30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-orange-100 to-transparent rounded-full blur-3xl opacity-50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Cpu className="h-4 w-4" />
                AI-Powered Career Discovery
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Find Your Perfect
                <span className="text-orange-600 block">Career Path</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Discover trades and skilled careers that match your skills, interests, and goals. 
                Our AI-powered platform analyzes your preferences to recommend the ideal career for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/quiz">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-orange-600 rounded-xl hover:bg-orange-700 transition-colors shadow-lg shadow-orange-600/25"
                  >
                    Start Free Quiz
                    <ArrowRight className="h-5 w-5" />
                  </motion.button>
                </Link>
                <Link to="/login">
                  <button className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:border-orange-500 hover:text-orange-600 transition-colors">
                    Sign In
                  </button>
                </Link>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>Free to use</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>No credit card</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span>Instant results</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="hidden lg:block"
            >
              <div className="relative">
                {/* Main Hero Image */}
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=500&fit=crop" 
                    alt="Professional career planning"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white font-semibold text-lg">Start your journey today</p>
                    <p className="text-white/80 text-sm">Join thousands who've found their dream career</p>
                  </div>
                </div>
                {/* Floating cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Success Rate</p>
                      <p className="font-bold text-gray-900">98%</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Active Users</p>
                      <p className="font-bold text-gray-900">50,000+</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            Loved by recruiters, hiring managers, and leaders at:
          </p>
        </div>
        <div className="overflow-hidden">
          <div className="flex animate-slide">
            {[...brands, ...brands, ...brands].map((brand, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-16 flex items-center gap-3"
              >
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: brand.color }}
                >
                  <span className="text-white font-bold text-sm">{brand.name.charAt(0)}</span>
                </div>
                <span className="text-xl font-bold text-gray-700">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Advice Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Career Advice & Tips</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert guidance to help you succeed in your trade career journey
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                title: "Build Your Network",
                desc: "Connect with professionals in your desired field. Attend trade shows and join apprenticeship programs.",
                icon: Users,
                image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop"
              },
              {
                title: "Get Certified",
                desc: "Obtain relevant certifications and licenses. Many trade careers require specific credentials.",
                icon: Award,
                image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop"
              },
              {
                title: "Keep Learning",
                desc: "Stay updated with new technologies and techniques. Continuous learning is key to advancement.",
                icon: GraduationCap,
                image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop"
              },
              {
                title: "Create a Portfolio",
                desc: "Document your work and projects. A strong portfolio demonstrates your skills to employers.",
                icon: Briefcase,
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
              }
            ].map((advice, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className="h-40 overflow-hidden">
                  <img 
                    src={advice.image} 
                    alt={advice.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
                    <advice.icon className="h-5 w-5 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{advice.title}</h3>
                  <p className="text-gray-600 text-sm">{advice.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover your ideal career in three simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
              {[
              { 
                icon: Target, 
                title: "1. Take the Quiz", 
                desc: "Answer thoughtful questions about your work preferences, skills, interests, and career goals.",
                color: "bg-blue-100 text-blue-600",
                number: "01",
                image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop"
              },
              { 
                icon: Sparkles, 
                title: "2. AI Analysis", 
                desc: "Our advanced AI analyzes your responses and matches you with careers that fit perfectly.",
                color: "bg-orange-100 text-orange-600",
                number: "02",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop"
              },
              { 
                icon: TrendingUp, 
                title: "3. Get Results", 
                desc: "Receive personalized recommendations with salary info, required certifications, and action plans.",
                color: "bg-green-100 text-green-600",
                number: "03",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
              }
            ].map((step, index) => {
              if (index === 0) {
                return (
                  <Link to="/quiz" key={index}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.2 }}
                      viewport={{ once: true }}
                      className="relative bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={step.image} 
                          alt={step.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <span className="text-5xl font-bold text-white/30">{step.number}</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className={`w-12 h-12 ${step.color} rounded-xl flex items-center justify-center mb-4`}>
                          <step.icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                        <p className="text-gray-600">{step.desc}</p>
                      </div>
                    </motion.div>
                  </Link>
                );
              }
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow overflow-hidden group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={step.image} 
                      alt={step.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-5xl font-bold text-white/30">{step.number}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className={`w-12 h-12 ${step.color} rounded-xl flex items-center justify-center mb-4`}>
                      <step.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Careers */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Career Paths</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore the most sought-after trades and skilled professions
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {careers.map((career, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-lg transition-all cursor-pointer group overflow-hidden"
              >
                <div className="h-32 overflow-hidden">
                  <img 
                    src={career.image} 
                    alt={career.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{career.title}</h3>
                  <p className="text-sm text-gray-500">{career.count} openings</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Career Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&h=600&fit=crop" 
                  alt="Electrician at work"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <TrendingUp className="h-4 w-4" />
                Featured Career
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Electrician - High Demand Trade
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Electricians are in high demand across residential, commercial, and industrial sectors. 
                With competitive salaries and opportunities for advancement, it's one of the most 
                rewarding trade careers.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-2xl font-bold text-orange-600">$40k - $80k</p>
                  <p className="text-sm text-gray-600">Average Salary</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-2xl font-bold text-orange-600">12,000+</p>
                  <p className="text-sm text-gray-600">Job Openings</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-2xl font-bold text-orange-600">9%</p>
                  <p className="text-sm text-gray-600">Growth Rate</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-2xl font-bold text-orange-600">Short</p>
                  <p className="text-sm text-gray-600">Training Period</p>
                </div>
              </div>
              <Link to="/quiz">
                <button className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-orange-600 rounded-xl hover:bg-orange-700 transition-colors">
                  Get Matched Now
                  <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of people who found their dream career
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-xl"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img 
                  src={testimonials[currentTestimonial].image} 
                  alt={testimonials[currentTestimonial].name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-orange-100 shadow-lg"
                />
                <div className="text-center md:text-left">
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 mb-4 italic">"{testimonials[currentTestimonial].quote}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonials[currentTestimonial].name}</p>
                    <p className="text-gray-500">{testimonials[currentTestimonial].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-gray-600" />
            </button>

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-orange-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-900 relative overflow-hidden">
        {/* Background Images */}
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop" 
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose CareerForge</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              We're dedicated to helping you find the perfect career match
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Sparkles, 
                title: "AI-Powered", 
                desc: "Advanced AI technology matches you with careers based on your unique profile and preferences.",
                image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop"
              },
              { 
                icon: Heart, 
                title: "Personalized", 
                desc: "Get tailored recommendations with detailed action plans specific to your goals.",
                image: "https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=400&h=300&fit=crop"
              },
              { 
                icon: Users, 
                title: "Trusted by Thousands", 
                desc: "Join over 50,000 users who have discovered their ideal careers through our platform.",
                image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-800 rounded-2xl overflow-hidden group"
              >
                <div className="h-40 overflow-hidden">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-orange-600 to-orange-700 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-white/10 rounded-full -translate-x-1/2" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Get Started Today
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Discover Your Perfect Career?
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Take our free career quiz today and get personalized recommendations in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/quiz">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-orange-600 bg-white rounded-xl hover:bg-gray-100 transition-colors"
                >
                  Start Free Quiz
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
              <Link to="/login">
                <button className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10 transition-colors">
                  Sign In
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
