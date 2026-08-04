import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Award, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  PlayCircle,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';
import { fetchMyEnrollments } from '../../api/enrollmentApi';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEnrollments = async () => {
      try {
        const res = await fetchMyEnrollments();
        if (res.data && res.data.enrollments) {
          setEnrollments(res.data.enrollments);
        }
      } catch (err) {
        console.error('Failed to load enrollments:', err);
      } finally {
        setLoading(false);
      }
    };
    loadEnrollments();
  }, []);

  const enrolledCount = enrollments.length;
  const completedCount = enrollments.filter((e) => e.isCompleted).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Welcome Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-950/80 border border-brand-800/50 text-xs font-semibold text-brand-400">
              <Sparkles className="w-3.5 h-3.5" />
              Student Portal
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Welcome back, <span className="gradient-text">{user?.name}</span>! 👋
            </h1>
            <p className="text-slate-400 text-sm max-w-xl">
              Track your course progress, complete active modules, and consult your AI study assistant.
            </p>
          </div>

          <Link
            to="/courses"
            className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:shadow-glow transition-all flex items-center gap-2 text-sm"
          >
            Explore New Courses
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{enrolledCount}</div>
            <div className="text-xs text-slate-400 font-medium">Enrolled Courses</div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{completedCount}</div>
            <div className="text-xs text-slate-400 font-medium">Completed Courses</div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">0</div>
            <div className="text-xs text-slate-400 font-medium">Certificates Earned</div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Active</div>
            <div className="text-xs text-slate-400 font-medium">AI Assistant Ready</div>
          </div>
        </div>

      </div>

      {/* Main Learning Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Enrolled Courses List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-brand-400" />
            Continue Learning
          </h3>

          {loading ? (
            <div className="glass-card p-6 rounded-3xl border border-slate-800 text-center">Loading...</div>
          ) : enrollments.length === 0 ? (
            <div className="glass-card p-10 rounded-3xl border border-slate-800 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 mx-auto flex items-center justify-center text-slate-600">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-slate-200">No active enrollments yet</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Explore our catalog to enroll in courses, attempt quizzes, and earn verifiable certificates.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-500 transition-colors"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {enrollments.map((e) => (
                <div key={e._id} className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img src={e.course.thumbnail} alt={e.course.title} className="w-20 h-12 object-cover rounded-md" />
                    <div>
                      <div className="text-sm font-bold text-white">{e.course.title}</div>
                      <div className="text-xs text-slate-400">{e.course.instructor?.name}</div>
                      <div className="text-xs text-slate-400">Progress: {e.progressPercentage}%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link to={`/student/course/${e.course._id}/learn`} className="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs">Continue</Link>
                    <Link to={`/courses/${e.course.slug}`} className="px-3 py-2 rounded-xl border border-slate-800 text-xs text-slate-300">View</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Assistant Quick Widget */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            AI Study Partner
          </h3>

          <div className="glass-panel p-6 rounded-3xl border border-purple-900/40 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">EduSphere AI Tutor</h4>
                <p className="text-[11px] text-purple-300 font-medium">Ready for your queries</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Have questions about your lesson topics? Use the integrated AI study assistant inside any video classroom for real-time explanations!
            </p>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 italic">
              "Explain how JWT tokens ensure stateless authentication in Express.js..."
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default StudentDashboard
