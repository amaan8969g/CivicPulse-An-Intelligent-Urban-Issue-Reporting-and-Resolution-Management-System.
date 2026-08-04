import React, { useState, useEffect } from 'react';
import { fetchQuizByLesson, submitQuiz } from '../../api/quizApi';
import { X, HelpCircle, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const QuizTakeModal = ({ lessonId, onClose }) => {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const res = await fetchQuizByLesson(lessonId);
        if (res.data?.quiz) setQuiz(res.data.quiz);
      } catch (err) {
        console.error('Failed to load quiz:', err);
      } finally {
        setLoading(false);
      }
    };
    loadQuiz();
  }, [lessonId]);

  const handleOptionSelect = (qIdx, oIdx) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
  };

  const handleSubmit = async () => {
    if (!quiz) return;
    setSubmitting(true);
    try {
      const formattedAnswers = Object.entries(answers).map(([k, v]) => ({
        questionIndex: parseInt(k, 10),
        selectedOption: v,
      }));

      const res = await submitQuiz(quiz._id, formattedAnswers);
      if (res.data) {
        setResult(res.data);
      }
    } catch (err) {
      console.error('Quiz submission error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-2xl rounded-3xl border border-slate-800 overflow-hidden space-y-6 p-8 relative max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {loading ? (
          <div className="py-12 text-center text-slate-400">Loading quiz questions...</div>
        ) : !quiz ? (
          <div className="py-12 text-center text-slate-400">No quiz available for this lesson.</div>
        ) : result ? (
          /* Quiz Results View */
          <div className="text-center space-y-6 py-6">
            {result.attempt?.passed ? (
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                <AlertCircle className="w-10 h-10" />
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                {result.attempt?.passed ? 'Quiz Passed!' : 'Passing Score Not Reached'}
              </h3>
              <p className="text-3xl font-extrabold text-brand-400">{result.attempt?.score}% Score</p>
              <p className="text-xs text-slate-400">
                You answered {result.correctCount} out of {result.totalQuestions} questions correctly.
              </p>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-xs hover:bg-brand-500 transition-colors"
            >
              Continue Lesson
            </button>
          </div>
        ) : (
          /* Quiz Questions View */
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-brand-400" />
                {quiz.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1">Passing score: {quiz.passingScore}%</p>
            </div>

            <div className="space-y-6">
              {quiz.questions?.map((q, qIdx) => (
                <div key={qIdx} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="text-sm font-semibold text-slate-200">
                    {qIdx + 1}. {q.questionText}
                  </div>

                  <div className="space-y-2">
                    {q.options?.map((opt, oIdx) => (
                      <label
                        key={oIdx}
                        className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                          answers[qIdx] === oIdx
                            ? 'bg-brand-950/80 border-brand-500 text-white font-medium'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q-${qIdx}`}
                          checked={answers[qIdx] === oIdx}
                          onChange={() => handleOptionSelect(qIdx, oIdx)}
                          className="accent-brand-500"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              disabled={submitting || Object.keys(answers).length === 0}
              className="w-full py-3.5 rounded-xl bg-brand-600 text-white font-bold text-xs hover:bg-brand-500 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit Quiz Answers'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default QuizTakeModal;
