// Complete CoursePage component with all fixes
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Course, RecommendationInput } from "../schema/course-schema";
import { addCourseAPI, getCoursesAPI, getRecommendationsAPI } from "../service/course-apis";

const CoursePage: React.FC = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [recommendations, setRecommendations] = useState<Course[]>([]);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);

  // toggle UI sections
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // ✅ Fetch courses
  const { data: courses, isLoading, refetch } = useQuery<Course[]>({
    queryKey: ["courses"],
    queryFn: getCoursesAPI,
  });

  // ✅ Add new course
  const addCourseMutation = useMutation({
    mutationFn: addCourseAPI,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["courses"] }),
  });

  // 🤖 FIXED Gemini AI Recommendations Handler
  const handleRecommendation = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoadingRecommendations(true);

    try {
      const formData = new FormData(e.currentTarget);

      // Get values from form with proper trimming
      const topic = (formData.get("topic") as string)?.trim();
      const skillLevel = (formData.get("skillLevel") as string)?.toLowerCase().trim();

      // Better validation with user-friendly messages
      if (!topic) {
        alert("Please enter a topic (e.g., AI, Web Dev, Data Science)");
        return;
      }

      if (!skillLevel) {
        alert("Please select a skill level");
        return;
      }

      // Validate skill level against allowed values
      const validSkillLevels = ["beginner", "intermediate", "advanced"];
      if (!validSkillLevels.includes(skillLevel)) {
        alert("Please select a valid skill level: beginner, intermediate, or advanced");
        return;
      }

      // Create properly typed input
      const input: RecommendationInput = {
        topic: topic,
        skillLevel: skillLevel as "beginner" | "intermediate" | "advanced",
      };

      console.log("🚀 Sending recommendation request:", input);

      // Call your API
      const data = await getRecommendationsAPI(input);
      setRecommendations(data);
      console.log("✅ Recommendations received:", data);

    } catch (error: any) {
      console.error("❌ Error getting recommendations:", error);
      alert(error.message || "Failed to get recommendations. Please try again.");
    } finally {
      setIsLoadingRecommendations(false);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">📚 Course Management</h1>

      {/* Toolbar */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 transition-colors"
        >
          ➕ Add Data
        </button>
        <button
          onClick={() => setShowSearch(!showSearch)}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition-colors"
        >
          🔍 Search
        </button>
        <button
          onClick={() => refetch()}
          className="bg-purple-600 text-white px-4 py-2 rounded shadow hover:bg-purple-700 transition-colors"
        >
          ♻️ Refresh Cache
        </button>
      </div>

      {/* ➕ Add Course Form */}
      {showAddForm && (
        <div className="mb-6 p-4 border rounded-lg shadow bg-gray-50">
          <h2 className="font-semibold mb-2">➕ Add New Course</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const formData = new FormData(form);

              const newCourse = {
                uniqueId: formData.get("uniqueId") as string,
                courseName: formData.get("courseName") as string,
                courseCode: formData.get("courseCode") as string,
                universityCode: formData.get("universityCode") as string,
                universityName: formData.get("universityName") as string,
                departmentSchool: formData.get("departmentSchool") as string,
                disciplineMajor: formData.get("disciplineMajor") as string,
                courseLevel: formData.get("courseLevel") as string,
                overviewDescription: formData.get("overviewDescription") as string,
                isActive: formData.get("isActive") === "true",
              };

              addCourseMutation.mutate(newCourse);
              form.reset();
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-2"
          >
            <input name="uniqueId" placeholder="Unique ID" className="border px-2 py-1 rounded" required />
            <input name="courseName" placeholder="Course Name" className="border px-2 py-1 rounded" required />
            <input name="courseCode" placeholder="Course Code" className="border px-2 py-1 rounded" />
            <input name="universityCode" placeholder="University Code" className="border px-2 py-1 rounded" />
            <input name="universityName" placeholder="University Name" className="border px-2 py-1 rounded" />
            <input name="departmentSchool" placeholder="Department / School" className="border px-2 py-1 rounded" />
            <input name="disciplineMajor" placeholder="Discipline / Major" className="border px-2 py-1 rounded" />
            <input name="courseLevel" placeholder="Course Level (e.g. Undergraduate)" className="border px-2 py-1 rounded" />

            <textarea
              name="overviewDescription"
              placeholder="Overview Description"
              className="border px-2 py-1 rounded col-span-2"
            />

            <select
              name="isActive"
              aria-label="Course Status"
              className="border px-2 py-1 rounded col-span-2"
              defaultValue="true"
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>

            <button
              type="submit"
              className="bg-green-600 text-white px-3 py-2 rounded col-span-2 hover:bg-green-700 transition-colors"
              disabled={addCourseMutation.isPending}
            >
              {addCourseMutation.isPending ? "Adding..." : "Add Course"}
            </button>
          </form>
        </div>
      )}

      🔍 Search
      {showSearch && (
        <div className="mb-6">
          <input
            type="text"
            placeholder="🔍 Search by title or instructor..."
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      {/* 📂 Courses */}
      <h2 className="text-xl font-semibold mb-4">📂 Available Courses</h2>
      {isLoading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2">Loading courses...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {courses
            ?.filter(
              (c) =>
                c.title?.toLowerCase().includes(search.toLowerCase()) ||
                c.instructor?.toLowerCase().includes(search.toLowerCase())
            )
            .map((course) => (
              <div key={course.course_id} className="p-4 border rounded-lg shadow bg-white hover:shadow-md transition-shadow">
                <h3 className="font-bold">{course.title}</h3>
                <p className="text-sm text-gray-600">{course.description}</p>
                <p className="mt-2 text-blue-500 text-sm">
                  Instructor: {course.instructor} | Duration: {course.duration}
                </p>
              </div>
            ))}
        </div>
      )}

      {/* 🤖 FIXED Gemini AI Recommendations */}
      <div className="mt-10 p-6 border rounded-lg shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          🤖 Gemini AI Course Recommendations
        </h2>
        
        <form onSubmit={handleRecommendation} className="space-y-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Topic *
              </label>
              <input
                id="topic"
                name="topic"
                type="text"
                placeholder="e.g., AI, Web Dev, Data Science"
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={isLoadingRecommendations}
              />
            </div>
            
            <div>
              <label htmlFor="skillLevel" className="block text-sm font-medium text-gray-700 mb-2">
                Skill Level *
              </label>
              <select 
                id="skillLevel" 
                name="skillLevel" 
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={isLoadingRecommendations}
              >
                <option value="">Select Skill Level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-3 rounded-md font-medium transition-colors duration-200 flex items-center justify-center"
            disabled={isLoadingRecommendations}
          >
            {isLoadingRecommendations ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Getting Recommendations...
              </>
            ) : (
              'Get AI Recommendations'
            )}
          </button>
        </form>

        {/* Loading State */}
        {isLoadingRecommendations && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Getting personalized recommendations...</p>
          </div>
        )}

        {/* Recommendations Results */}
        {!isLoadingRecommendations && recommendations.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Recommended Courses ({recommendations.length}):
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map((course, idx) => (
                <div key={idx} className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow duration-200">
                  <h4 className="font-bold text-gray-800 text-lg mb-2">{course.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{course.description}</p>
                  <div className="text-sm text-blue-600 mt-2 space-y-1">
{(course as any).provider && <p><strong>Provider:</strong> {(course as any).provider}</p>}
{(course as any).level && <p><strong>Level:</strong> {(course as any).level}</p>}

</div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Recommendations Message */}
        {!isLoadingRecommendations && recommendations.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-4">🎯</div>
            <p className="text-lg">No recommendations yet</p>
            <p className="text-sm">Fill out the form above to get personalized course suggestions!</p>
          </div>
        )}

        {/* API Integration Note */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <h4 className="font-medium text-yellow-800 mb-2">🔧 Development Note:</h4>
          <p className="text-sm text-yellow-700">
            Make sure your backend API endpoint <code className="bg-yellow-100 px-1 rounded">/recommendations</code> is running 
            and properly configured to handle the recommendation requests.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoursePage;