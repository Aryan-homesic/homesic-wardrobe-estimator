const SHEET_NAME = 'Leads';
const SECRET = 'replace-with-a-long-random-string';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.token !== SECRET) return json({ ok: false, error: 'unauthorized' });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    sheet.appendRow([
      new Date(), data.quote_id, data.name, data.phone, data.email || '', data.city,
      data.length, data.height, data.board, data.finish, data.handles,
      data.hinge_function, data.lighting, data.chitkini || 0, data.door_lock || 0,
      data.hanger_rods || 0, data.total, data.breakdown, data.line_items,
      data.plan_name || '', data.reactions || '', data.budget || '',
      data.budget_touched || '', data.delivery_mode || '', data.feedback_at || ''
    ]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
