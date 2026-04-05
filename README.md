# expensease
Expensease is an expense management web application that aims to help FDM employees in dealing with the overhead that comes with collating, reviewing and tracking any expenses incurred through business related activities.

# Flask + React base Project

This project demonstrates a simple setup with **Flask backend** and **React frontend**.

---

## Project Structure

```
project-root/
├── backend/        # Flask API
│   ├── app.py
│   └── requirements.txt
├── frontend/       # React app
│   ├── package.json
│   └── src/
└── README.md
```

---

## Backend Setup (Flask)

1. Go to the backend folder:

```bash
cd backend
```

2. Create and activate virtual environment:

* Windows:

```bash
python -m venv venv
venv\Scripts\activate
```



3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Run the Flask server:

```bash
python app.py
```

Server runs at: `http://localhost:5000`

---

## Frontend Setup (React)

1. Go to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the React app:

```bash
npm start
```

React runs at: `http://localhost:3000`

---

## Connect React to Flask

* Use `fetch` to call Flask endpoints:

```javascript
fetch("http://localhost:5000/api/hello")
  .then(res => res.json())
  .then(data => console.log(data.message));
```

* Or use a proxy for cleaner requests:
  In `frontend/package.json`:

```json
"proxy": "http://localhost:5000"
```

Then fetch like:

```javascript
fetch("/api/hello")
```

---

## Notes

* Make sure Flask and React are running at the same time.
* If you get **CORS errors**, ensure `flask-cors` is installed and enabled:

```python
from flask_cors import CORS
CORS(app)
```

---

## Production Build (Optional)

1. Build React:

```bash
cd frontend
npm run build
```

2. Serve React from Flask (example):

```python
from flask import send_from_directory

@app.route("/")
def serve():
    return send_from_directory("frontend/build", "index.html")
```
