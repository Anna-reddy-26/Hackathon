# CivicConnect — Hyper-Local Civic & Welfare Navigator

CivicConnect is an accessible, rule-based welfare eligibility navigator built with **FastAPI**, **SQLite**, and **HTML/CSS/JavaScript** (with English and Telugu support). Citizens enter basic socio-demographic details and receive transparent explanations of potentially matching schemes, missing information, and non-matching criteria—without collecting sensitive identifiers such as Aadhaar numbers.

> **Disclaimer:** CivicConnect provides indicative screening only and never issues official approval. Citizens should always verify final eligibility and apply through official government portals or local offices.

## Project Structure

```text
civicconnect/
├── backend/
│   ├── main.py              # FastAPI app, API routes, static frontend mount
│   ├── database.py          # SQLite connection & table initialization
│   ├── models.py            # Pydantic validation models
│   ├── eligibility.py       # Pure Python rule-based matching engine
│   ├── schemes.py           # JSON scheme loader & SQLite queries
│   ├── data/
│   │   └── schemes.json     # Verified scheme rules, benefits, documents & Telugu translations
│   └── civicconnect.db      # SQLite database (auto-created on startup)
├── frontend/
│   ├── index.html           # Landing page & scheme catalogue
│   ├── profile.html         # Citizen information form
│   ├── results.html         # Eligibility results dashboard
│   ├── scheme.html          # Individual scheme details page
│   ├── css/
│   │   └── style.css        # Accessible responsive styling
│   └── js/
│       ├── app.js           # Bilingual EN/TE support, navigation & scheme details
│       ├── profile.js       # Profile form handling & API submission
│       └── results.js       # Results filtering & dashboard rendering
├── requirements.txt
├── README.md
└── .gitignore
```

## API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/schemes` | Fetch all schemes from SQLite |
| `GET` | `/api/schemes/{id}` | Fetch individual scheme details |
| `POST` | `/api/check-eligibility` | Validate citizen profile, save snapshot, and evaluate all scheme rules |
| `POST` | `/api/send-results` | Send or prepare an eligibility summary by email or WhatsApp |

Interactive OpenAPI docs are automatically available at `http://127.0.0.1:8000/docs`.

## Setup & Run (Windows)

```powershell
cd civicconnect
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

cd backend
uvicorn main:app --reload
```

Open **`http://127.0.0.1:8000`** in your browser. FastAPI serves both the API and the frontend static pages, eliminating CORS setup issues.

## Deploy on Render

1. Push the project root to a GitHub or GitLab repository. The local virtual environment and SQLite database are excluded by `.gitignore`.
2. In Render, choose **New → Web Service** and connect that repository.
3. Use these settings:
   - **Language:** Python 3
   - **Root Directory:** leave blank (the repository root)
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/api/health`
4. Click **Create Web Service**. When deployment finishes, open the Render URL; API docs are at `/docs`.

To send email from the deployed app, add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, and optionally `SMTP_FROM` under the service's **Environment** settings. Add Twilio settings there too if using WhatsApp. Keep credentials out of the repository.

**Database note:** CivicConnect stores users, profiles, and notification history in SQLite. Render's default filesystem is ephemeral, so that data can be lost when the service restarts or redeploys. To retain it, attach a persistent disk and set `CIVICCONNECT_DB_PATH` to a database file under its mount path, or migrate the app to a managed database.

## Deploy on an Ubuntu VPS with Docker

This deployment uses a persistent Docker volume for SQLite and Caddy to provide HTTPS. First, [install Docker Engine with the Compose plugin](https://docs.docker.com/engine/install/ubuntu/) on your VPS, and point a domain's DNS A record to the server's public IP. Allow inbound ports **80** and **443** in the VPS firewall.

Push this project to a Git repository, then on the VPS:

```bash
git clone <your-repository-url> civicconnect
cd civicconnect
cp .env.example .env
nano .env
docker compose up -d --build
```

Set `DOMAIN` in `.env` to your real domain before starting the services. Add SMTP settings there if you want server-sent email. Caddy will request and renew HTTPS certificates automatically once the domain resolves to the VPS and ports 80/443 are reachable. Open `https://your-domain/`; API docs are at `/docs`.

The SQLite database is stored in the `civicconnect-data` Docker volume and survives container rebuilds and restarts. Do not run `docker compose down -v` unless you intend to delete that volume and its data. `.env` is ignored by Git; keep its secrets private.

## Result notifications

After an eligibility check, use **Send your results** on the results page to choose Email or WhatsApp. Entering a valid mobile number starts WhatsApp delivery automatically. Signed-in users' email results go to their registered account email. Add an optional mobile number when creating an account to make it available for WhatsApp.

For direct delivery, configure these environment variables before starting the backend:

- Email: `SMTP_HOST`, `SMTP_PORT` (default `587`), `SMTP_USER`, `SMTP_PASSWORD`, and optionally `SMTP_FROM`.
- WhatsApp: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_WHATSAPP_FROM` (Twilio WhatsApp sender).

Without SMTP credentials, CivicConnect cannot send email from the server. It returns a pre-filled `mailto:` link, which opens the user's default mail app for them to send manually. For Gmail, use an App Password (requires 2-Step Verification), not your normal account password.

On Windows PowerShell, set the SMTP values in the same terminal before starting the backend:

```powershell
.\venv\Scripts\Activate.ps1
$env:SMTP_HOST = "smtp.gmail.com"
$env:SMTP_PORT = "587"
$env:SMTP_USER = "your-address@gmail.com"
$env:SMTP_FROM = $env:SMTP_USER
$securePassword = Read-Host "Gmail App Password" -AsSecureString
$env:SMTP_PASSWORD = (New-Object System.Net.NetworkCredential("", $securePassword)).Password
cd backend
uvicorn main:app --reload
```

Replace the example address with the Gmail account that will send the message. Keep the App Password private and do not commit it to the project. Restart the backend after changing SMTP settings. Delivery attempts and their status are recorded in SQLite. Without Twilio credentials, WhatsApp opens a pre-filled link instead.
