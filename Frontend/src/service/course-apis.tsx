// src/services/courseService.ts
import { apiClients } from "../config/apiClients";
// import { Course, RecommendationInput } from "../schema/course-schema";

// ✅ Fetch all courses
export const getCoursesAPI = async (): Promise<any[]> => {
  const res = await fetch("/api/courses");
  if (!res.ok) throw new Error("Failed to fetch course");
  return res.json();
};

export const addCourseAPI = (data: any): Promise<any> =>
  apiClients<any>('/api/corses/', 'POST', data);

export const updatecourseAPI = (id: number, data: any): Promise<any> =>
  apiClients<any>(`/api/corese/${id}`, 'PUT', data);

export const deleteCourseAPI = (id: number): Promise<any> =>
  apiClients<any>(`/api/corese/${id}`, 'DELETE');


// ✅ Get course recommendations (Gemini AI simulated)
export const getRecommendationsAPI = async (data: any): Promise<any> => {
  const query = new URLSearchParams(data).toString();
  return apiClients<any>(`/recommendations?${query}`, 'GET');
};



export const RecommendationsAPI = async (data:any): Promise<any> => 
  apiClients<any>("/recommendations", 'POST', data);
