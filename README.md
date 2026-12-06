# RoadGuard AI

**Independent road-hazard and accident-scene review prototype**

**Version:** Independent Project v1.0

RoadGuard AI is a web application for reviewing road images and videos with computer-vision models. It provides separate workflows for pothole segmentation and accident-scene object detection, then presents saved results through a dashboard, history, analytics, and report screens.

> This is a prototype and decision-support tool. Model results are predictions that require human verification. The system is not an emergency service.

## Screenshots

<p align="center">
  <img src="screenshots/dashboard.png" alt="RoadGuard AI dashboard" width="49%">
  <img src="screenshots/upload.png" alt="Media upload and live camera page" width="49%">
</p>

<p align="center">
  <img src="screenshots/analytics.png" alt="Analytics dashboard" width="49%">
  <img src="screenshots/history.png" alt="Detection history" width="49%">
</p>

<p align="center">
  <img src="screenshots/about.png" alt="Project overview and workflow" width="90%">
</p>

## Problem

Road hazards and accident scenes can be difficult to identify and review consistently across large numbers of images or video clips. Manual review takes time, and findings can be hard to track without a central record.

## Solution

RoadGuard AI combines media upload, computer-vision inference, persistent detection records, summary analytics, and downloadable reports in one local web application. It helps operators organize potential findings for review; it does not confirm incidents or make emergency decisions.

## Features

- Upload road images for pothole segmentation or accident-scene review.
- Analyze supported video files by sampling video frames.
- Opt in to live accident-model analysis using the browser camera.
- Review prediction labels, confidence, severity, and stored results.
- Browse and search detection history.
- View dashboard statistics, weekly trends, and damage distribution.
- Download a generated PDF report.
- View model readiness information from the API.
- Record authority response requests for authorized review.
- Switch between dark, light, and monochrome themes.

### Supported media

- Images: JPEG, PNG, WEBP, or BMP, up to 20 MB.
- Videos: MP4, WEBM, MOV, AVI, or M4V, up to 100 MB and 60 seconds.
- Video analysis samples up to 30 frames and stores a summarized result.
- Live camera frames are sent about every 1.5 seconds while enabled and are not added to detection history.

## Application workflow

1. Select an image, video, or the optional live-camera feature.
2. The backend validates and processes the submitted media.
3. The selected model runs inference on the image or sampled video frames.
4. A prediction summary is returned and, for uploaded media, saved to the local database.
5. The operator reviews results in history, analytics, and reports.
6. Any authority response request is recorded for review; no external service is contacted.

## Implementation

### Frontend

- React, TypeScript, and Vite provide the single-page web interface.
- React Router handles the Dashboard, Upload, Analytics, History, Reports, Settings, About, and Admin pages.
- Tailwind CSS provides styling.
- Axios communicates with the backend API.
- Recharts displays analytics.

### Backend

- FastAPI exposes the HTTP API and interactive API documentation.
- SQLAlchemy maps application records to SQLite.
- Ultralytics YOLO weights perform pothole segmentation and accident-scene object detection.
- OpenCV is used for image and video processing.
- ReportLab generates PDF reports.

### Data flow

- The frontend sends media to the FastAPI backend.
- The backend processes media and stores prediction records in SQLite.
- Uploaded and processed files are stored under the backend upload directories.
- Dashboard, history, analytics, and report pages read from the API.

## Main API routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/` | API welcome and status |
| `GET` | `/health/` | Backend health status |
| `GET` | `/models/` | Model readiness information |
| `POST` | `/predict/` | Image prediction |
| `POST` | `/predict/video` | Video prediction |
| `POST` | `/predict/live-frame` | Single live-camera frame prediction |
| `GET` | `/history/` | Saved prediction history |
| `GET` | `/analytics/` | Dashboard statistics |
| `GET` | `/analytics/trend` | Seven-day detection trend |
| `GET` | `/reports/` | Report statistics |
| `GET` | `/reports/download` | Download a PDF report |
| `GET` | `/authority/actions/` | List recorded authority requests |
| `POST` | `/authority/actions/` | Record an authority request |

Interactive API documentation is available at `/docs` while the backend is running.

## Requirements

- Python and pip compatible with the packages in `backend/requirements.txt`.
- Node.js and npm.
- The model weight files expected by the backend:
  - `backend/models/road_damage_best.pt`
  - `backend/models/accident_best.pt`

Model weight files are excluded from Git. Follow the [Model provenance](#model-provenance) section for source revisions and checksums. Confirm upstream model and dataset terms before redistribution or operational use.

## Run locally on Windows

### 1. Start the backend

In PowerShell, from the project root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The API will be available at:

- `http://127.0.0.1:8000`
- `http://127.0.0.1:8000/docs`

### 2. Start the frontend

Open a second PowerShell window at the project root:

```powershell
cd frontend
npm install
$env:VITE_API_URL = "http://127.0.0.1:8000"
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`).

If the backend uses another port, set `VITE_API_URL` to that API address before starting Vite. The backend CORS configuration allows local frontend origins on ports 5173 and 5174. If Vite selects another port, add that exact local origin to the CORS allowlist in `backend/main.py`.

The database defaults to `backend/roadguard.db`. Set `ROADGUARD_DATABASE_URL` to use a different SQLAlchemy database URL.

## Development checks

From the `frontend` directory:

```powershell
npm run lint
npm run build
```

## Safety and limitations

- The models are community prototype weights and have not been validated for Kathmandu roads or operational use.
- The road-damage model covers potholes; it does not identify every kind of road damage.
- Accident-scene outputs are alerts for human review, not confirmation that an accident has occurred.
- Live camera analysis is opt-in. It is not CCTV monitoring, continuous surveillance, or a guaranteed detection service.
- Authority requests are stored for review only. The application does not contact police, ambulance, road-maintenance, or other services.
- The prototype has no live GPS/unit-location feed or authority authentication. Do not use it to dispatch responders.
- Verify model findings with people and trusted local data before taking any action.

## Model provenance

The model weight files are not included in Git. Obtain the expected files from their upstream projects and review their terms before use.

### Road damage model

- File: `backend/models/road_damage_best.pt`
- Purpose: pothole segmentation.
- Source: [FarzadNekouee/YOLOv8_Pothole_Segmentation_Road_Damage_Assessment](https://github.com/FarzadNekouee/YOLOv8_Pothole_Segmentation_Road_Damage_Assessment/tree/daa9ee8b4cb66e7ca986bd5dea6a6255a86a5720/model/best.pt)
- SHA-256: `04B05396B38DFE0801C3DB2E4CC8C77E23B23C024A4CEA37FCE8295660817704`
- The source project identifies its code/model license as MIT.

### Accident-scene model

- File: `backend/models/accident_best.pt`
- Known classes: bike-bike, bike-object, bike-person, car-bike, car-car, car-object, and car-person.
- Source: [VishalRMahajan/Nirikshan](https://github.com/VishalRMahajan/Nirikshan/tree/b3a58243199062b038f593df193c3e2662476982/backend/model/best.pt)
- SHA-256: `6FD3154E37DCA1D36E553D6E26FA53F4E29BFF3BEBB05710EED7DF1211704CD4`
- The source project identifies its code/model license as MIT.

Model repository licensing does not by itself establish rights to every underlying training dataset. Review upstream terms before redistribution or operational deployment.
