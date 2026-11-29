/* ============================================================
   සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — වෙබ්සයිට් දත්ත (Site Data)
   ------------------------------------------------------------
   වෙබ්සයිට් එකේ තියෙන නම්, විෂයන්, ගුරුමණ්ඩලය, කාලසටහන සහ
   දුරකථන අංක වෙනස් කරන්නේ මේ ෆයිල් එකෙන් පමණයි.
   si = සිංහල · en = English (default)
   ============================================================ */

const SITE = {
  name: { si: "සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය", en: "Sipmin Education Center" },
  nameShort: { si: "සිප්මින්", en: "Sipmin" },
  motto: {
    si: "නැණ ගුණ සපිරි දරු පරපුරක් උදෙසා",
    en: "For a generation of knowledgeable and kind children",
  },
  year: 2026,
  grades: [6, 7, 8, 9, 10, 11],
  address: { si: "නුවර පාර, පිළිමතලාව", en: "Kandy Road, Pilimathalawa" },
  // ලියාපදිංචි තොරතුරු WhatsApp මගින් යවන ප්‍රධාන අංකය (රට කේතය සමඟ)
  primaryWhatsApp: "94771427773",
  phones: [
    { number: "0728 553376", label: { si: "ඇමතුම්", en: "Calls" } },
    { number: "0771 427773", wa: "94771427773", label: { si: "වට්ස්ඇප්", en: "WhatsApp" } },
    { number: "0779 104413", wa: "94779104413", label: { si: "වට්ස්ඇප්", en: "WhatsApp" } },
  ],
};

/* ---------------- විෂයන් (Subjects) ---------------- */
const SUBJECTS = [
  { id: "maths", si: "ගණිතය", en: "Mathematics", icon: "calc" },
  { id: "science", si: "විද්‍යාව", en: "Science", icon: "flask" },
  { id: "english", si: "ඉංග්‍රීසි", en: "English", icon: "book" },
  { id: "history", si: "ඉතිහාසය", en: "History", icon: "scroll" },
  { id: "business", si: "ව්‍යාපාරික හා ගිණුම්කරණ අධ්‍යයන", en: "Business & Accounting Studies", icon: "brief" },
  { id: "ict", si: "තොරතුරු හා සන්නිවේදන තාක්ෂණය", en: "Information & Comm. Technology", icon: "pc" },
  { id: "dancing", si: "නර්තනය", en: "Dancing", icon: "dance" },
];

/* ---------------- ගුරුමණ්ඩලය (Teachers) ----------------
   හැම ගුරුවරයෙකුටම වෙනම profile පිටුවක් ඇත (teacher.html?id=N).
   නම් සහ ලබා ගත හැකි දින මෙතන සකසන්න. */
const TEACHERS = [
  { id: 1, name: "වරුණ රත්නායක", nameEn: "Varuna Rathnayake", subject: "විද්‍යාව", subjectEn: "Science" },
  { id: 2, name: "කැලුම් ජයවර්ධන", nameEn: "Kalum Jayawardhana", subject: "ඉංග්‍රීසි", subjectEn: "English" },
  { id: 3, name: "බුද්ධිකා වීරසිංහ", nameEn: "Buddhika Weerasinghe", subject: "ඉංග්‍රීසි", subjectEn: "English" },
  { id: 4, name: "හේමන්ත රණසිංහ", nameEn: "Hemantha Ranasinghe", subject: "ඉංග්‍රීසි", subjectEn: "English" },
  { id: 5, name: "ගයාන් බණ්ඩාර", nameEn: "Gayan Bandara", subject: "ව්‍යාපාරික හා ගිණුම්කරණ අධ්‍යයන", subjectEn: "Business & Accounting Studies" },
  { id: 6, name: "තරිඳු කටුගම්පිටිය", nameEn: "Tharindu Katugampitiya", subject: "ගණිතය", subjectEn: "Mathematics" },
  { id: 7, name: "නාලක අත්තනායක", nameEn: "Nalaka Atthanayake", subject: "ගණිතය", subjectEn: "Mathematics" },
  { id: 8, name: "ශෂින් වික්‍රමරත්න", nameEn: "Shashin Wickramaratne", subject: "ඉතිහාසය", subjectEn: "History" },
  { id: 9, name: "උවිඳු ශ්‍රී", nameEn: "Uvindu Sri", subject: "නර්තනය", subjectEn: "Dancing" },
  { id: 10, name: "ඉසුරු කේ. ප්‍රේමසිංහ", nameEn: "Isuru K. Premasinghe", subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය", subjectEn: "Information & Comm. Technology" },
];

/* ---------------- අධ්‍යාපන මට්ටම් (Education levels) ---------------- */
const LEVELS = [
  {
    img: "assets/level-junior.jpg",
    si: "කනිෂ්ඨ අදියර — 6 – 7 ශ්‍රේණි",
    en: "Junior Stage — Grades 6 – 7",
    descSi: "පදනම ශක්තිමත් කර ගනිමින් විෂය දැනුම සහ ඉගෙනුම් පුරුදු ගොඩනැගීම.",
    descEn: "Building strong foundations, subject knowledge and study habits.",
  },
  {
    img: "assets/level-middle.jpg",
    si: "මැද අදියර — 8 – 9 ශ්‍රේණි",
    en: "Middle Stage — Grades 8 – 9",
    descSi: "විෂය ගැඹුරු අධ්‍යයනය සහ විභාග සූදානම වෙත සුමට සංක්‍රමණයක්.",
    descEn: "Deeper subject study and a smooth move towards exam preparation.",
  },
  {
    img: "assets/level-senior.jpg",
    si: "සාමාන්‍ය පෙළ අදියර — 10 – 11 ශ්‍රේණි",
    en: "O/L Stage — Grades 10 – 11",
    descSi: "සාමාන්‍ය පෙළ විභාගය ඉලක්ක කරගත් පුළුල් පුනරීක්ෂණ සහ පුහුණුව.",
    descEn: "Comprehensive revision and practice targeted at the O/L examination.",
  },
];

/* Add confirmed class times here when supplied by the center. */
const TIMETABLE = [];
