// queries.ts
import { apiClient } from "./client";
import type { Course, CourseCategoryRecord, APIResponse } from "./types";

export function fetchCourses(signal?: AbortSignal) {
  return apiClient<APIResponse<Course>>("/courses/", {
    signal,
    timeoutMs: 10000,
  });
}

export function fetchCourseCategories(signal?: AbortSignal) {
  return apiClient<APIResponse<CourseCategoryRecord>>("/categories/", {
    signal,
    timeoutMs: 10000,
  });
}
