export const PROBLEMS = [
  {
    id: 'no_water',
    labelEn: 'No water',
    labelUr: 'پانی نہیں',
  },
  {
    id: 'low_pressure',
    labelEn: 'Low pressure',
    labelUr: 'کم پریشر',
  },
  {
    id: 'leakage',
    labelEn: 'Leakage',
    labelUr: 'لیکیج / رساؤ',
  },
  {
    id: 'dirty_water',
    labelEn: 'Dirty water',
    labelUr: 'گندا پانی',
  },
  {
    id: 'standing_water',
    labelEn: 'Standing water',
    labelUr: 'کھڑا پانی',
  },
];

export const STRINGS = {
  en: {
    appName: 'Paani Alert',
    langToggle: 'اردو',
    langToggleAria: 'Switch to Urdu',
    listen: 'Listen',
    stopListening: 'Stop',
    speechUnsupported: 'Audio playback is not available on this device.',
    footerText: 'CodeStorm Karachi 2026',
    adminLogin: 'Admin login',

    homeTitle: 'Karachi Water Help',
    homeSubtitle: 'Tap a big button below to start.',
    reportBtn: 'Report a problem',
    checkBtn: 'Check my complaint',

    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    submitting: 'Sending...',
    edit: 'Edit',
    home: 'Home',
    reportAnother: 'Report another problem',
    stepOf: (step, total) => `Step ${step} of ${total}`,

    step1Title: 'Choose your language',
    step1Hint: 'Tap Urdu or English.',
    englishLabel: 'English',
    urduLabel: 'اردو',

    step2Title: 'What is the problem?',
    step2Hint: 'Tap one picture below.',
    problemRequired: 'Please tap a water problem to continue.',

    step3Title: 'Your address',
    step3Hint: 'Pick your street and type your gali and house number.',
    areaLabel: 'Area',
    streetLabel: 'Street number',
    galiLabel: 'Gali number',
    galiPlaceholder: 'Example: 4',
    houseLabel: 'House number',
    housePlaceholder: 'Example: B-12',
    loadingAreas: 'Loading areas...',
    areaLoadError: 'Could not load areas. Please check the server and retry.',
    retry: 'Try again',
    addressRequired: 'Please choose a street and enter gali and house numbers.',

    step4Title: 'More details (Optional)',
    step4Hint: 'You can skip this and tap Next.',
    detailsPlaceholder: 'Write anything helpful (optional)...',
    skipNote: 'Optional — leave empty if you prefer.',
    charsLeft: (n) => `${n} left`,

    step5Title: 'Check your report',
    step5Hint: 'Tap Edit to change anything, or Submit.',
    summaryProblem: 'Problem',
    summaryAddress: 'Address',
    summaryDetails: 'Details',
    noDetails: 'None added',
    streetShort: (n) => `Street ${n}`,
    galiShort: (n) => `Gali ${n}`,
    houseShort: (n) => `House ${n}`,

    duplicateTitle: 'Already reported',
    duplicateBody: (code) =>
      code
        ? `An open complaint for this house and problem already exists. Complaint number: ${code}.`
        : 'An open complaint for this house and problem already exists.',
    submitError: 'Could not send your report. Please try again.',

    step6Title: 'Report sent!',
    step6CodeLabel: 'Your complaint number',
    statusPending: 'Pending',
    step6Hint: 'Save this 4-digit number to check your complaint.',
    listenCodeHint: 'Tap Listen to hear your number.',

    checkPlaceholderTitle: 'Check my complaint',
    checkPlaceholderBody:
      'Complaint status tracking will be added in the next step.',
    adminPlaceholderTitle: 'Admin login',
    adminPlaceholderBody:
      'The admin dashboard will be added in a later step.',

    speech: {
      home: 'Welcome to Paani Alert. Tap Report a problem to file a water complaint, or tap Check my complaint.',
      language: 'Step 1. Choose your language. Tap English or Urdu.',
      problem:
        'Step 2. What is the problem? Choose: No water, Low pressure, Leakage, Dirty water, or Standing water.',
      address:
        'Step 3. Your address. Choose your street number, then enter your gali number and house number.',
      details:
        'Step 4. Optional details. You can write extra notes, or leave this blank and tap Next.',
      confirm: (problemLabel, areaName, street, gali, house) =>
        `Step 5. Check your report. Problem: ${problemLabel}. Address: ${areaName}, Street ${street}, Gali ${gali}, House ${house}. Tap Edit to change, or tap Submit report.`,
      success: (code) =>
        `Your report is sent. Status is Pending. Your 4-digit complaint number is ${code
          .split('')
          .join(' ')}.`,
      check: 'Check my complaint will be added in the next step.',
      admin: 'Admin login will be added in a later step.',
    },
  },
  ur: {
    appName: 'پانی الرٹ',
    langToggle: 'English',
    langToggleAria: 'Switch to English',
    listen: 'سنیں',
    stopListening: 'روکیں',
    speechUnsupported: 'اس آلے پر آواز دستیاب نہیں ہے۔',
    footerText: 'CodeStorm Karachi 2026',
    adminLogin: 'ایڈمن لاگ ان',

    homeTitle: 'کراچی پانی مدد',
    homeSubtitle: 'شروع کرنے کے لیے نیچے بڑے بٹن کو دبائیں۔',
    reportBtn: 'شکایت درج کریں',
    checkBtn: 'میری شکایت دیکھیں',

    back: 'پیچھے',
    next: 'آگے',
    submit: 'شکایت بھیجیں',
    submitting: 'بھیج رہے ہیں...',
    edit: 'تبدیل کریں',
    home: 'ہوم',
    reportAnother: 'ایک اور شکایت کریں',
    stepOf: (step, total) => `مرحلہ ${step} از ${total}`,

    step1Title: 'اپنی زبان منتخب کریں',
    step1Hint: 'اردو یا انگلش پر ٹیپ کریں۔',
    englishLabel: 'English',
    urduLabel: 'اردو',

    step2Title: 'پانی کا کیا مسئلہ ہے؟',
    step2Hint: 'نیچے ایک تصویر منتخب کریں۔',
    problemRequired: 'آگے بڑھنے کے لیے کوئی ایک مسئلہ منتخب کریں۔',

    step3Title: 'آپ کا پتہ',
    step3Hint: 'اسٹریٹ منتخب کریں اور گلی اور مکان نمبر لکھیں۔',
    areaLabel: 'علاقہ',
    streetLabel: 'اسٹریٹ نمبر',
    galiLabel: 'گلی نمبر',
    galiPlaceholder: 'مثال: 4',
    houseLabel: 'مکان نمبر',
    housePlaceholder: 'مثال: B-12',
    loadingAreas: 'علاقے لوڈ ہو رہے ہیں...',
    areaLoadError: 'علاقے لوڈ نہیں ہو سکے۔ سرور چیک کریں اور دوبارہ کوشش کریں۔',
    retry: 'دوبارہ کوشش کریں',
    addressRequired: 'برائے مہربانی اسٹریٹ منتخب کریں اور گلی اور مکان نمبر لکھیں۔',

    step4Title: 'مزید تفصیل (اختیاری)',
    step4Hint: 'آپ اسے خالی چھوڑ کر آگے جا سکتے ہیں۔',
    detailsPlaceholder: 'کوئی اضافی بات لکھیں (اختیاری)...',
    skipNote: 'اختیاری — چاہیں تو خالی چھوڑ دیں۔',
    charsLeft: (n) => `${n} باقی`,

    step5Title: 'اپنی شکایت چیک کریں',
    step5Hint: 'تبدیلی کے لیے تبدیل کریں یا شکایت بھیجیں دبائیں۔',
    summaryProblem: 'مسئلہ',
    summaryAddress: 'پتہ',
    summaryDetails: 'تفصیل',
    noDetails: 'کچھ نہیں لکھا',
    streetShort: (n) => `اسٹریٹ ${n}`,
    galiShort: (n) => `گلی ${n}`,
    houseShort: (n) => `مکان ${n}`,

    duplicateTitle: 'شکایت پہلے سے درج ہے',
    duplicateBody: (code) =>
      code
        ? `اس مکان اور مسئلے کے لیے ایک شکایت پہلے سے زیر التواء ہے۔ شکایت نمبر: ${code}۔`
        : 'اس مکان اور مسئلے کے لیے ایک شکایت پہلے سے زیر التواء ہے۔',
    submitError: 'شکایت بھیجی نہیں جا سکی۔ دوبارہ کوشش کریں۔',

    step6Title: 'شکایت درج ہو گئی!',
    step6CodeLabel: 'آپ کا شکایت نمبر',
    statusPending: 'زیر التواء',
    step6Hint: 'اپنی شکایت چیک کرنے کے لیے یہ 4 ہندسوں کا نمبر محفوظ رکھیں۔',
    listenCodeHint: 'نمبر سننے کے لیے سنیں دبائیں۔',

    checkPlaceholderTitle: 'میری شکایت دیکھیں',
    checkPlaceholderBody: 'شکایت کی حیثیت چیک کرنے کی سہولت اگلے مرحلے میں آئے گی۔',
    adminPlaceholderTitle: 'ایڈمن لاگ ان',
    adminPlaceholderBody: 'ایڈمن ڈیش بورڈ اگلے مرحلے میں شامل کیا جائے گا۔',

    speech: {
      home: 'پانی الرٹ میں خوش آمدید۔ نئی شکایت درج کرنے کے لیے شکایت درج کریں دبائیں۔',
      language: 'مرحلہ ایک۔ اپنی زبان منتخب کریں۔ اردو یا انگلش۔',
      problem:
        'مرحلہ دو۔ پانی کا کیا مسئلہ ہے؟ پانی نہیں، کم پریشر، لیکیج، گندا پانی، یا کھڑا پانی۔',
      address:
        'مرحلہ تین۔ اپنا پتہ۔ اسٹریٹ نمبر منتخب کریں، پھر گلی نمبر اور مکان نمبر لکھیں۔',
      details:
        'مرحلہ چار۔ مزید تفصیل۔ یہ اختیاری ہے، آپ آگے کا بٹن دبا سکتے ہیں۔',
      confirm: (problemLabel, areaName, street, gali, house) =>
        `مرحلہ پانچ۔ اپنی شکایت چیک کریں۔ مسئلہ: ${problemLabel}۔ پتہ: ${areaName}، اسٹریٹ ${street}، گلی ${gali}، مکان ${house}۔ بھیجنے کے لیے شکایت بھیجیں دبائیں۔`,
      success: (code) =>
        `آپ کی شکایت درج ہو گئی ہے۔ آپ کا چار ہندسوں کا شکایت نمبر ہے ${code
          .split('')
          .join(' ')}۔`,
      check: 'شکایت کی حیثیت اگلے مرحلے میں شامل ہوگی۔',
      admin: 'ایڈمن لاگ ان اگلے مرحلے میں شامل ہوگا۔',
    },
  },
};

export function getProblemLabel(problemId, lang) {
  const item = PROBLEMS.find((p) => p.id === problemId);
  if (!item) return '';
  return lang === 'ur' ? item.labelUr : item.labelEn;
}
