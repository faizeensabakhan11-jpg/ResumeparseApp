/**
 * API service for communicating with the Flask backend.
 */

const API_BASE_URL = "http://localhost:5000/api";

/**
 * Upload and parse a resume file.
 * @param {File} file - The resume file to parse (PDF or DOCX)
 * @returns {Promise<Object>} - Parsed resume data
 */
export async function parseResume(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/parse`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to parse resume. Please try again.");
  }

  return data;
}

/**
 * Check if the API server is healthy.
 * @returns {Promise<boolean>}
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.ok;
  } catch {
    return false;
  }
}
