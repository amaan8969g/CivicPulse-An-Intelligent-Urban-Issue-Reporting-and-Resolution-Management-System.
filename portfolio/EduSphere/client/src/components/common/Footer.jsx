import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Shield, Sparkles, Award, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 mt-auto text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center shadow-glow">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">EduSphere</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              An enterprise-grade LMS built for next-generation digital learning, powered by AI study assistants and verifiable QR certificates.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/courses" className="hover:text-brand-400 transition-colors">Course Catalog</Link></li>
              <li><Link to="/verify-certificate" className="hover:text-brand-400 transition-colors">Verify Certificate</Link></li>
              <li><Link to="/register" className="hover:text-brand-400 transition-colors">Student Registration</Link></li>
              <li><Link to="/register?role=instructor" className="hover:text-brand-400 transition-colors">Teach on EduSphere</Link></li>
            </ul>
          </div>

          {/* Roles */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Portals</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/student/dashboard" className="hover:text-brand-400 transition-colors">Student Dashboard</Link></li>
              <li><Link to="/instructor/dashboard" className="hover:text-brand-400 transition-colors">Instructor Portal</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-brand-400 transition-colors">Admin Control Center</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4">Highlights</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2 text-slate-300">
                <Sparkles className="w-4 h-4 text-brand-400" />
                AI-Powered Study Mentor
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Award className="w-4 h-4 text-amber-400" />
                QR Code Verifiable Certificates
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Shield className="w-4 h-4 text-indigo-400" />
                RBAC Security System
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} EduSphere LMS. Built with MERN Stack & Clean Architecture.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
