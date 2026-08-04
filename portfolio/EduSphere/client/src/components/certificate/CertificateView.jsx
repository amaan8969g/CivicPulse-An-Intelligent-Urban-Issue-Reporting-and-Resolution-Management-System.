import React from 'react';
import { Award, QrCode, ShieldCheck, CheckCircle2, Copy } from 'lucide-react';

const CertificateView = ({ certificate }) => {
  if (!certificate) return null;

  const verificationUrl = `${window.location.origin}/verify-certificate/${certificate.certificateCode}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(verificationUrl);
    } catch (e) {
      // no-op
    }
  };

  return (
    <div className="glass-panel rounded-3xl border border-amber-700/30 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-brand-500/10 p-8 border-b border-amber-700/20">
        <div className="flex items-center gap-3 text-amber-300 mb-4">
          <Award className="w-6 h-6" />
          <span className="text-sm font-semibold uppercase tracking-wider">EduSphere Certificate</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white">{certificate.course?.title || 'Course Completion'}</h2>
        <p className="text-slate-300 mt-2">Issued to {certificate.student?.name || 'Student'}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            Verified completion credential
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <div><span className="text-slate-500">Certificate Code:</span> {certificate.certificateCode}</div>
            <div><span className="text-slate-500">Verification Hash:</span> <span className="break-all">{certificate.verificationHash}</span></div>
            <div><span className="text-slate-500">Verification Link:</span> <a className="text-brand-400 underline break-all" href={verificationUrl}>{verificationUrl}</a></div>
          </div>

          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200 hover:text-white"
          >
            <Copy className="w-4 h-4" />
            Copy verification link
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-20 h-20 rounded-2xl bg-brand-950/80 border border-brand-800/40 flex items-center justify-center text-brand-300">
            <QrCode className="w-10 h-10" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">QR Verification Ready</p>
            <p className="text-xs text-slate-400">Scan or open the verification link above.</p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            SHA-256 signed credential
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateView;
