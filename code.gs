function myFunction() {
  
  var ss = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  ss.getRange("D2").setFormula("=sum((A2+B2))*C2");

  var lr = ss.getLastRow();

  var filldownRange = ss.getRange(2, 4, lr-1);
  ss.getRange("D2").copyTo(filldownRange);

}
