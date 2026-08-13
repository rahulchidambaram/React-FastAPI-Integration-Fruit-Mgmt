# 🍉 FruitVault — React + FastAPI Fruit Management App

A modern, realistic full-stack fruit catalog and inventory dashboard built with **React** (Vite) on the frontend and **FastAPI** (Uvicorn) on the backend. Features a sleek glassmorphic UI, real-time metadata enrichment, dashboard analytics, search & category filters, and dual view modes (Grid / Table).

---

## ✨ Features

- 🎨 **Glassmorphism UI**: Frosted glass panels, dark mode aesthetic, ambient radial lighting, Google Fonts (`Outfit` & `Inter`), and smooth hover animations.
- 🥭 **Automatic Fruit Intelligence**: Auto-detects fruit emojis (🍎, 🍌, 🍓, 🍊, 🍋, 🍉, 🍇, 🍍, 🥭, 🍑, 🍒, 🥝, 🫐, 🥑, 🍐, 🥥) and enriches items with calorie data, freshness scores, and category tags (*Citrus, Berries, Tropical, Stone Fruit, Tree Fruit, Melons, Exotic*).
- 📊 **Stats Dashboard**: Live inventory counter, dominant category breakdown, average caloric sum, and FastAPI server connection status (`http://localhost:8000`).
- 🗂️ **Grid & Table View Switcher**: Easily toggle between vibrant glassmorphic grid cards and a structured inventory data table.
- 🔍 **Instant Search & Category Filters**: Filter fruits by name or select category pill tags.
- ⚡ **Interactive Add Fruit Modal**: Includes live emoji preview as you type, quick suggestion chips (*Alphonso Mango, Strawberry, Avocado, Kiwi*), and instant toast notifications upon saving.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 (Vite)
- **HTTP Client**: Axios
- **Styling**: Modern Vanilla CSS with CSS Custom Properties, Glassmorphism, and Design Tokens
- **Typography**: Google Fonts (`Outfit` & `Inter`)

### Backend
- **Framework**: FastAPI (Python)
- **ASGI Server**: Uvicorn
- **Data Validation**: Pydantic
- **CORS Middleware**: Enabled for `http://localhost:5173`

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Python](https://www.python.org/) (3.9 or higher)

---

### 1. Start the FastAPI Backend

Navigate to the `backend` directory, set up a virtual environment, install dependencies, and run the FastAPI server:

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Run the FastAPI server with Uvicorn
python main.py
```

The FastAPI backend will start running at **`http://localhost:8000`**.
- API Documentation (Swagger UI): `http://localhost:8000/docs`

---

### 2. Start the React Frontend

Open a new terminal, navigate to the `frontend` directory, install Node modules, and launch the dev server:

```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Launch Vite development server
npm run dev
```

The React app will be live at **`http://localhost:5173`**.

---

## 📡 API Endpoint Reference

| Method | Endpoint | Description | Sample Request Body |
| :--- | :--- | :--- | :--- |
| **`GET`** | `/fruits` | Retrieve list of registered fruits | *N/A* |
| **`POST`** | `/fruits` | Add a new fruit to the inventory | `{"name": "Mango"}` |

---

## 💡 Git Repository Tip

If you encounter the error `error: 'frontend/' does not have a commit checked out` when running `git add .`, it is because Vite initialized a `.git` repository inside the `frontend/` folder.

To combine everything into a single root Git repository, run:

```bash
# Remove the nested .git folder inside frontend
rm -rf frontend/.git      # macOS/Linux
# or in Windows PowerShell:
Remove-Item -Recurse -Force frontend\.git

# Add files to root repository and commit
git add .
git commit -m "Add frontend, backend, and documentation"
```
