function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Admissions") || ss.getSheets()[0];

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date(),
      data.parentName || "",
      data.mobile || "",
      data.whatsapp || "",
      data.studentName || "",
      data.dob || "",
      data.gender || "",
      data.admissionClass || "",
      data.previousSchool || "",
      data.address || "",
      data.hearAbout || "",
      data.visitSchool || "",
      data.enquiryTakenBy || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
