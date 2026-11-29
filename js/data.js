/* ============================================================
   සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — වෙබ්සයිට් දත්ත (Site Data)
   ------------------------------------------------------------
   වෙබ්සයිට් එකේ තියෙන නම්, විෂයන්, ගුරුමණ්ඩලය, කාලසටහන සහ
   දුරකථන අංක වෙනස් කරන්නේ මේ ෆයිල් එකෙන් පමණයි. අනෙක් ෆයිල්
   වල මොනවත් අත් නොගසන්න.
   ============================================================ */

const SITE = {
  name: "සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය",
  nameEn: "SIPMIN EDUCATION CENTER",
  motto: "සතුට සිතට සොඳින් ගෙන යාමට සැම විටම සැරසේවා",
  tagline: "Grade 6 සිට උසස් පෙළ දක්වා · වසර 2026 · නව පාඩම් මාලාවන්",
  year: 2026,
  grades: [6, 7, 8, 9, 10, 11],
  address: "(තල්මස් පාර), කොල්ලුහේවාවත්ත",
  // ලියාපදිංචි තොරතුරු WhatsApp මගින් යවන ප්‍රධාන අංකය (රට කේතය සමඟ)
  primaryWhatsApp: "94771427773",
  phones: [
    { number: "0728 553376", wa: "94728553376", label: "ඇමතුම් / Facebook" },
    { number: "0771 427773", wa: "94771427773", label: "WhatsApp" },
    { number: "0779 104413", wa: "94779104413", label: "WhatsApp" },
  ],
  subjectList: "ගණිතය · විද්‍යාව · ඉංග්‍රීසි · ඉතිහාසය · ව්‍යාපාරික හා ගිණුම්කරණ අධ්‍යයන · තොරතුරු හා සන්නිවේදන තාක්ෂණය · නර්තනය",
  subjectListEn: "MATHEMATICS · SCIENCE · ENGLISH · HISTORY · BUSINESS & ACCOUNTING STUDIES · ICT · DANCING",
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
   නම් සහ ලබා ගත හැකි දින (availability) මෙතන සකසන්න. */
const TEACHERS = [
  { name: "නිරෝෂා රුවන්මැල්", subject: "විද්‍යාව", subjectEn: "Science", availability: "සෙනසුරාදා · ඉරිදා · සිකුරාදා" },
  { name: "නුවන් තත්ත්මින්ද", subject: "ඉංග්‍රීසි", subjectEn: "English", availability: "සෙනසුරාදා · සිකුරාදා" },
  { name: "දිලීප් වීරක්කොන්", subject: "ඉංග්‍රීසි", subjectEn: "English", availability: "ඉරිදා" },
  { name: "ශානිකා රුක්ෂිණී", subject: "ඉංග්‍රීසි", subjectEn: "English", availability: "ඉරිදා · සිකුරාදා" },
  { name: "මැදවත්නේ", subject: "ව්‍යාපාරික හා ගිණුම්කරණ අධ්‍යයන", subjectEn: "Business & Accounting", availability: "ඉරිදා" },
  { name: "හරුණු පලිගේනිකිරි", subject: "ගණිතය", subjectEn: "Mathematics", availability: "සෙනසුරාදා · ඉරිදා · බදාදා" },
  { name: "හරුණ සංඝමිත්", subject: "ගණිතය", subjectEn: "Mathematics", availability: "සෙනසුරාදා · ඉරිදා · බදාදා" },
  { name: "දිල්ෂාන් වීරබණ්ඩාර", subject: "ඉතිහාසය", subjectEn: "History", availability: "සෙනසුරාදා" },
  { name: "දේව් දිල්", subject: "නර්තනය", subjectEn: "Dancing", availability: "ඉරිදා" },
  { name: "උත්පල සෙ. පෙරේරා", subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය", subjectEn: "ICT", availability: "සෙනසුරාදා" },
];

/* ---------------- පන්ති කාලසටහන (Timetable) ----------------
   මෙහි ඇති වේලාවන් ආදර්ශනීයයි — නියම වේලාවන්ට අනුව සකසන්න.
   ශ්‍රේණිය: 6..11 හෝ "සියල්ල" */
const TIMETABLE = [
  { day: "සෙනසුරාදා", time: "07:30 – 10:30", subject: "ගණිතය", grade: "11", teacher: "හරුණ සංඝමිත්" },
  { day: "සෙනසුරාදා", time: "08:00 – 10:00", subject: "විද්‍යාව", grade: "11", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "සෙනසුරාදා", time: "08:00 – 10:00", subject: "ගණිතය", grade: "10", teacher: "හරුණු පලිගේනිකිරි" },
  { day: "සෙනසුරාදා", time: "10:30 – 12:30", subject: "ඉංග්‍රීසි", grade: "11", teacher: "නුවන් තත්ත්මින්ද" },
  { day: "සෙනසුරාදා", time: "10:30 – 12:30", subject: "විද්‍යාව", grade: "10", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "සෙනසුරාදා", time: "13:30 – 15:30", subject: "ඉතිහාසය", grade: "11", teacher: "දිල්ෂාන් වීරබණ්ඩාර" },
  { day: "සෙනසුරාදා", time: "15:30 – 17:30", subject: "තොරතුරු හා සන්නිවේදන තාක්ෂණය", grade: "10 – 11", teacher: "උත්පල සෙ. පෙරේරා" },

  { day: "ඉරිදා", time: "07:30 – 09:30", subject: "ගණිතය", grade: "9", teacher: "හරුණ සංඝමිත්" },
  { day: "ඉරිදා", time: "07:30 – 09:30", subject: "ඉංග්‍රීසි", grade: "8", teacher: "ශානිකා රුක්ෂිණී" },
  { day: "ඉරිදා", time: "08:00 – 10:00", subject: "විද්‍යාව", grade: "9", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "ඉරිදා", time: "09:30 – 11:30", subject: "ඉංග්‍රීසි", grade: "9", teacher: "දිලීප් වීරක්කොන්" },
  { day: "ඉරිදා", time: "09:30 – 11:30", subject: "ගණිතය", grade: "8", teacher: "හරුණු පලිගේනිකිරි" },
  { day: "ඉරිදා", time: "13:00 – 15:00", subject: "ව්‍යාපාරික හා ගිණුම්කරණ අධ්‍යයන", grade: "10 – 11", teacher: "මැදවත්නේ" },
  { day: "ඉරිදා", time: "15:00 – 17:00", subject: "නර්තනය", grade: "සියල්ල", teacher: "දේව් දිල්" },

  { day: "බදාදා", time: "15:00 – 17:00", subject: "ගණිතය", grade: "6", teacher: "හරුණු පලිගේනිකිරි" },
  { day: "බදාදා", time: "17:00 – 19:00", subject: "ගණිතය", grade: "7", teacher: "හරුණ සංඝමිත්" },

  { day: "සිකුරාදා", time: "15:00 – 17:00", subject: "ඉංග්‍රීසි", grade: "6", teacher: "ශානිකා රුක්ෂිණී" },
  { day: "සිකුරාදා", time: "15:00 – 17:00", subject: "විද්‍යාව", grade: "6 – 7", teacher: "නිරෝෂා රුවන්මැල්" },
  { day: "සිකුරාදා", time: "17:00 – 19:00", subject: "ඉංග්‍රීසි", grade: "7", teacher: "නුවන් තත්ත්මින්ද" },
];
