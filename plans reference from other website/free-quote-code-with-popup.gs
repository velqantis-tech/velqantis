/**************************************************************
 * Wasleen Free Quote — Google Apps Script Backend (Web App)
 * Deploy as Web App: Execute as Me, Who has access: Anyone.
 * Frontend posts JSON to the /exec URL (Content-Type: text/plain).
 *
 * v2 — Popup support added:
 *   - doPost now branches on data.source === "popup".
 *   - The free-quote wizard path is 100% unchanged.
 **************************************************************/

var CONFIG = {
  // ---- FILL THESE AFTER SETUP (see section 6 of the plan) ----
  SPREADSHEET_ID: "1zPc34eoL-NSdu7vcZwyTBo8AzSI0mueRGUi32kFrQxk",   // Google Sheet that stores leads
  SHEET_NAME: "Leads",                     // tab name inside that Sheet
  TEAM_EMAIL: "wasleenliminalapprovals@gmail.com",
  FROM_EMAIL: "approvals@wasleen.com",     // verified Gmail alias
  FROM_NAME: "Wasleen Approvals",
  PHONE: "+971567648220",
  WHATSAPP_NUMBER: "971567648220",
  WEBSITE: "https://www.dubaiapprovalconsultants.com",
  LICENSE: "DET License No. 1188577",
  TOKEN: "wasleen-quote-2026",             // simple body check (not real security)
  // Drive File IDs (upload the images to Google Drive and copy their IDs)
  LOGO_IMAGE_ID: "1bt-TSnTETqZq2hTtYNWXSbMY60Mxfu7T",  // public/logos/og.jpg
  AUTHORITY_LOGOS: [
    { key: "dm",   label: "Dubai Municipality", fileId: "1eYo_zd4KGw5qUKYepRdv3kvq0Xk9bUKd" },
    { key: "dcd",  label: "Dubai Civil Defense", fileId: "1u2MOpe85JYHDd5uPWRR1wPrhTSXS7E0A" },
    { key: "dewa", label: "DEWA", fileId: "1YRRYmktm4XmrI_phqfr74Y-bKLd_630y" },
    { key: "dda",  label: "DDA", fileId: "1x28oLDKK-RCwcU6T4kMSSz5-HIzipYwF" }
  ]
};

/**************************************************************
 * Entry points
 **************************************************************/

function doGet() {
  return ContentService.createTextOutput(
    "Wasleen Free Quote webhook is live. Send a POST with a JSON body."
  );
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return respond(false, "No payload received.");
    }
    var data = JSON.parse(e.postData.contents);
    if (CONFIG.TOKEN && data.token !== CONFIG.TOKEN) {
      return respond(false, "Invalid token.");
    }

    var isPopup = data.source === "popup";

    if (isPopup) {
      // POPUP lead — only name + phone are sent. There is NO `service` field
      // and email is empty, so derive a service label + page context.
      if (!data.name || !data.phone) {
        return respond(false, "Missing required fields: name, phone.");
      }
      data.service = data.serviceInterest || "Approval enquiry";
      data.email = "";
      data.location = (data.pageType ? data.pageType.charAt(0).toUpperCase() + data.pageType.slice(1) : "Website") +
        (data.pageSlug ? " — " + data.pageSlug : "");
      data.timeline = "";
      data.details = data.pageUrl || "";
    } else {
      // ORIGINAL QUOTE-WIZARD validation — UNCHANGED. Do not touch.
      if (!data.service || !data.name || !data.phone || !data.email) {
        return respond(false, "Missing required fields: service, name, phone, email.");
      }
    }

    appendLead(data);
    if (!isPopup) sendCustomerEmail(data); // popup has no customer email address
    sendTeamEmail(data);                   // team always notified

    return respond(true, isPopup
      ? "Thank you! Your request was received. We will contact you within 24 hours."
      : "Quote request received. We will contact you within 24 hours.");
  } catch (err) {
    return respond(false, "Server error: " + err.message);
  }
}

function respond(success, message) {
  return ContentService.createTextOutput(
    JSON.stringify({ success: success, message: message })
  ).setMimeType(ContentService.MimeType.JSON);
}

/**************************************************************
 * 1) Append lead to Google Sheet
 **************************************************************/

function appendLead(data) {
  var sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
    .getSheetByName(CONFIG.SHEET_NAME);
  var timestamp = Utilities.formatDate(new Date(), "Asia/Dubai", "yyyy-MM-dd HH:mm:ss");

  // Ensure a header row exists on first use
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp", "Service", "Location", "Timeline", "Project Details",
      "Full Name", "Phone", "Email", "Locale"
    ]);
  }

  sheet.appendRow([
    timestamp, data.service, data.location, data.timeline, data.details || "",
    data.name, data.phone, data.email || "", data.locale || "en"
  ]);
}

/**************************************************************
 * 2) Customer email — highly-styled HTML, inline CSS only,
 *    inline images via cid, sent from approvals@wasleen.com
 **************************************************************/

function sendCustomerEmail(data) {
  var inlineImages = buildInlineImages();
  var waText = "Hi Wasleen Approvals, I just requested a free quote for " + data.service + ".";
  var waLink = "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(waText);

  var authorityImgs = "";
  CONFIG.AUTHORITY_LOGOS.forEach(function (logo) {
    authorityImgs += '<img src="cid:' + logo.key + '" alt="' + logo.label +
      '" style="display:inline-block;height:32px;width:auto;margin:0 10px 10px 0;vertical-align:middle;"/>';
  });

  var html =
    '<div style="background:#f4f7fb;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#1A2233;">' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #D6E4F0;">' +
        '<tr><td style="background:#004080;padding:24px;text-align:center;">' +
          '<img src="cid:logo" alt="Wasleen Approvals" style="max-height:64px;width:auto;"/>' +
        '</td></tr>' +
        '<tr><td style="padding:32px 28px;">' +
          '<h1 style="margin:0 0 12px;font-size:22px;color:#004080;line-height:1.3;">Thank you, ' + escapeHtml(data.name) + '!</h1>' +
          '<p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#1A2233;">' +
            'We have received your free quote request for <strong>' + escapeHtml(data.service) +
            '</strong>. A Wasleen consultant will review your requirements and reply within ' +
            '<strong>24 hours</strong> — usually much faster.' +
          '</p>' +
          summaryTable(data) +
          whatHappensNext() +
          whatsappButton(waLink) +
          authorityRow(authorityImgs) +
          emailFooter() +
        '</td></tr>' +
      '</table>' +
    '</div>';

  GmailApp.sendEmail(data.email, "Your Free Quote Request — " + data.service, stripTags(html), {
    htmlBody: html,
    from: CONFIG.FROM_EMAIL,
    name: CONFIG.FROM_NAME,
    inlineImages: inlineImages
  });
}

function summaryTable(data) {
  var rows = [
    ["Approval / Service", data.service],
    ["Location", data.location],
    ["Timeline", data.timeline]
  ];
  if (data.details) rows.push(["Project Details", data.details]);
  if (data.phone) rows.push(["Your Phone / WhatsApp", data.phone]);
  if (data.email) rows.push(["Your Email", data.email]);

  var trs = "";
  rows.forEach(function (r) {
    trs +=
      '<tr>' +
        '<td style="padding:10px 14px;border:1px solid #D6E4F0;background:#EAF1FB;font-size:13px;color:#004080;font-weight:bold;width:40%;">' + escapeHtml(r[0]) + '</td>' +
        '<td style="padding:10px 14px;border:1px solid #D6E4F0;font-size:14px;color:#1A2233;">' + escapeHtml(r[1]) + '</td>' +
      '</tr>';
  });

  return '<h2 style="margin:24px 0 10px;font-size:16px;color:#004080;">Your Quote Request Summary</h2>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">' + trs + '</table>';
}

function whatHappensNext() {
  return '<h2 style="margin:28px 0 10px;font-size:16px;color:#004080;">What happens next?</h2>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' +
      '<tr>' +
        '<td style="width:33%;padding:12px;text-align:center;background:#f8fafc;border:1px solid #D6E4F0;font-size:12px;color:#1A2233;line-height:1.4;"><div style="font-size:22px;">1️⃣</div>We review your request</td>' +
        '<td style="width:33%;padding:12px;text-align:center;background:#f8fafc;border:1px solid #D6E4F0;font-size:12px;color:#1A2233;line-height:1.4;"><div style="font-size:22px;">2️⃣</div>We prepare your estimate</td>' +
        '<td style="width:34%;padding:12px;text-align:center;background:#f8fafc;border:1px solid #D6E4F0;font-size:12px;color:#1A2233;line-height:1.4;"><div style="font-size:22px;">3️⃣</div>We share it with you</td>' +
      '</tr>' +
    '</table>';
}

function whatsappButton(waLink) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0 8px;">' +
    '<tr><td align="center">' +
      '<a href="' + waLink + '" style="display:inline-block;background:#25D366;color:#ffffff;font-size:15px;font-weight:bold;text-decoration:none;padding:14px 32px;border-radius:8px;">' +
        '💬 Chat with us on WhatsApp' +
      '</a>' +
    '</td></tr>' +
  '</table>';
}

function authorityRow(authorityImgs) {
  return '<p style="margin:24px 0 6px;font-size:12px;color:#7a8699;text-transform:uppercase;letter-spacing:1px;">Approvals we handle</p>' +
    '<div style="line-height:1;">' + authorityImgs + '</div>';
}

function emailFooter() {
  return '<div style="margin-top:28px;padding-top:20px;border-top:1px solid #D6E4F0;text-align:center;">' +
    '<p style="margin:0 0 4px;font-size:13px;color:#004080;font-weight:bold;">Wasleen Liminal Approval Consultants</p>' +
    '<p style="margin:0 0 4px;font-size:12px;color:#7a8699;">' + CONFIG.LICENSE + ' · Dubai, United Arab Emirates</p>' +
    '<p style="margin:0 0 4px;font-size:12px;color:#7a8699;">📞 <a href="tel:' + CONFIG.PHONE + '" style="color:#0466C8;text-decoration:none;">' + CONFIG.PHONE + '</a> · ✉️ <a href="mailto:' + CONFIG.FROM_EMAIL + '" style="color:#0466C8;text-decoration:none;">' + CONFIG.FROM_EMAIL + '</a></p>' +
    '<p style="margin:0;font-size:11px;color:#aab4c2;">This email was sent in response to your free quote request at ' + CONFIG.WEBSITE + '.</p>' +
  '</div>';
}

/**************************************************************
 * 3) Team notification email — simple HTML
 **************************************************************/

function sendTeamEmail(data) {
  var html =
    '<h2 style="color:#004080;">🔔 New Quote Request</h2>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">' +
      row("Service", data.service) + row("Location", data.location) +
      row("Timeline", data.timeline) + row("Project Details", data.details || "-") +
      row("Full Name", data.name) + row("Phone", data.phone) +
      row("Email", data.email || "-") + row("Locale", data.locale || "en") +
    '</table>' +
    '<p style="color:#1A2233;font-size:13px;">Reply or call the lead within 24 hours.</p>';

  var subject = data.source === "popup" ? "New Popup Lead — " + data.service : "New Quote Request — " + data.service;
  GmailApp.sendEmail(CONFIG.TEAM_EMAIL, subject, stripTags(html), {
    htmlBody: html,
    from: CONFIG.FROM_EMAIL,
    name: CONFIG.FROM_NAME
  });
}

function row(label, value) {
  return '<tr>' +
    '<td style="padding:8px 12px;border:1px solid #D6E4F0;background:#EAF1FB;font-size:12px;color:#004080;font-weight:bold;width:30%;">' + label + '</td>' +
    '<td style="padding:8px 12px;border:1px solid #D6E4F0;font-size:13px;color:#1A2233;">' + escapeHtml(value) + '</td>' +
  '</tr>';
}

/**************************************************************
 * Helpers
 **************************************************************/

function buildInlineImages() {
  var images = {};
  images.logo = DriveApp.getFileById(CONFIG.LOGO_IMAGE_ID).getBlob();
  CONFIG.AUTHORITY_LOGOS.forEach(function (logo) {
    images[logo.key] = DriveApp.getFileById(logo.fileId).getBlob();
  });
  return images;
}

function escapeHtml(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&" + "amp;")
    .replace(/</g, "&" + "lt;")
    .replace(/>/g, "&" + "gt;")
    .replace(/"/g, "&" + "quot;")
    .replace(/'/g, "&" + "#39;");
}


function stripTags(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s{2,}/g, " ").trim();
}

/**************************************************************
 * Test helper — run from the editor to verify everything
 **************************************************************/

function testLead() {
  var sample = {
    service: "DM Approval",
    location: "Dubai Mainland",
    timeline: "Urgent — as soon as possible",
    details: "Restaurant fit-out, Business Bay",
    name: "Test User",
    phone: "+971500000000",
    email: "test@example.com",
    locale: "en",
    token: CONFIG.TOKEN
  };
  appendLead(sample);
  sendCustomerEmail(sample);
  sendTeamEmail(sample);
  Logger.log("Test lead processed. Check the Sheet and both inboxes.");
}
