import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { verifyCertificateCode } from '../../api/certificateApi';
import { Award, Loader2, ShieldCheck, Search } from 'lucide-react';
import CertificateView from '../../components/certificate/CertificateView';

const VerifyCertificate = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const [certificateCode, setCertificateCode] = useState(code || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (code) {
      void handleVerify(code);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const handleVerify = async (value) => {
    const finalCode = (value || certificateCode).trim();
    if (!finalCode) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await verifyCertificateCode(finalCode);
      if (res.data?.certificate) {
        setResult(res.data.certificate);
        if (!code) navigate(`/verify-certificate/${finalCode}`, { replace: true });
      }
    } catch (err) {
      setError('Certificate not found or invalid certificate code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-950/80 border border-brand-800/40 text-xs font-semibold text-brand-400">
          <Award className="w-3.5 h-3.5" />
          Public Certificate Verification
        </div>
        <h1 className="text-4xl font-extrabold text-white">Verify a certificate</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Enter the certificate code from the QR or the issued credential to confirm authenticity and view the student record.
        </p>
      </div>

      <div className="glass-panel rounded-3xl border border-slate-800 p-6 md:p-8 space-y-4">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
          Certificate code
        </label>
        <div className="flex flex-col md:flex-row gap-3">
          <input
            value={certificateCode}
            onChange={(e) => setCertificateCode(e.target.value)}
            placeholder="EDU-2026-ABC123"
            className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
          <button
            type="button"
            onClick={() => handleVerify()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-600 text-white font-semibold disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Verify
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-800/50 bg-rose-950/40 px-4 py-3 text-sm text-rose-300">
            {error}
          </div>
        )}

        {result && (
          <div className="rounded-xl border border-emerald-800/50 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-300 inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Certificate verified successfully.
          </div>
        )}
      </div>

      {result && <CertificateView certificate={result} />}

      <div className="text-center">
        <Link to="/courses" className="text-sm text-brand-400 underline">
          Explore courses
        </Link>
      </div>
    </div>
  );
};

export default VerifyCertificate;
