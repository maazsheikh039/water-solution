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
    streetBtn: 'Street water status',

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
    statusInProgress: 'In Progress',
    statusCompleted: 'Completed',
    step6Hint: 'Save this 4-digit number to check your complaint.',
    listenCodeHint: 'Tap Listen to hear your number.',

    // Step 2: Check my complaint
    trackTitle: 'Check my complaint',
    trackHint: 'Enter your 4-digit complaint number.',
    trackPlaceholder: '1234',
    trackSearchBtn: 'Check status',
    trackSearching: 'Checking...',
    trackInvalidCode: 'Please enter a 4-digit number.',
    trackNotFound: 'No complaint found with that number.',
    trackError: 'Could not check status. Please try again.',
    trackTeamLabel: 'Assigned team',
    trackPrivacyNote: 'House number is kept private (admin only).',
    trackTimelineTitle: 'Status timeline',
    trackSolvedQuestion: 'Is your problem solved?',
    trackSolvedYes: 'Yes, solved',
    trackSolvedNo: 'No, reopen',
    trackSolvedConfirmed: 'Thank you! You confirmed this complaint is solved.',
    trackReopenedNotice: 'Your complaint has been reopened as Pending.',
    trackFeedbackError: 'Could not save your answer. Please try again.',
    trackReopenConflict: (code) =>
      code
        ? `Cannot reopen: another open complaint (${code}) already exists for this problem.`
        : 'Cannot reopen: another open complaint already exists for this problem.',

    // Step 2: Public street water status
    streetTitle: 'Street water status',
    streetHint: 'See which houses have water (house numbers stay private).',
    legendWater: 'Water available',
    legendProgress: 'In Progress',
    legendNoWater: 'No water / Pending',
    lineIssueTitle: 'Possible local line issue',
    lineIssueBody: (withWater, withoutWater) =>
      `${withWater} house(s) have water and ${withoutWater} do not.`,
    streetCounts: (reported, green, yellow, red) =>
      `Reported: ${reported} • Water: ${green} • In Progress: ${yellow} • Issue: ${red}`,
    streetNoReports: 'No houses have reported on this street yet.',
    reportWaterTitle: 'Report water at your house',
    reportWaterHint: 'Tell neighbors if water is coming right now.',
    waterAvailableBtn: 'Water available',
    noWaterBtn: 'No water',
    waterReportSaved: (hasWater) =>
      hasWater
        ? 'Saved! Marked as water available.'
        : 'Saved! Marked as no water.',
    waterReportError: 'Could not save water status. Please try again.',
    refresh: 'Refresh',

    // Step 2: Admin login & dashboard
    adminLoginTitle: 'Admin login',
    adminLoginHint: 'Enter the admin password to view complaints.',
    adminPasswordLabel: 'Password',
    adminPasswordPlaceholder: 'Enter password',
    adminSignInBtn: 'Sign in',
    adminSigningIn: 'Signing in...',
    adminBadPassword: 'Incorrect password. Please try again.',
    adminNotConfigured: 'ADMIN_PASSWORD is not configured in server/.env.',
    adminLoginError: 'Could not sign in. Please try again.',
    adminShowPass: 'Show password',
    adminHidePass: 'Hide password',

    adminDashboardTitle: 'Admin Dashboard',
    adminTabComplaints: 'Complaints',
    adminTabStreets: 'Street View',
    adminLogout: 'Log out',
    adminSoundOn: 'Sound On',
    adminSoundOff: 'Sound Off',
    adminAutoRefresh: 'Auto-refresh every 5s',
    adminNewAlert: (n) =>
      n === 1 ? '1 new complaint arrived!' : `${n} new complaints arrived!`,
    adminDismiss: 'OK',
    adminTotal: 'Total',
    adminEmpty: 'No complaints yet.',
    adminTeamPlaceholder: 'Team name (e.g. Team A)',
    adminStartBtn: 'Start (In Progress)',
    adminCompleteBtn: 'Mark Completed',
    adminTeamRequired: 'Enter a team name first.',
    adminUpdateError: 'Could not update status.',
    adminHistoryLabel: 'History',
    adminSolvedYes: 'Citizen confirmed: Solved',
    adminSolvedNo: 'Citizen marked: Not solved',
    adminAwaitingCitizen: 'Waiting for citizen confirmation',
    adminLoadError: 'Could not load admin data.',
    adminHouseLabel: (house, gali) => `House ${house} • Gali ${gali}`,
    adminUpdatedAt: (t) => `Updated ${t}`,
    adminOpenIssues: 'Open issues',
    adminWaterYes: 'Water available',
    adminWaterNo: 'No water',

    speech: {
      home: 'Welcome to Paani Alert. Tap Report a problem to file a water complaint, Check my complaint to track status, or Street water status.',
      language: 'Step 1. Choose your language. Tap English or Urdu.',
      problem:
        'Step 2. What is the problem? Choose: No water, Low pressure, Leakage, Dirty water, or Standing water.',
      address:
        'Step 3. Your address. Choose your street number, then enter your gali number and house number.',
      details:
        'Step 4. Optional details. You can write extra notes, or leave this blank and tap Next.',
      confirm: (problemLabel, areaName, street, gali, house) =>
        `Step 5. Check your report. Problem: ${problemLabel}. Address: ${areaName}, Street ${street}, Gali ${gali}, House ${house}. Tap Edit to change, or tap Submit.`,
      success: (code) =>
        `Your report is sent. Status is Pending. Your 4-digit complaint number is ${code
          .split('')
          .join(' ')}.`,
      check: 'Enter your 4-digit complaint number to check its status.',
      streets:
        'Street water status. Check green, yellow, and red house boxes, or report if water is available at your house.',
      admin: 'Admin login. Enter the admin password to open the dashboard.',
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
    streetBtn: 'گلی میں پانی کی صورتحال',

    back: 'پیچھے',
    next: 'آگے',
    submit: 'بھیجیں',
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
    step5Hint: 'تبدیلی کے لیے تبدیل کریں یا بھیجیں دبائیں۔',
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
    statusInProgress: 'کام جاری',
    statusCompleted: 'مکمل',
    step6Hint: 'اپنی شکایت چیک کرنے کے لیے یہ 4 ہندسوں کا نمبر محفوظ رکھیں۔',
    listenCodeHint: 'نمبر سننے کے لیے سنیں دبائیں۔',

    trackTitle: 'میری شکایت دیکھیں',
    trackHint: 'اپنا 4 ہندسوں کا شکایت نمبر لکھیں۔',
    trackPlaceholder: '1234',
    trackSearchBtn: 'حیثیت دیکھیں',
    trackSearching: 'تلاش کر رہے ہیں...',
    trackInvalidCode: 'براہ کرم 4 ہندسوں کا نمبر لکھیں۔',
    trackNotFound: 'اس نمبر کی کوئی شکایت نہیں ملی۔',
    trackError: 'شکایت چیک نہیں ہو سکی۔ دوبارہ کوشش کریں۔',
    trackTeamLabel: 'متعین ٹیم',
    trackPrivacyNote: 'مکان نمبر صرف ایڈمن کو نظر آتا ہے۔',
    trackTimelineTitle: 'کام کی تفصیل اور وقت',
    trackSolvedQuestion: 'کیا آپ کا مسئلہ حل ہو گیا؟',
    trackSolvedYes: 'جی ہاں، حل ہو گیا',
    trackSolvedNo: 'نہیں، دوبارہ کھولیں',
    trackSolvedConfirmed: 'شکریہ! آپ نے تصدیق کی کہ مسئلہ حل ہو گیا۔',
    trackReopenedNotice: 'آپ کی شکایت دوبارہ زیر التواء کر دی گئی ہے۔',
    trackFeedbackError: 'جواب محفوظ نہیں ہو سکا۔ دوبارہ کوشش کریں۔',
    trackReopenConflict: (code) =>
      code
        ? `اس مسئلے کی ایک اور شکایت (${code}) پہلے سے کھلی ہے۔`
        : 'اس مسئلے کی ایک اور شکایت پہلے سے کھلی ہے۔',

    streetTitle: 'گلی میں پانی کی صورتحال',
    streetHint: 'دیکھیں کن گھروں میں پانی ہے (مکان نمبر خفیہ رہتے ہیں)۔',
    legendWater: 'پانی موجود ہے',
    legendProgress: 'کام جاری',
    legendNoWater: 'پانی نہیں / زیر التواء',
    lineIssueTitle: 'مقامی لائن کا ممکنہ مسئلہ',
    lineIssueBody: (withWater, withoutWater) =>
      `${withWater} گھر میں پانی ہے اور ${withoutWater} میں نہیں ہے۔`,
    streetCounts: (reported, green, yellow, red) =>
      `رپورٹ: ${reported} • پانی: ${green} • جاری: ${yellow} • مسئلہ: ${red}`,
    streetNoReports: 'اس گلی میں ابھی کسی گھر نے رپورٹ نہیں کی۔',
    reportWaterTitle: 'اپنے گھر کے پانی کی اطلاع دیں',
    reportWaterHint: 'بتائیں کیا اس وقت آپ کے گھر پانی آ رہا ہے۔',
    waterAvailableBtn: 'پانی آ رہا ہے',
    noWaterBtn: 'پانی نہیں ہے',
    waterReportSaved: (hasWater) =>
      hasWater
        ? 'محفوظ ہو گیا! پانی موجود ہے۔'
        : 'محفوظ ہو گیا! پانی نہیں ہے۔',
    waterReportError: 'اطلاع محفوظ نہیں ہو سکی۔ دوبارہ کوشش کریں۔',
    refresh: 'ریفریش',

    adminLoginTitle: 'ایڈمن لاگ ان',
    adminLoginHint: 'شکایات دیکھنے کے لیے ایڈمن پاس ورڈ لکھیں۔',
    adminPasswordLabel: 'پاس ورڈ',
    adminPasswordPlaceholder: 'پاس ورڈ لکھیں',
    adminSignInBtn: 'لاگ ان کریں',
    adminSigningIn: 'لاگ ان ہو رہا ہے...',
    adminBadPassword: 'غلط پاس ورڈ۔ دوبارہ کوشش کریں۔',
    adminNotConfigured: 'server/.env میں ADMIN_PASSWORD سیٹ نہیں ہے۔',
    adminLoginError: 'لاگ ان نہیں ہو سکا۔ دوبارہ کوشش کریں۔',
    adminShowPass: 'پاس ورڈ دکھائیں',
    adminHidePass: 'پاس ورڈ چھپائیں',

    adminDashboardTitle: 'ایڈمن ڈیش بورڈ',
    adminTabComplaints: 'شکایات',
    adminTabStreets: 'گلی کا منظر',
    adminLogout: 'لاگ آؤٹ',
    adminSoundOn: 'آواز آن',
    adminSoundOff: 'آواز آف',
    adminAutoRefresh: 'ہر 5 سیکنڈ بعد خودکار ریفریش',
    adminNewAlert: (n) =>
      n === 1 ? '1 نئی شکایت آئی ہے!' : `${n} نئی شکایات آئی ہیں!`,
    adminDismiss: 'ٹھیک ہے',
    adminTotal: 'کل',
    adminEmpty: 'ابھی کوئی شکایت نہیں ہے۔',
    adminTeamPlaceholder: 'ٹیم کا نام (مثلاً Team A)',
    adminStartBtn: 'شروع کریں (کام جاری)',
    adminCompleteBtn: 'مکمل نشان زد کریں',
    adminTeamRequired: 'پہلے ٹیم کا نام لکھیں۔',
    adminUpdateError: 'حیثیت تبدیل نہیں ہو سکی۔',
    adminHistoryLabel: 'تاریخچہ',
    adminSolvedYes: 'شہری نے تصدیق کی: حل ہو گیا',
    adminSolvedNo: 'شہری نے کہا: حل نہیں ہوا',
    adminAwaitingCitizen: 'شہری کی تصدیق کا انتظار',
    adminLoadError: 'ڈیٹا لوڈ نہیں ہو سکا۔',
    adminHouseLabel: (house, gali) => `مکان ${house} • گلی ${gali}`,
    adminUpdatedAt: (t) => `اپ ڈیٹ ${t}`,
    adminOpenIssues: 'جاری مسائل',
    adminWaterYes: 'پانی موجود ہے',
    adminWaterNo: 'پانی نہیں ہے',

    speech: {
      home: 'پانی الرٹ میں خوش آمدید۔ شکایت درج کریں، میری شکایت دیکھیں، یا گلی میں پانی کی صورتحال منتخب کریں۔',
      language: 'مرحلہ ایک۔ اپنی زبان منتخب کریں۔ اردو یا انگلش۔',
      problem:
        'مرحلہ دو۔ پانی کا کیا مسئلہ ہے؟ پانی نہیں، کم پریشر، لیکیج، گندا پانی، یا کھڑا پانی۔',
      address:
        'مرحلہ تین۔ اپنا پتہ۔ اسٹریٹ نمبر منتخب کریں، پھر گلی نمبر اور مکان نمبر لکھیں۔',
      details:
        'مرحلہ چار۔ مزید تفصیل۔ یہ اختیاری ہے، آپ آگے کا بٹن دبا سکتے ہیں۔',
      confirm: (problemLabel, areaName, street, gali, house) =>
        `مرحلہ پانچ۔ اپنی شکایت چیک کریں۔ مسئلہ: ${problemLabel}۔ پتہ: ${areaName}، اسٹریٹ ${street}، گلی ${gali}، مکان ${house}۔ بھیجنے کے لیے بھیجیں دبائیں۔`,
      success: (code) =>
        `آپ کی شکایت درج ہو گئی ہے۔ آپ کا چار ہندسوں کا شکایت نمبر ہے ${code
          .split('')
          .join(' ')}۔`,
      check: 'حیثیت دیکھنے کے لیے اپنا 4 ہندسوں کا شکایت نمبر لکھیں۔',
      streets:
        'گلی میں پانی کی صورتحال۔ سبز، پیلے اور سرخ باکس دیکھیں یا اپنے گھر کے پانی کی اطلاع دیں۔',
      admin: 'ایڈمن لاگ ان۔ ڈیش بورڈ کھولنے کے لیے پاس ورڈ لکھیں۔',
    },
  },
};

export function getProblemLabel(problemId, lang) {
  const item = PROBLEMS.find((p) => p.id === problemId);
  if (!item) return '';
  return lang === 'ur' ? item.labelUr : item.labelEn;
}
