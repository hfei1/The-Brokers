# backend/backend.py
import os, uuid, pathlib, tempfile, subprocess, shutil, datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import azure.cognitiveservices.speech as speechsdk
from dotenv import load_dotenv
from database import get_db_connection   # your DB helper

###############################################################################
# 0.  CONFIGURATION                                                           #
###############################################################################
load_dotenv()

AZURE_SPEECH_KEY     = os.getenv("AZURE_SPEECH_KEY")
AZURE_SERVICE_REGION = os.getenv("AZURE_SERVICE_REGION")

# ── ABSOLUTE PATH TO ffmpeg ──────────────────────────────────────────────
# FFMPEG = r"E:\FDM\ffmpeg.exe"          # ← change if the exe lives elsewhere
FFMPEG = "/opt/homebrew/bin/ffmpeg"          # ← updated for macOS
# ─────────────────────────────────────────────────────────────────────────────

DEBUG_DIR = pathlib.Path(__file__).parent / "debug_audio"

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})   # allow Expo dev hosts

###############################################################################
# 1.  HELPERS                                                                  #
###############################################################################
def transcribe_audio(wav_path: str) -> str:
    speech_config = speechsdk.SpeechConfig(
        subscription=AZURE_SPEECH_KEY,
        region=AZURE_SERVICE_REGION,
    )
    speech_config.speech_recognition_language = "en-US"
    speech_config.output_format = speechsdk.OutputFormat.Detailed  # richer JSON

    audio_config = speechsdk.audio.AudioConfig(filename=wav_path)
    result = speechsdk.SpeechRecognizer(
        speech_config=speech_config,
        audio_config=audio_config,
    ).recognize_once()

    # ---------- DEBUG ----------
    print("[azure] reason:", result.reason)
    if result.reason == speechsdk.ResultReason.NoMatch:
        print("[azure] NoMatch details:", result.no_match_details)
    elif result.reason == speechsdk.ResultReason.Canceled:
        cd = result.cancellation_details
        print("[azure] Canceled:", cd.reason, cd.error_details)
    else:
        # detailed output has JSON with confidence, etc.
        print("[azure] NBest:", result.properties.get(
              speechsdk.PropertyId.SpeechServiceResponse_JsonResult, ""))
    # ---------------------------

    return result.text if result.reason == speechsdk.ResultReason.RecognizedSpeech else ""


def convert_to_wav(src_path: str) -> str:
    """Convert any audio file to 16 kHz mono 16‑bit PCM WAV via ffmpeg."""
    dst = pathlib.Path(tempfile.gettempdir()) / f"{uuid.uuid4()}.wav"
    # NO stdout/stderr redirection → see errors if any
    subprocess.run(
        [FFMPEG, "-y", "-i", src_path,
         "-ac", "1", "-ar", "16000", "-sample_fmt", "s16", dst],
        check=True
    )
    return str(dst)

###############################################################################
# 2.  ROUTES                                                                   #
###############################################################################
@app.route("/transcribe", methods=["POST"])
def transcribe():
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    audio_file = request.files["file"]
    upload_tmp = tempfile.NamedTemporaryFile(delete=False)
    audio_file.save(upload_tmp.name)

    wav_path = None
    try:
                # ---------- decide if conversion is needed ----------
        mime = (audio_file.mimetype or "").lower()
        ext  = pathlib.Path(audio_file.filename or "").suffix.lower()

        # treat as real WAV only if mime **and** ext say so
        looks_like_wav = (
            mime.startswith(("audio/wav", "audio/wave", "audio/x-wav"))
            and ext == ".wav"
        )

        wav_path = upload_tmp.name if looks_like_wav else convert_to_wav(upload_tmp.name)


        # ---------- debug: print size & path ----------
        size = os.path.getsize(wav_path)
        print(f"[debug] wav_path={wav_path}  size={size} bytes")

        # optional: save a copy for inspection
        DEBUG_DIR.mkdir(exist_ok=True)
        shutil.copy(wav_path, DEBUG_DIR /
                    f"{datetime.datetime.now():%Y%m%d_%H%M%S}.wav")

        transcript = transcribe_audio(wav_path)
        return jsonify({"transcript": transcript})

    except subprocess.CalledProcessError as e:
        print("[ffmpeg error]", e)
        return jsonify({"error": "ffmpeg failed", "details": str(e)}), 500

    finally:
        for p in {upload_tmp.name, wav_path}:
            try:
                if p and os.path.exists(p):
                    os.remove(p)
            except PermissionError:
                # another process (ffmpeg, antivirus) still holds the file;
                # skip deletion — the OS will clean %TEMP% later
                pass


@app.route("/debug_audio/<path:fname>")
def debug_audio(fname):                        # download saved wavs
    return send_from_directory(DEBUG_DIR, fname, as_attachment=True)

@app.route("/get_shipments")
def get_shipments():
    conn = get_db_connection()
    try:
        cur = conn.cursor()
        cur.execute("SELECT * FROM Shipments")
        cols = [c[0] for c in cur.description]
        return jsonify([dict(zip(cols, row)) for row in cur.fetchall()])
    finally:
        conn.close()

@app.route('/create_shipments', methods=['POST'])
def create_shipments():
    try:
        # Get shipment data from request
        shipment_data = request.json
        
        # Validate input
        if not shipment_data:
            return jsonify({"error": "No shipment data provided"}), 400
        
        # Connect to database
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Execute stored procedure with individual parameters
        cursor.execute("""
        EXEC [dbo].[usp_InsertShipments]
            @TrackingNumber = ?,
            @RecipientName = ?,
            @RecipientAddress = ?,
            @RecipientCity = ?,
            @RecipientState = ?,
            @RecipientPostalCode = ?,
            @RecipientCountry = ?,
            @SenderName = ?,
            @SenderAddress = ?,
            @SenderCity = ?,
            @SenderState = ?,
            @SenderPostalCode = ?,
            @SenderCountry = ?,
            @ShipmentDate = ?,
            @EstimatedDeliveryDate = ?,
            @PackageWeight = ?,
            @PackageLength = ?,
            @PackageWidth = ?,
            @PackageHeight = ?,
            @ShippingMethod = ?,
            @ServiceLevel = ?,
            @ShippingCost = ?,
            @ContentsDescription = ?
        """, 
        (
            shipment_data.get('tracking_number'),
            shipment_data.get('recipient_name'),
            shipment_data.get('recipient_address'),
            shipment_data.get('recipient_city'),
            shipment_data.get('recipient_state'),
            shipment_data.get('recipient_postal_code'),
            shipment_data.get('recipient_country', 'USA'),
            shipment_data.get('sender_name'),
            shipment_data.get('sender_address'),
            shipment_data.get('sender_city'),
            shipment_data.get('sender_state'),
            shipment_data.get('sender_postal_code'),
            shipment_data.get('sender_country', 'USA'),
            shipment_data.get('shipment_date'),
            shipment_data.get('estimated_delivery_date'),
            float(shipment_data.get('package_weight', 0)),
            float(shipment_data.get('package_length', 0)) if shipment_data.get('package_length') else None,
            float(shipment_data.get('package_width', 0)) if shipment_data.get('package_width') else None,
            float(shipment_data.get('package_height', 0)) if shipment_data.get('package_height') else None,
            shipment_data.get('shipping_method'),
            shipment_data.get('service_level'),
            float(shipment_data.get('shipping_cost', 0)),
            shipment_data.get('contents_description')
        ))
        
        
        conn.commit()
        
        return jsonify({
            "message": "Shipment created successfully",
        }), 201

    except Exception as e:
        if 'conn' in locals():
            conn.rollback()
        return jsonify({"error": "Server error", "details": str(e)}), 500
    finally:
        if 'conn' in locals():
            conn.close()

@app.route('/purge', methods=['GET'])
def purge_shipments():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("EXEC [dbo].[usp_PurgeShipments]")
        conn.commit()

        return jsonify({
            "message": "Purge successful",
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        if 'conn' in locals():
            conn.close()

###############################################################################
# 3.  MAIN                                                                     #
###############################################################################
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
