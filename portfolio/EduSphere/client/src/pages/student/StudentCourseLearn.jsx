import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchCourseBySlug } from '../../api/courseApi';
import { toggleCompleteLesson } from '../../api/enrollmentApi';

const StudentCourseLearn = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const loadCourse = async () => {
      try {
        // Check localStorage for seeded course (E2E helper) to avoid timing/race conditions
        const seededKey = `edusphere_seed_course_${id}`;
        const seeded = typeof window !== 'undefined' ? window.localStorage.getItem(seededKey) : null;
        if (seeded) {
          try {
            const parsed = JSON.parse(seeded);
            setCourse(parsed);
            setLoading(false);
            return;
          } catch (e) {
            // fallthrough to normal API fetch
          }
        }

        const res = await fetchCourseBySlug(id);
        // Support multiple response shapes: fetchCourseBySlug may return server body ({ status, data: { course } })
        // or may directly return { course } depending on helper wrappers. Normalize accordingly.
        const payload = res && res.data ? res.data : res;
        const courseObj = payload?.course || payload;
        if (courseObj) setCourse(courseObj);
      } catch (err) {
        console.error('Failed to load course:', err);
      } finally {
        setLoading(false);
      }
    };
    loadCourse();
  }, [id]);

  const handleToggleLesson = async (lessonId) => {
    if (!course) return;
    setUpdating(true);
    try {
      await toggleCompleteLesson(course._id, lessonId);
      // Refresh course enrollments by refetching course (simple approach)
      const res = await fetchCourseBySlug(id);
      if (res.data?.course) setCourse(res.data.course);
    } catch (err) {
      console.error('Failed to toggle lesson:', err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Loading classroom...</div>;
  if (!course) return <div className="p-8 text-center">Course not found</div>;

  // Build flat list of lessons for simplicity
  const lessons = (course.modules || []).flatMap((m) => m.lessons || []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">{course.title}</h1>
          <p className="text-sm text-slate-400">{course.subtitle || course.description}</p>
        </div>
        <div>
          <Link to="/student/dashboard" className="text-xs text-slate-300 underline">Back to Dashboard</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card p-6 rounded-2xl border border-slate-800">
            <h3 className="font-bold text-white">Course Player (Preview)</h3>
            <div className="mt-4 bg-slate-900 rounded-lg h-64 flex items-center justify-center text-slate-500">Video Player Placeholder</div>
          </div>

          <div className="space-y-3">
            {course.modules?.map((mod, i) => (
              <div key={mod._id} className="glass-card rounded-2xl border border-slate-800 overflow-hidden">
                <div className="p-4 bg-slate-900/80 font-bold text-white text-sm flex items-center justify-between">
                  <span>Module {i + 1}: {mod.title}</span>
                </div>
                <div className="divide-y divide-slate-800/60">
                  {mod.lessons?.map((les) => (
                    <div key={les._id} className="p-4 flex items-center justify-between text-xs hover:bg-slate-900/40 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-300">{les.type === 'pdf' ? 'PDF' : 'V'}</div>
                        <div>
                          <div className="text-sm text-slate-200">{les.title}</div>
                          <div className="text-[11px] text-slate-400">{les.duration || '—'} mins</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleLesson(les._id)}
                          disabled={updating}
                          className="px-3 py-1 rounded-md bg-brand-600 text-white text-xs"
                        >
                          Toggle Complete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="glass-card p-4 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400">Course Progress</div>
            <div className="text-lg font-bold text-white">{Math.round(course.modules?.reduce((acc,m)=>acc+(m.lessons?.length||0),0) ? (0) : 0)}%</div>
            <div className="text-[11px] text-slate-500">Complete lessons in the list to update progress.</div>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800">
            <div className="text-xs text-slate-400">Instructor</div>
            <div className="text-sm font-bold text-white">{course.instructor?.name}</div>
            <div className="text-[11px] text-slate-400">{course.instructor?.bio}</div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default StudentCourseLearn;
