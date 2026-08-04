import axiosInstance from './axiosInstance';

export const fetchCourseCertificate = async (courseId) => {
  const response = await axiosInstance.get(`/certificates/course/${courseId}`);
  return response.data;
};

export const verifyCertificateCode = async (code) => {
  const response = await axiosInstance.get(`/certificates/verify/${code}`);
  return response.data;
};
