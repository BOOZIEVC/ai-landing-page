/**
 * Contact form for Dor Tzoobery's site.
 * Runs in Google Apps Script, in Dor's own Gmail account.
 *
 *   1. Every message from the site's form is emailed to Dor.
 *   2. The person who wrote gets a thank-you email from Dor's address,
 *      with his signature. Replies to it go straight to Dor.
 *
 * Setup (once): paste this file at script.google.com, then
 * Deploy -> New deployment -> Web app, Execute as: Me, Who has access: Anyone.
 * Send the Web app URL to be placed in the site.
 */

var CONFIG = {
  OWNER_EMAIL: 'Dortzoobery.ai@gmail.com',
  NAME_HE: 'דור צוברי',
  NAME_EN: 'Dor Tzoobery',
  ROLE_HE: 'יועץ ארגוני ומומחה בינה מלאכותית',
  ROLE_EN: 'Organizational consultant and AI specialist',
  COMPANY_HE: '',            // שם החברה, אם יש. ריק = לא מופיע בחתימה
  COMPANY_EN: '',
  PHONE: '052-541-5048',
  PHONE_INTL: '+972525415048',
  SITE: 'https://boozievc.github.io/ai-landing-page/',
  LINKEDIN: 'https://www.linkedin.com/in/dor-tzoobery-49842a254/',
  THANKS_PER_DAY: 60         // a cap, so the form can't be used to flood inboxes
};

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p._gotcha) return json({ ok: true });                    // spam bot
    var d = {
      name: clip(p.name, 120), role: clip(p.role, 120), hours: clip(p.hours, 6).replace(/\D/g, ''),
      project: clip(p.project, 4000), phone: clip(p.phone, 40), email: clip(p.email, 200).toLowerCase(),
      lang: p.lang === 'en' ? 'en' : 'he'
    };
    if (!d.name || !(d.phone || d.email)) return json({ ok: false, error: 'missing' });
    var validEmail = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(d.email);

    // same sender within 2 minutes: treat as a double click
    var cache = CacheService.getScriptCache(), key = 'f:' + (d.email || d.phone);
    if (cache.get(key)) return json({ ok: true });
    cache.put(key, '1', 120);

    // 1. to Dor
    MailApp.sendEmail({
      to: CONFIG.OWNER_EMAIL,
      subject: 'פנייה חדשה מהאתר · ' + d.name,
      replyTo: validEmail ? d.email : CONFIG.OWNER_EMAIL,
      name: 'האתר של ' + CONFIG.NAME_HE,
      htmlBody: ownerHtml(d),
      body: plain(d)
    });

    // 2. thank-you to the person, once a day per address, within the daily cap
    if (validEmail && !cache.get('t:' + d.email) && underCap()) {
      cache.put('t:' + d.email, '1', 21600);
      var he = d.lang === 'he';
      MailApp.sendEmail({
        to: d.email,
        subject: he ? 'תודה שפניתם אליי' : 'Thanks for getting in touch',
        replyTo: CONFIG.OWNER_EMAIL,
        name: he ? CONFIG.NAME_HE : CONFIG.NAME_EN,
        htmlBody: thanksHtml(d),
        body: he
          ? 'שלום ' + d.name + ',\n\nתודה רבה שפניתם אליי. קיבלתי את הפרטים ואחזור אליכם בהקדם.\n\n' + CONFIG.NAME_HE + '\n' + CONFIG.ROLE_HE + '\n' + CONFIG.PHONE + ' · ' + CONFIG.OWNER_EMAIL
          : 'Hi ' + d.name + ',\n\nThank you for reaching out. I got your details and will get back to you soon.\n\n' + CONFIG.NAME_EN + '\n' + CONFIG.ROLE_EN + '\n' + CONFIG.PHONE_INTL + ' · ' + CONFIG.OWNER_EMAIL
      });
    }
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'server' });
  }
}

function doGet() { return json({ ok: true, hint: 'contact form endpoint' }); }

/* ---------- helpers ---------- */
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clip(v, n) { return String(v || '').trim().slice(0, n); }
function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function underCap() {
  var props = PropertiesService.getScriptProperties();
  var today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd');
  var n = props.getProperty('day') === today ? Number(props.getProperty('n') || 0) : 0;
  if (n >= CONFIG.THANKS_PER_DAY) return false;
  props.setProperties({ day: today, n: String(n + 1) });
  return true;
}
function plain(d) {
  return ['שם: ' + d.name, 'תפקיד: ' + (d.role || '-'), 'מספר שעות: ' + (d.hours || '-'), 'על הפרויקט: ' + (d.project || '-'),
          'טלפון: ' + (d.phone || '-'), 'אימייל: ' + (d.email || '-'), 'שפת האתר: ' + d.lang].join('\n');
}
function ownerHtml(d) {
  var rows = [['שם', d.name], ['תפקיד', d.role], ['מספר שעות', d.hours], ['על הפרויקט', d.project], ['טלפון', d.phone], ['אימייל', d.email], ['שפת האתר', d.lang === 'en' ? 'אנגלית' : 'עברית']];
  var wa = d.phone ? 'https://wa.me/' + d.phone.replace(/\D/g, '').replace(/^0/, '972') : '';
  return '<div dir="rtl" style="font-family:Arial,sans-serif;font-size:15px;color:#071a2b;line-height:1.6">' +
    '<h2 style="margin:0 0 12px;font-size:20px">פנייה חדשה מהאתר</h2>' +
    '<table cellpadding="6" cellspacing="0" style="border-collapse:collapse">' +
    rows.map(function (r) { return '<tr><td style="color:#56687a;vertical-align:top;white-space:nowrap">' + r[0] + '</td><td style="white-space:pre-wrap">' + (esc(r[1]) || '-') + '</td></tr>'; }).join('') +
    '</table>' +
    (wa ? '<p style="margin-top:14px"><a href="' + wa + '" style="color:#00a3a3">לפתוח צ׳אט בוואטסאפ</a></p>' : '') +
    '<p style="color:#56687a;font-size:13px">אפשר ללחוץ "השב" כדי לענות ישירות לפונה.</p></div>';
}
function thanksHtml(d) {
  var he = d.lang === 'he';
  var hello = he ? 'שלום ' + esc(d.name) + ',' : 'Hi ' + esc(d.name) + ',';
  var text = he ? 'תודה רבה שפניתם אליי. קיבלתי את הפרטים ואחזור אליכם בהקדם.'
                : 'Thank you for reaching out. I got your details and will get back to you soon.';
  return '<div dir="' + (he ? 'rtl' : 'ltr') + '" style="font-family:Arial,sans-serif;font-size:15px;color:#071a2b;line-height:1.7">' +
    '<p style="margin:0 0 10px">' + hello + '</p><p style="margin:0 0 22px">' + text + '</p>' + signature(he) + '</div>';
}

/* the same signature as email/signature.html */
function signature(he) {
  var name = he ? CONFIG.NAME_HE : CONFIG.NAME_EN, role = he ? CONFIG.ROLE_HE : CONFIG.ROLE_EN, co = he ? CONFIG.COMPANY_HE : CONFIG.COMPANY_EN;
  var side = he ? 'right' : 'left';
  var a = 'color:#2f5bea;text-decoration:none';
  return '<table cellpadding="0" cellspacing="0" dir="' + (he ? 'rtl' : 'ltr') + '" style="font-family:Arial,sans-serif;color:#071a2b;border-collapse:collapse">' +
    '<tr><td style="border-' + side + ':3px solid #00a3a3;padding-' + side + ':14px">' +
    '<div style="font-size:17px;font-weight:bold;line-height:1.3">' + esc(name) + '</div>' +
    '<div style="font-size:13px;color:#2f5bea;font-weight:bold;line-height:1.5">' + esc(role) + '</div>' +
    (co ? '<div style="font-size:13px;color:#56687a;line-height:1.5">' + esc(co) + '</div>' : '') +
    '<div style="font-size:13px;line-height:1.7;margin-top:6px">' +
    '<a href="tel:' + CONFIG.PHONE_INTL + '" style="' + a + '" dir="ltr">' + (he ? CONFIG.PHONE : CONFIG.PHONE_INTL) + '</a>' +
    ' &nbsp;·&nbsp; <a href="mailto:' + CONFIG.OWNER_EMAIL + '" style="' + a + '">' + CONFIG.OWNER_EMAIL + '</a><br>' +
    '<a href="' + CONFIG.SITE + '" style="' + a + '">' + (he ? 'לאתר' : 'Website') + '</a>' +
    ' &nbsp;·&nbsp; <a href="' + CONFIG.LINKEDIN + '" style="' + a + '">LinkedIn</a>' +
    '</div></td></tr></table>';
}
