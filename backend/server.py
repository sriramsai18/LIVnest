from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_cors import CORS
import gspread
from google.oauth2.service_account import Credentials
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from datetime import datetime
import os
import json
load_dotenv()

app = Flask(__name__)

CORS(app, origins=[
    "http://localhost:3000",
    "http://localhost:5173",
    "https://yourdomain.com",       
])

# ── CONFIG ─────────────────────────────────────────────────────────────────────
SPREADSHEET_NAME = os.getenv("SPREADSHEET_NAME", "Livnest_Interior_Bookings")
GMAIL_SENDER     = os.getenv("GMAIL_SENDER", "your_gmail@gmail.com")
GMAIL_PASSWORD   = os.getenv("GMAIL_PASSWORD", "your_app_password_here")
TEAM_EMAIL       = os.getenv("TEAM_EMAIL", "livnestinterior@gmail.com")
WHATSAPP_NUMBER  = os.getenv("WHATSAPP_NUMBER", "+91 9515165647")  
def get_sheet():
    scopes = [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/drive",
    ]

    creds_json = os.getenv("GOOGLE_CREDENTIALS_JSON")
    if creds_json:
        # Running on Render — load from env variable
        creds_dict = json.loads(creds_json)
        creds = Credentials.from_service_account_info(creds_dict, scopes=scopes)
    else:
        # Running locally — load from file
        creds_file = os.getenv("GOOGLE_CREDENTIALS_FILE", "credentials.json")
        creds = Credentials.from_service_account_file(creds_file, scopes=scopes)

    client = gspread.authorize(creds)
    sheet  = client.open(SPREADSHEET_NAME).sheet1
    return sheet


def save_to_sheets(data: dict):
    sheet = get_sheet()
    if sheet.row_count == 0 or not sheet.row_values(1):
        sheet.append_row([
            "Timestamp", "Name", "Email", "Phone",
            "Service", "Property Type", "Message"
        ], value_input_option="USER_ENTERED")

    sheet.append_row([
        datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        data.get("name", ""),
        data.get("email", ""),
        data.get("phone", ""),
        data.get("service", ""),
        data.get("property", ""),
        data.get("message", ""),
    ], value_input_option="USER_ENTERED")


# ── EMAIL HELPERS ──────────────────────────────────────────────────────────────

def send_email(to: str, subject: str, html: str):
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"]    = f"Livnest Interior <{GMAIL_SENDER}>"
    msg["To"]      = to
    msg.attach(MIMEText(html, "html"))
    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(GMAIL_SENDER, GMAIL_PASSWORD)
        server.sendmail(GMAIL_SENDER, to, msg.as_string())


def team_email_html(data: dict) -> str:
    ts = datetime.now().strftime("%d %b %Y, %I:%M %p")
    return f"""
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{ font-family: 'Georgia', serif; background: #f5f0eb; margin: 0; padding: 0; }}
    .wrap {{ max-width: 600px; margin: 40px auto; background: #fff; border: 1px solid #e0d8cc; }}
    .header {{ background: #0a0a0a; padding: 32px 40px; }}
    .header h1 {{ color: #c9a96e; font-size: 22px; font-weight: 400; letter-spacing: 4px; text-transform: uppercase; margin: 0; }}
    .header p {{ color: #6b6560; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; margin: 6px 0 0; }}
    .body {{ padding: 36px 40px; }}
    .badge {{ display: inline-block; background: #c9a96e; color: #0a0a0a; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; padding: 4px 12px; margin-bottom: 24px; }}
    .row {{ border-bottom: 1px solid #f0ebe4; padding: 12px 0; display: flex; }}
    .row:last-child {{ border-bottom: none; }}
    .label {{ font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #9a958e; width: 140px; flex-shrink: 0; padding-top: 2px; }}
    .value {{ font-size: 14px; color: #1a1a1a; line-height: 1.6; }}
    .msg-box {{ background: #f9f6f2; border-left: 3px solid #c9a96e; padding: 16px 20px; margin-top: 8px; font-size: 14px; color: #3a3a3a; line-height: 1.7; }}
    .footer {{ background: #0a0a0a; padding: 20px 40px; text-align: center; }}
    .footer p {{ color: #5a5550; font-size: 11px; letter-spacing: 1px; margin: 0; }}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <h1>Livnest Interior</h1>
      <p>New Consultation Request</p>
    </div>
    <div class="body">
      <span class="badge">New Booking — {ts}</span>
      <div class="row"><span class="label">Name</span><span class="value">{data.get('name','—')}</span></div>
      <div class="row"><span class="label">Email</span><span class="value">{data.get('email','—')}</span></div>
      <div class="row"><span class="label">Phone</span><span class="value">{data.get('phone','—')}</span></div>
      <div class="row"><span class="label">Service</span><span class="value">{data.get('service','—')}</span></div>
      <div class="row"><span class="label">Property</span><span class="value">{data.get('property','—')}</span></div>
      <div class="row">
        <span class="label">Message</span>
        <span class="value"><div class="msg-box">{data.get('message','No message provided.')}</div></span>
      </div>
    </div>
    <div class="footer"><p>Livnest Interior · Hyderabad, India</p></div>
  </div>
</body>
</html>
"""


def client_email_html(data: dict) -> str:
    first_name = data.get("name", "").split()[0]
    return f"""
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {{ font-family: 'Georgia', serif; background: #f5f0eb; margin: 0; padding: 0; }}
    .wrap {{ max-width: 600px; margin: 40px auto; background: #fff; border: 1px solid #e0d8cc; }}
    .header {{ background: #0a0a0a; padding: 40px; text-align: center; }}
    .header .logo {{ color: #c9a96e; font-size: 24px; font-weight: 400; letter-spacing: 6px; text-transform: uppercase; }}
    .header .tagline {{ color: #5a5550; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; margin-top: 6px; }}
    .hero {{ background: #0f0c08; padding: 40px; text-align: center; border-bottom: 1px solid #1a1510; }}
    .hero .icon {{ font-size: 32px; color: #c9a96e; margin-bottom: 16px; }}
    .hero h2 {{ color: #f0ebe4; font-size: 26px; font-weight: 400; margin: 0 0 8px; }}
    .hero h2 em {{ color: #c9a96e; font-style: italic; }}
    .hero p {{ color: #6b6560; font-size: 12px; letter-spacing: 1px; margin: 0; }}
    .body {{ padding: 40px; }}
    .body p {{ font-size: 15px; color: #3a3a3a; line-height: 1.85; margin: 0 0 16px; }}
    .summary {{ background: #f9f6f2; border: 1px solid #e8e0d4; padding: 24px 28px; margin: 28px 0; }}
    .summary-title {{ font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #c9a96e; margin-bottom: 16px; }}
    .s-row {{ display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #ede8e0; font-size: 13px; }}
    .s-row:last-child {{ border-bottom: none; }}
    .s-label {{ color: #9a958e; }}
    .s-val {{ color: #1a1a1a; }}
    .contact-box {{ background: #0a0a0a; padding: 24px 28px; margin-top: 8px; }}
    .contact-box p {{ color: #6b6560; font-size: 12px; letter-spacing: 1px; margin: 0 0 10px; text-transform: uppercase; }}
    .contact-box a {{ color: #c9a96e; text-decoration: none; font-size: 13px; display: block; margin: 4px 0; }}
    .footer {{ padding: 24px 40px; text-align: center; border-top: 1px solid #ede8e0; }}
    .footer p {{ color: #b0a898; font-size: 11px; letter-spacing: 1px; margin: 4px 0; }}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <div class="logo">Livnest</div>
      <div class="tagline">Interior Design Studio</div>
    </div>
    <div class="hero">
      <div class="icon">✦</div>
      <h2>Thank you, <em>{first_name}</em></h2>
      <p>Your consultation request has been received</p>
    </div>
    <div class="body">
      <p>We're delighted to hear from you. Our design team has received your request and will personally reach out within <strong>24 hours</strong> to schedule your consultation.</p>
      <p>During the consultation, we'll walk you through our process, discuss your vision in detail, and talk through budgeting and timelines — completely tailored to your space.</p>
      <div class="summary">
        <div class="summary-title">Your Request Summary</div>
        <div class="s-row"><span class="s-label">Name</span><span class="s-val">{data.get('name','—')}</span></div>
        <div class="s-row"><span class="s-label">Service</span><span class="s-val">{data.get('service','—')}</span></div>
        <div class="s-row"><span class="s-label">Property</span><span class="s-val">{data.get('property') or 'Not specified'}</span></div>
      </div>
      <p>In the meantime, feel free to explore our portfolio or reach out directly if you have any questions.</p>
      <div class="contact-box">
        <p>Contact us directly</p>
        <a href="mailto:hello@livnest.in">livnestinterior@gmail.com</a>
        <a href="tel:+9195151 65647">+91 95151 65647</a>
      </div>
    </div>
    <div class="footer">
      <p>Livnest Interior · Hyderabad, India</p>
      <p>© 2025 Livnest Interior. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
"""


# ── ROUTES ─────────────────────────────────────────────────────────────────────

@app.route("/api/booking", methods=["POST"])
def booking():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "No data received"}), 400

        required = ["name", "email", "phone", "service"]
        for field in required:
            if not data.get(field, "").strip():
                return jsonify({"success": False, "error": f"'{field}' is required"}), 400

        save_to_sheets(data)
        send_email(
            to      = TEAM_EMAIL,
            subject = f"New Booking — {data['name']} ({data['service']})",
            html    = team_email_html(data),
        )
        send_email(
            to      = data["email"],
            subject = "Your Livnest Consultation Request is Confirmed ✦",
            html    = client_email_html(data),
        )

        return jsonify({"success": True, "message": "Booking saved and emails sent."})

    except gspread.exceptions.SpreadsheetNotFound:
        return jsonify({"success": False, "error": "Google Sheet not found. Check SPREADSHEET_NAME."}), 500
    except smtplib.SMTPAuthenticationError:
        return jsonify({"success": False, "error": "Gmail authentication failed. Check GMAIL_PASSWORD."}), 500
    except Exception as e:
        print(f"[ERROR] {e}")
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "Livnest Booking API"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)