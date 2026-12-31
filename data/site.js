// ═══════════════════════════════════════════════════════════
//  EDIT THIS FILE to change text and pictures.
//  HOW TO ADD AN IMAGE:
//   1. Copy the file into  public/images/   (e.g. maa.jpg)
//   2. Write its path here as "/images/maa.jpg"
//      (no "public" in the path; capital/small letters must match)
//   An empty "" shows a placeholder.
// ═══════════════════════════════════════════════════════════

export const hero = {
  image: "/images/home1.jpg",           // fallback MAIN PICTURE
  imageSide: "left",    // ← "left" or "right"
  imageFit: "cover",    // ← "cover" for a photo, "contain" for a logo
  title: ["ঐক্যের বন্ধন", "জগদ্ধাত্রী পুজো কমিটি"],
  english: "Aikyer Bandhan Sarbojonin Jagaddhatri Puja",
  tagline: "ঐক্যে শক্তি, ভক্তিতে বন্ধন",
  address: "এইচ বি টাউন, রোড নং ৭, সোদপুর ৭০০১১০",
};

// আমাদের সম্পর্কে: one string = one paragraph
export const about = [
  "ঐক্যের বন্ধন জগদ্ধাত্রী পুজো কমিটি শুধু একটি পুজো কমিটি নয়, এটি একটি পরিবার, যেখানে পাড়ার প্রতিটি মানুষ ভক্তি আর ভালোবাসার সুতোয় বাঁধা। প্রতি বছর মা জগদ্ধাত্রীর আরাধনায় আমরা একত্রিত হই, আর এই কয়েকটা দিন গোটা এলাকা সেজে ওঠে আলো, ঢাকের বোল আর উৎসবের রঙে।",
  "আমাদের কমিটির মূল ভিত্তি ঐক্য। বয়স, পেশা কিংবা পরিচয় নির্বিশেষে প্রতিটি মানুষ এখানে সমান গুরুত্ব পান। ছোট থেকে বড়, প্রবীণ থেকে নবীন, সকলে মিলেই গড়ে তোলেন এই পুজোর প্রতিটি আয়োজন।",
  "মণ্ডপ সাজানো থেকে অঞ্জলি, সাংস্কৃতিক অনুষ্ঠান থেকে প্রসাদ বিতরণ, প্রতিটি কাজে স্থানীয় বাসিন্দা ও সদস্যদের নিরলস প্রচেষ্টা আমাদের পুজোকে আরও প্রাণবন্ত করে তোলে।",
];

// ── সদস্যবৃন্দ (10 places) ──
// Change name / role between the quotes.
// PHOTO: put the file in public/images/members/ and write its path in photo: ""
// NEW MEMBER: copy one line and paste it below, then update the count in "stats".
export const members = [
  { name: "কৌশিক সেনগুপ্ত", role: "সভাপতি", photo: "" },   // 1: "/images/members/member1.jpg"
  { name: "দেবাঞ্জন মজুমদার", role: "সহ-সভাপতি", photo: "" },   // 2: "/images/members/member2.jpg"
  { name: "স্মার্ত দত্ত", role: "যুগ্ম-সম্পাদক", photo: "" },   // 5: "/images/members/member5.jpg"
  { name: "পুষ্কর দাস", role: "যুগ্ম-সম্পাদক", photo: "images/members/pushkar.jpg" },   // 3: "/images/members/member3.jpg"
   { name: "কিংশুক লাহিড়ী", role: "কোষাধ্যক্ষ", photo: "" },   // 7: "/images/members/member7.jpg"
  { name: "সৌভিক পাল", role: "সহ-সম্পাদক", photo: "" },   // 6: "/images/members/member6.jpg"
  { name: "সায়ন সাহা", role: "সহ-সম্পাদক", photo: "" },   // 8: "/images/members/member8.jpg"
  { name: "অরিন্দম পোদ্দার", role: "সহ-সম্পাদক", photo: "" },   // 9: "/images/members/member9.jpg"
   { name: "অনিরুদ্ধ পাল", role: "[decided later]", photo: "" },   // 4: "/images/members/member4.jpg"
];

// পথচলা: add a new year at the bottom
export const journey = [
  { year: "২০২৫", text: "অল্প কয়েকজন মানুষের হাত ধরে এক ছোট্ট উদ্যোগ থেকে ঐক্যের বন্ধন জগদ্ধাত্রী পুজো কমিটির যাত্রা শুরু।" },
  { year: "২০২৬", text: "নতুন থিম, নতুন উদ্যম আর একই অটুট ঐক্য নিয়ে মা জগদ্ধাত্রীর আরাধনা।" },
];

// গ্যালারি: add one line per photo. "type" makes the filter buttons.
const g = (title, type, src = "") => ({ title, type, src });
export const gallery = [
  g("মা জগদ্ধাত্রীর প্রতিমা", "পুজো"),   // e.g. g("প্রতিমা", "পুজো", "/images/protima.jpg")
  g("প্যান্ডেলের সাজসজ্জা", "প্যান্ডেল"),
  g("আলোকসজ্জা", "প্যান্ডেল"),
  g("অঞ্জলি", "পুজো"),
  g("ধুনুচি নাচ", "অনুষ্ঠান"),
  g("সাংস্কৃতিক অনুষ্ঠান", "অনুষ্ঠান"),
  g("কমিটির সদস্যবৃন্দ", "সদস্য"),
  g("বিগত বছরের স্মৃতি", "স্মৃতি"),
];

// Numbers that count up under আমাদের সম্পর্কে:  [number, label]
export const stats = [[2, "বছরের যাত্রা"], [10, "সক্রিয় সদস্য"]];

// ── LOGO (top bar and footer) ──
// Put the file in public/images/ and write "/images/logo.jpg". "" shows the letter জ.
export const logo = "/images/logo.jpg";

// ── FACEBOOK / INSTAGRAM ──
// Replace each "#" with the full link, e.g. "https://www.facebook.com/yourpage"
// icon: "i-fb" = Facebook, "i-ig" = Instagram
export const social = [
  { label: "Facebook পেজ", icon: "i-fb", url: "https://www.facebook.com/share/g/1MXKtKeFGd/" },
  { label: "Facebook অ্যাকাউন্ট", icon: "i-fb", url: "https://www.facebook.com/share/1A1RvMKyVL/" },
  { label: "Instagram", icon: "i-ig", url: "https://www.instagram.com/aikyerbandhansarbojonin_?knvt=MTFycnRsOXZwbTh2ZA==" },
];
