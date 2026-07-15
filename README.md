# 📄 Resume Parser

A full-stack **AI-powered Resume Parser** built with **React** (Vite) and **Flask**. Upload a PDF or DOCX resume and instantly get structured data including contact information, skills, education, and work experience.

## ✨ Features

- 🔥 **Drag & Drop Upload** — Intuitive file upload with drag-and-drop support
- 🤖 **AI-Powered Parsing** — Uses spaCy NER, regex, and keyword matching
- 📋 **Structured Output** — Extracts name, email, phone, skills, education, experience
- 🎨 **Modern UI** — Dark glassmorphism design with smooth animations
- 📥 **Export JSON** — Download parsed data as JSON
- 📱 **Responsive** — Works on desktop and mobile
- 🔒 **100% Offline** — No API keys needed, runs entirely locally

## 🛠️ Tech Stack

| Layer | Technology |
|:---|:---|
| Frontend | React, Vite, Vanilla CSS |
| Backend | Flask, Flask-CORS |
| Parsing | PyMuPDF, docx2txt, spaCy |

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+** with pip
- **Node.js 18+** with npm

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python app.py
```

The API will start on `http://localhost:5000`.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app will open on `http://localhost:5173`.

## 📡 API Endpoints

| Method | Endpoint | Description |
|:---|:---|:---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/parse` | Upload and parse resume (multipart/form-data) |

## 📁 Project Structure

```
Resume parser/
├── backend/
│   ├── app.py              # Flask API server
│   ├── parser.py           # Resume parsing engine
│   ├── requirements.txt    # Python dependencies
│   └── uploads/            # Temporary file storage
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API service
│   │   ├── App.jsx         # Main app
│   │   ├── App.css         # App styles
│   │   └── index.css       # Design system
│   └── package.json
└── README.md
```
