import axiosInstance from './axiosInstance';

export const fetchQuizByLesson = async (lessonId) => {
  const response = await axiosInstance.get(`/quizzes/lessons/${lessonId}`);
  return response.data;
};

export const submitQuiz = async (quizId, answers) => {
  const response = await axiosInstance.post(`/quizzes/${quizId}/submit`, { answers });
  return response.data;
};
