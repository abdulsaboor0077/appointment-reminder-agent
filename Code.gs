/**
 * DEMO — Appointment & Reminder Agent (Google Apps Script)
 * Sample data only. Runs in the client's own Google account; no server cost.
 * Sheet "Appointments" columns:
 * Timestamp | Name | Phone | Email | Service | Appointment At | Status | Reminder Sent At
 */
const CONFIG = {
  businessName: 'Sample Clinic (DEMO)',
  ownerEmail: 'owner@example.com',
  reminderHoursBefore: 24,
  sheetName: 'Appointments'
};

function setupTriggers() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sendDueReminders').timeBased().everyHours(1).create();
}

function onFormSubmit(e) {
  const v = e.namedValues || {};
  const get = k => (v[k] && v[k][0]) || '';
  const row = [new Date(), get('Your name'), get('Phone number'), get('Email address'),
    get('Which service do you need?'), get('Preferred date and time'), 'Booked', ''];
  sheet_().appendRow(row);
  if (row[3]) {
    MailApp.sendEmail(row[3], 'Appointment received — ' + CONFIG.businessName,
      'Assalam-o-Alaikum ' + row[1] + ',\n\nYour appointment request for ' + row[4] +
      ' (' + row[5] + ') has been received. We will confirm shortly.\n\n— ' + CONFIG.businessName);
  }
  MailApp.sendEmail(CONFIG.ownerEmail, 'New appointment: ' + row[1],
    [row[1], row[2], row[4], row[5]].join('\n'));
}

function sendDueReminders() {
  const sh = sheet_();
  const data = sh.getDataRange().getValues();
  const now = new Date();
  for (let i = 1; i < data.length; i++) {
    const r = data[i];
    const when = new Date(r[5]);
    const hoursUntil = (when - now) / 36e5;
    if (r[6] === 'Booked' && !r[7] && hoursUntil > 0 && hoursUntil <= CONFIG.reminderHoursBefore && r[3]) {
      MailApp.sendEmail(r[3], 'Reminder: your appointment tomorrow — ' + CONFIG.businessName,
        'Assalam-o-Alaikum ' + r[1] + ',\n\nReminder: ' + r[4] + ' at ' + when + '.\nReply to reschedule.\n\n— ' + CONFIG.businessName);
      sh.getRange(i + 1, 8).setValue(now);
    }
  }
}

function addSampleData() {
  const sh = sheet_();
  const tomorrow = new Date(Date.now() + 20 * 36e5);
  sh.appendRow([new Date(), 'Ayesha Khan (sample)', '+92-300-0000001', 'ayesha@example.com',
    'Teeth Cleaning', tomorrow, 'Booked', '']);
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(CONFIG.sheetName) || ss.insertSheet(CONFIG.sheetName);
}
