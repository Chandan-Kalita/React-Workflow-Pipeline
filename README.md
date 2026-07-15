# VectorShift Frontend Technical Assessment

A pipeline builder built with React, React Flow, and Zustand on the frontend, and FastAPI on the backend, submitted as part of the VectorShift frontend technical assessment.

## Prerequisites

- Node.js and npm
- Python 3.9+

## Setup

### Frontend

```bash
cd frontend
npm i
npm run start
```

The app runs at `http://localhost:3000`.

### Backend

```bash
cd backend
python3 -m venv .venv
```

Activate the virtual environment:

- macOS / Linux:
  ```bash
  source .venv/bin/activate
  ```
- Windows:
  ```bash
  .venv\Scripts\activate
  ```

Then install dependencies and start the server:

```bash
pip install -r requirements.txt
fastapi run main.py
```

The backend runs at `http://localhost:8000`.

Make sure the backend is running before submitting a pipeline from the frontend — the submit button calls `http://localhost:8000/pipelines/parse`.

## Having trouble getting it running?

If you run into any setup issues, please reach out — I'm happy to help get it working:

- Email: chandankalita.public@gmail.com
- WhatsApp: +91 6000451693

Please don't let a local setup hiccup be a reason to reject the application — I'd really appreciate the chance to fix it or walk you through it if something doesn't run smoothly on your end.
