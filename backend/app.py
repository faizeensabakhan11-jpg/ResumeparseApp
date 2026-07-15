"""
Flask API for Resume Parser
Provides endpoints for uploading and parsing resumes.
"""

import os
import uuid
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
from parser import parse_resume

# ─── Configuration ────────────────────────────────────────────────────────────

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024  # 16 MB max file size

ALLOWED_EXTENSIONS = {"pdf", "docx", "doc"}


def allowed_file(filename):
    """Check if the file extension is allowed."""
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


# ─── Routes ───────────────────────────────────────────────────────────────────

@app.route("/api/health", methods=["GET"])
def health_check():
    """Health check endpoint."""
    return jsonify({"status": "healthy", "message": "Resume Parser API is running"}), 200


@app.route("/api/parse", methods=["POST"])
def parse():
    """
    Parse an uploaded resume file.
    Accepts multipart/form-data with a 'file' field.
    Returns structured JSON data extracted from the resume.
    """
    # Validate file presence
    if "file" not in request.files:
        return jsonify({"error": "No file provided. Please upload a resume."}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error": "No file selected. Please choose a file."}), 400

    # Validate file type
    if not allowed_file(file.filename):
        return jsonify({
            "error": f"Unsupported file type. Allowed formats: {', '.join(ALLOWED_EXTENSIONS)}"
        }), 400

    try:
        # Save file with unique name to avoid collisions
        filename = secure_filename(file.filename)
        unique_name = f"{uuid.uuid4().hex}_{filename}"
        file_path = os.path.join(app.config["UPLOAD_FOLDER"], unique_name)
        file.save(file_path)

        # Parse the resume
        result = parse_resume(file_path)

        # Clean up the uploaded file
        try:
            os.remove(file_path)
        except OSError:
            pass

        return jsonify({
            "success": True,
            "data": result,
            "filename": filename,
        }), 200

    except ValueError as e:
        return jsonify({"error": str(e)}), 422

    except Exception as e:
        return jsonify({"error": f"An unexpected error occurred: {str(e)}"}), 500


# ─── Error Handlers ───────────────────────────────────────────────────────────

@app.errorhandler(413)
def file_too_large(e):
    """Handle file too large error."""
    return jsonify({"error": "File too large. Maximum size is 16 MB."}), 413


@app.errorhandler(404)
def not_found(e):
    """Handle 404 errors."""
    return jsonify({"error": "Endpoint not found."}), 404


# ─── Run ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    print(">> Resume Parser API starting on http://localhost:5000")
    app.run(debug=True, host="0.0.0.0", port=5000)
