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
    si: "සතුට සිතට සොඳින් ගෙන යාමට සැම විටම සැරසේවා",
    en: "May you always be blessed to bring happiness to every mind",
  },
  year: 2026,
  grades: [6, 7, 8, 9, 10, 11],
  address: { si: "කලඹුරාව, පිලිමතලාව", en: "Kalamburawa, Pilimathalawa" },
  // ලියාපදිංචි තොරතුරු WhatsApp මගින් යවන ප්‍රධාන අංකය (රට කේතය සමඟ)
  primaryWhatsApp: "94771427773",
  phones: [
    { number: "0728 553376", wa: "94728553376", label: { si: "ඇමතුම් / Facebook", en: "Calls / Facebook" } },
    { number: "0771 427773", wa: "94771427773", label: { si: "WhatsApp", en: "WhatsApp" } },
    { number: "0779 104413", wa: "94779104413", label: { si: "WhatsApp", en: "WhatsApp" } },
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
  { id: 1, name: "නිරෝෂා රුවන්මැල්", subject: "විද්‍යාව", subjectEn: "Science", availability: "සෙනසුරාදා · ඉරිදා · සිකුරාදා", availabilityEn: "Saturday · Sunday · Friday" },
  { id: 2, name: "නුවන් තත්ත්මින්ද", subject: "ඉංග්‍රීසි", subjectEn: "English", availability: "සෙනසුරාදා · සිකුරාදා", availabilityEn: "Saturday · Friday" },
  { id: 3, name: "දිලීප් වීරක්කොන්", subject: "ඉංග්‍රීසි", subjectEn: "English", availability: "ඉරිදා", availabilityEn: "Sunday" },
  { id: 4, name: "ශානිකා රුක්ෂිණී", subject: "ඉංග්‍රීසි", subjectEn: "English", availability: "ඉරිදා · සිකුරාදා", availabilityEn: "Sunday · Friday" },
  { id: 5, name: "මැදවත්නේ", subject: "ව්‍යාපාරික හා ගිණුම්කරණ අධ්‍යයන", subjectEn: "Business & Accounting Studies", availability: "ඉරිදා", availabilityEn: "Sunday" },
  { id: 6, name: "හරුණු පලිගේනිකිරි", subject: "ගණිතය", subjectEn: "Mathematics", availability: "සෙනසුරාදා · ඉරිදා · බදාදා", availabilityEn: "Saturday · Sunday · Wednesday" },
  { id: 7, name: "හරුණ සංඝමිත්", subject: "ගණිතය", subjectEn: "Mathematics", availability: "සෙනසුරාදා · ඉරිදා · බදාදා", availabilityEn: "Saturday · Sunday · Wednesday" },
  { id: 8, name: "දිල්ෂාන් වීරබණ්ඩාර", subject: "ඉතිහාසය", subjectEn: "History", availability: "සෙනසුරාදා", availabilityEn: "Saturday" },
  { id: 9, name: "දේව් දිල්", subject: "නර්තනය", subjectEn: "Dancing", availability: "ඉරිදා", availabilityEn: "Sunday" },
  { id: 10, name: "උත්පල සෙ. පෙරේරා", subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය", subjectEn: "Information & Comm. Technology", availability: "සෙනසුරාදා", availabilityEn: "Saturday" },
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
    si: "උසස් පෙළ අදියර — 10 – 11 ශ්‍රේණි",
    en: "O/L Stage — Grades 10 – 11",
    descSi: "උසස් පෙළ විභාගය ඉලක්ක කරගත් පුළුල් පුනරීක්ෂණ සහ පුහුණුව.",
    descEn: "Comprehensive revision and practice targeted at the O/L examination.",
  },
];

/* ---------------- පන්ති කාලසටහන (Timetable) ----------------
   මෙහි ඇති වේලාවන් ආදර්ශනීයයි — නියම වේලාවන්ට අනුව සකසන්න. */
const TIMETABLE = [
  { day: "සෙනසුරාදා", dayEn: "Saturday", time: "07:30 – 10:30", subject: "ගණිතය", subjectEn: "Mathematics", grade: "11", teacher: "හරුණ සංඝමිත්" },
  { day: "සෙනසුරාදා", dayEn: "Saturday", time: "08:00 – 10:00", subject: "විද්‍යාව", subjectEn: "Science", grade: "11", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "සෙනසුරාදා", dayEn: "Saturday", time: "08:00 – 10:00", subject: "ගණිතය", subjectEn: "Mathematics", grade: "10", teacher: "හරුණු පලිගේනිකිරි" },
  { day: "සෙනසුරාදා", dayEn: "Saturday", time: "10:30 – 12:30", subject: "ඉංග්‍රීසි", subjectEn: "English", grade: "11", teacher: "නුවන් තත්ත්මින්ද" },
  { day: "සෙනසුරාදා", dayEn: "Saturday", time: "10:30 – 12:30", subject: "විද්‍යාව", subjectEn: "Science", grade: "10", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "සෙනසුරාදා", dayEn: "Saturday", time: "13:30 – 15:30", subject: "ඉතිහාසය", subjectEn: "History", grade: "11", teacher: "දිල්ෂාන් වීරබණ්ඩාර" },
  { day: "සෙනසුරාදා", dayEn: "Saturday", time: "15:30 – 17:30", subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය", subjectEn: "Information & Comm. Technology", grade: "10 – 11", teacher: "උත්පල සෙ. පෙරේරා" },

  { day: "ඉරිදා", dayEn: "Sunday", time: "07:30 – 09:30", subject: "ගණිතය", subjectEn: "Mathematics", grade: "9", teacher: "හරුණ සංඝමිත්" },
  { day: "ඉරිදා", dayEn: "Sunday", time: "07:30 – 09:30", subject: "ඉංග්‍රීසි", subjectEn: "English", grade: "8", teacher: "ශානිකා රුක්ෂිණී" },
  { day: "ඉරිදා", dayEn: "Sunday", time: "08:00 – 10:00", subject: "විද්‍යාව", subjectEn: "Science", grade: "9", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "ඉරිදා", dayEn: "Sunday", time: "09:30 – 11:30", subject: "ඉංග්‍රීසි", subjectEn: "English", grade: "9", teacher: "දිලීප් වීරක්කොන්" },
  { day: "ඉරිදා", dayEn: "Sunday", time: "09:30 – 11:30", subject: "ගණිතය", subjectEn: "Mathematics", grade: "8", teacher: "හරුණු පලිගේනිකිරි" },
  { day: "ඉරිදා", dayEn: "Sunday", time: "13:00 – 15:00", subject: "ව්‍යාපාරික හා ගිණුම්කරණ අධ්‍යයන", subjectEn: "Business & Accounting Studies", grade: "10 – 11", teacher: "මැදවත්නේ" },
  { day: "ඉරිදා", dayEn: "Sunday", time: "15:00 – 17:00", subject: "නර්තනය", subjectEn: "Dancing", grade: "සියල්ල", gradeEn: "All", teacher: "දේව් දිල්" },

  { day: "බදාදා", dayEn: "Wednesday", time: "15:00 – 17:00", subject: "ගණිතය", subjectEn: "Mathematics", grade: "6", teacher: "හරුණු පලිගේනිකිරි" },
  { day: "බදාදා", dayEn: "Wednesday", time: "17:00 – 19:00", subject: "ගණිතය", subjectEn: "Mathematics", grade: "7", teacher: "හරුණ සංඝමිත්" },

  { day: "සිකුරාදා", dayEn: "Friday", time: "15:00 – 17:00", subject: "ඉංග්‍රීසි", subjectEn: "English", grade: "6", teacher: "ශානිකා රුක්ෂිණී" },
  { day: "සිකුරාදා", dayEn: "Friday", time: "15:00 – 17:00", subject: "විද්‍යාව", subjectEn: "Science", grade: "6 – 7", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "සිකුරාදා", dayEn: "Friday", time: "17:00 – 19:00", subject: "ඉංග්‍රීසි", subjectEn: "English", grade: "7", teacher: "නුවන් තත්ත්මින්ද" },
];
