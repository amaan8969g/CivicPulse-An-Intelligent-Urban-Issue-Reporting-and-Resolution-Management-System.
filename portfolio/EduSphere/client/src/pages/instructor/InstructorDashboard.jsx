import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Plus, 
  Users, 
  BookOpen, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  Layers,
  FileCheck
} from 'lucide-react';

const InstructorDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Welcome Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-semibold text-purple-400">
              <GraduationCap className="w-3.5 h-3.5" />
              Instructor Portal
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Instructor Dashboard, <span className="gradient-text">{user?.name}</span>! 🎓
            </h1>
            <p className="text-slate-400 text-sm max-w-xl">
              Create curriculum modules, upload video lectures, design quizzes, and review student assignments.
            </p>
          </div>

          <Link
            to="/instructor/courses/new"
            className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-glow-purple transition-all flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Create New Course
          </Link>
        </div>
      </div>

      {/* Instructor Approval Banner */}
      {!user?.isApprovedInstructor ? (
        <div className="p-5 rounded-2xl bg-amber-950/40 border border-amber-800/60 text-amber-300 text-sm flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-amber-200">Approval Pending</h4>
            <p className="text-xs text-amber-300/90 leading-relaxed">
              Your instructor application is currently under review by an administrator. Once approved, you will be able to publish courses to the public catalog.
            </p>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Your instructor account is approved! You have full access to course authoring.</span>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">0</div>
            <div className="text-xs text-slate-400 font-medium">Total Courses Created</div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">0</div>
            <div className="text-xs text-slate-400 font-medium">Total Enrolled Students</div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">0</div>
            <div className="text-xs text-slate-400 font-medium">Active Modules</div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">0</div>
            <div className="text-xs text-slate-400 font-medium">Submissions to Grade</div>
          </div>
        </div>

      </div>

      {/* Courses List Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">My Course Management</h3>
        <div className="glass-card p-10 rounded-3xl border border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 mx-auto flex items-center justify-center text-slate-600">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-slate-200">No courses created yet</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Start building your first course syllabus, upload videos, and add interactive quizzes.
            </p>
          </div>
          <Link
            to="/instructor/courses/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-500 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Course
          </Link>
        </div>
      </div>

    </div>
  );
};

export default InstructorDashboard;
