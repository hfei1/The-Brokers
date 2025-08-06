# The-Brokers

# The Brokers – UPS Mobile Voice‑&‑Text Shipping App

*Everything you need — one file.* Follow the steps below to run the **Flask API** on your PC, the **Expo** app on your phone, and create UPS shipments with **voice** or **text**.

---

## 🚀 Executive Summary

The UPS Mobile Voice-&-Text Shipping App turns any smartphone into a hands‑free UPS shipping kiosk. Users can *speak* or *type* shipment details, and the app parses, validates, and submits the label in seconds.

---

## 🧩 Core Features

| Category                          | Feature                                                                                                 | Notes                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| **Voice Shipping (Step‑by‑Step)** | App prompts for **one field at a time** (e.g., "📍 Destination address?")                               | Great for noisy warehouses; users confirm each piece. |
| **Voice Shipping (Freeform)**     | User speaks a **single sentence**: *"Ship a 10 lb box from Atlanta, GA to John Doe in Seattle."*         |                                                       |
| **Text Shipping**                 | Traditional typed form with live validation.                                                            |                                                       |

---

## 🏗️ Tech Stack

| Layer        | Technology                                | Reason                                                         |
| ------------ | ----------------------------------------- | -------------------------------------------------------------- |
| Mobile       | **React Native + Expo Go**                | Rapid cross‑platform dev, OTA updates.                        |
| Voice → Text | **Azure Cognitive Services – Speech**     | Accurate, low‑latency STT with 16‑kHz WAV.                    |
| API          | **Flask 2.3**                             | Lightweight Python API.                                       |
| Database     | **Azure SQL Server**                      | Managed relational storage for shipments and audit logs.      |

---

## 0 · Prerequisites

| Tool                | Version              |  Download                                  |
| ------------------- | -------------------- | ------------------------------------------ |
| **Git**             | any                  | [https://git‑scm.com](https://git‑scm.com) |
| **Node**            | 18 LTS               | [https://nodejs.org](https://nodejs.org)   |
| **Python**          | 3.10 – 3.12 (64‑bit) | [https://python.org](https://python.org)   |
| **Expo Go (phone)** | latest               | App Store / Play Store                     |

---

## 1 · Clone repo

```bash
git clone https://github.com/your‑org/the‑brokers.git
cd the‑brokers
```

---

## 2 · Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate          # Win PowerShell
pip install -r requirements.txt
```

### 2·a  Create `.env`

```ini
# backend/.env
AZURE_SPEECH_KEY=YOUR_KEY_HERE
AZURE_SERVICE_REGION=eastus
DB_SERVER=thebrokers.database.windows.net
DB_NAME=UPS-TheBrokers
DB_USER=thebrokers
DB_PASSWORD=y3ll0wj4ck3ts$
```

### 2·b  Install **ffmpeg** (Windows)

> **One‑time.** Must include DLLs.

```powershell
winget install --id Gyan.FFmpeg -e --source winget   # easiest
```

If winget is blocked:

1. Download **ffmpeg‑n5.x‑full_build.zip** → [https://www.gyan.dev/ffmpeg/builds/](https://www.gyan.dev/ffmpeg/builds/)
2. Un‑zip to `C:\ffmpeg` so `C:\ffmpeg\bin\ffmpeg.exe` + DLLs exist.
3. Add to PATH:

```powershell
setx PATH "%PATH%;C:\ffmpeg\bin"
```

Confirm:

```powershell
ffmpeg -version
```

### 2·c  Run Flask

```powershell
$env:FLASK_APP = "backend.py"
flask run --host 0.0.0.0 --port 5000
```

Leave this window open.

### 2·d  Open firewall (once)

```powershell
# Admin PowerShell
New-NetFirewallRule -DisplayName "Flask 5000" -Direction Inbound -Profile Private -Action Allow -Protocol TCP -LocalPort 5000
```

---

## 3 · Frontend

```powershell
cd ..\frontend
npm install
```

### 3·a  Set backend URL

```ts
// frontend/constants/config.ts
export const BACKEND = "http://<PC_IP>:5000"; // <-- replace <PC_IP>
```

Find your PC IP:

```powershell
ipconfig | findstr /I "IPv4"
```

### 3·b  Start Metro

```powershell
npx expo start --clear --lan
```

QR code appears.

---

## 4 · Phone

1. Same Wi‑Fi as PC.
2. Open **Expo Go** → Scan QR.
3. Allow _Local Network_ + _Microphone_ permissions.
4. Hold mic → speak → release.\
   Flask logs `POST /transcribe 200` and the transcript appears.

---

## 5 · Troubleshooting

| Problem                        | Fix                                                                          |
| ------------------------------ | ---------------------------------------------------------------------------- |
| **Network request failed**     | BACKEND typo or firewall rule missing.                                       |
| **Browser can’t open **``      | PC & phone on different subnets or firewall.                                 |
| **ffmpeg failed / 0‑byte WAV** | ffmpeg missing DLLs — install _full_ build.                                  |
| **SPXERR_INVALID_HEADER**      | Non‑WAV upload skipped conversion → pull latest backend with mime+ext check. |
| **Duplicate key warning**      | Update `voiceStore.ts` to use `nanoid()` IDs.                                |

---

## 6 · Key Files

| Path                           | Purpose                                                                                  |
| ------------------------------ | ---------------------------------------------------------------------------------------- |
| `backend/backend.py`           | Flask API — hard‑codes `FFMPEG = r"E:\FDM\ffmpeg.exe"` (edit if ffmpeg lives elsewhere). |
| `backend/.env`                 | Azure + DB secrets.                                                                      |
| `frontend/constants/config.ts` | BACKEND URL.                                                                             |

---

## ✅ Done

- API on ``
- Metro on ``
- Voice → WAV → Azure → transcript bubble ✔
