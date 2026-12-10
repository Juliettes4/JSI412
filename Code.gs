const SPREADSHEET_ID = '1evVKP84mjfExwRjfBboz1qFK-tsPZTv5O2av_QBr4BE';
const SHEET_NAME = 'Kaartjes';

// Opent Index.html zodra iemand de web-app bezoekt
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Unfilterd - Doen, Durf of Waarheid')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// Haalt alle kaartjes op uit het tabblad 'Kaartjes'
function getKaartjes() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error("Tabblad '" + SHEET_NAME + "' niet gevonden.");
  }

  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return [];

  const rows = data.slice(1);
  return rows
    .filter(row => String(row[1] || '').trim() !== '' && String(row[2] || '').trim() !== '')
    .map(row => ({
      nummer: Number(row[0]) || 0,
      categorie: String(row[1]).trim().toLowerCase(),
      vraag: String(row[2]).trim()
    }));
}

// Voegt een nieuwe vraag toe aan het tabblad 'Kaartjes'
function addKaartje(categorie, vraag) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const cleanCat = String(categorie || '').trim().toLowerCase();
    const cleanVraag = String(vraag || '').trim();
    const toegestaneCategorieen = ['waarheid', 'doen', 'durf'];

    if (!toegestaneCategorieen.includes(cleanCat)) {
      throw new Error('Ongeldige categorie gekozen.');
    }
    if (!cleanVraag) {
      throw new Error('Vul eerst een vraag of opdracht in.');
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) {
      throw new Error("Tabblad '" + SHEET_NAME + "' niet gevonden.");
    }

    const data = sheet.getDataRange().getValues();
    const rows = data.length > 1 ? data.slice(1) : [];

    // Controleer of de vraag al bestaat in deze categorie
    const bestaatAl = rows.some(row =>
      String(row[1] || '').trim().toLowerCase() === cleanCat &&
      String(row[2] || '').trim().toLowerCase() === cleanVraag.toLowerCase()
    );

    if (bestaatAl) {
      return {
        success: false,
        duplicate: true,
        message: 'Deze opdracht staat al in de database!'
      };
    }

    // Bepaal het hoogste bestaande nummer en tel er 1 bij op
    let maxNummer = 0;
    rows.forEach(row => {
      const nr = Number(row[0]);
      if (!isNaN(nr) && nr > maxNummer) {
        maxNummer = nr;
      }
    });

    const nieuwNummer = maxNummer + 1;
    sheet.appendRow([nieuwNummer, cleanCat, cleanVraag]);

    return {
      success: true,
      kaartje: {
        nummer: nieuwNummer,
        categorie: cleanCat,
        vraag: cleanVraag
      }
    };
  } finally {
    lock.releaseLock();
  }
}
