/* ============================================================
   শেকড় – সব তথ্য এই একটি ফাইলে। ছবি সরাসরি আপলোড করুন, ফোল্ডার লাগবে না; ফাইলের নাম এখানে যা লেখা আছে ঠিক তাই দিন। শুধু "" এর ভেতরের লেখা বদলান।
   bn = বাংলা, en = ইংরেজি। en ফাঁকা রাখলে বাংলাই দেখাবে।
   ============================================================ */
window.SITE = {
  // ---- যোগাযোগ ----
  whatsapp: "8801XXXXXXXXX",            // দেশের কোডসহ, + বা স্পেস ছাড়া (দান/যোগাযোগের মেসেজ এখানে যাবে)
  phone: "",                            // দেখানোর ফোন, যেমন "+8801XXXXXXXXX"
  email: "foundation.shekor@gmail.com",
  address: { bn: "গ্রাম: বড়দৈল, উপজেলা: কচুয়া, জেলা: চাঁদপুর", en: "Village: Borodoil, Upazila: Kachua, District: Chandpur" },
  facebook: "", youtube: "", linkedin: "",   // লিংক দিলে ফুটারে আইকন আসবে
  regNo: "",                            // নিবন্ধন নম্বর (থাকলে হিরোতে দেখাবে)
  videoId: "",                          // YouTube ভিডিওর ID (লিংকের v= এর পরের অংশ)। ফাঁকা থাকলে ভিডিও অংশ লুকাবে
  formEndpoint: "",                     // formspree.io লিংক (ঐচ্ছিক)

  // ---- অনুদানের মাধ্যম (যেটা দেবেন শুধু সেটাই দেখাবে) ----
  donation: { bkash: "", nagad: "", bank: "" },

  // ---- গ্যালারি: ছবির নাম gallery-01-নাম.jpg দিয়ে আপলোড করলেই আসবে। Vercel/Netlify তে থাকলে username/repo দিন (GitHub Pages এ ফাঁকা রাখুন) ----
  github: { user: "", repo: "", branch: "" },

  // ---- আদর্শ, নিয়মাবলি ও সদস্য হওয়ার যোগ্যতা (লাইন বদলাতে/যোগ করতে সহজ) ----
  aims: [
    { bn: "মানবতার কল্যাণে কাজ করা।", en: "Work for the welfare of humanity." },
    { bn: "অসহায় ও দরিদ্র মানুষের পাশে দাঁড়ানো।", en: "Stand by helpless and poor people." },
    { bn: "শিক্ষা ও চিকিৎসা সহায়তা প্রদান করা।", en: "Provide education and medical assistance." },
    { bn: "মাদক, সন্ত্রাস ও সামাজিক অপরাধের বিরুদ্ধে জনগণ ও সদস্যদের মধ্যে সচেতনতা তৈরি করা।", en: "Raise awareness among people and members against drugs, terrorism and social crime." },
    { bn: "রক্তদান ও স্বেচ্ছাসেবামূলক কার্যক্রম পরিচালনা করা।", en: "Conduct blood donation and voluntary service activities." },
    { bn: "সমাজে শান্তি, সম্প্রীতি ও ভ্রাতৃত্ব প্রতিষ্ঠা করা।", en: "Establish peace, harmony and brotherhood in society." },
    { bn: "পরিবেশ রক্ষা ও পরিচ্ছন্নতা অভিযান পরিচালনা করা।", en: "Protect the environment and run cleanliness drives." },
    { bn: "যুবসমাজকে ভালো কাজে উৎসাহিত করা।", en: "Encourage the youth to do good work." }
  ],
  rules: [
    { bn: "সংগঠনের সকল সদস্যকে নিয়ম মেনে চলতে হবে।", en: "All members of the organisation must follow the rules." },
    { bn: "প্রত্যেক সদস্যকে একে অপরের প্রতি সম্মান প্রদর্শন করতে হবে।", en: "Every member must show respect to one another." },
    { bn: "কোনো সদস্য সংগঠনের নাম ব্যবহার করে ব্যক্তিগত সুবিধা নিতে পারবে না।", en: "No member may use the organisation's name for personal gain." },
    { bn: "রাজনৈতিক দলীয় প্রভাবমুক্ত থেকে সামাজিক কাজ করতে হবে।", en: "Social work must be done free from political party influence." },
    { bn: "সংগঠনের অর্থের হিসাব স্বচ্ছ রাখতে হবে।", en: "The organisation's financial accounts must be kept transparent." },
    { bn: "প্রতি মাসে অন্তত একটি অনলাইন বা অফলাইন সভা হবে।", en: "At least one online or offline meeting will be held every month." },
    { bn: "সংগঠনের সিদ্ধান্ত গণতান্ত্রিকভাবে গ্রহণ করতে হবে।", en: "Decisions of the organisation must be made democratically." },
    { bn: "কোনো সদস্যের বিরুদ্ধে অভিযোগ এলে নিরপেক্ষ তদন্ত করতে হবে।", en: "If a complaint arises against any member, an impartial investigation must be conducted." },
    { bn: "সংগঠনের গোপনীয় ও গুরুত্বপূর্ণ তথ্যের অপব্যবহার করা যাবে না।", en: "The organisation's confidential and important information must not be misused." },
    { bn: "দায়িত্বে অবহেলা করলে সাংগঠনিক ব্যবস্থা নেওয়া হবে।", en: "Organisational action will be taken for negligence of duty." }
  ],
  eligibility: [
    { bn: "সৎ, দায়িত্বশীল ও সমাজসেবামূলক মানসিকতা থাকতে হবে।", en: "Must be honest, responsible and have a social-service mindset." },
    { bn: "সংগঠনের আদর্শ ও নিয়ম মেনে চলতে হবে।", en: "Must follow the organisation's ideals and rules." },
    { bn: "অন্যের প্রতি শ্রদ্ধাশীল হতে হবে।", en: "Must be respectful to others." },
    { bn: "অসামাজিক ও অপরাধমূলক কর্মকাণ্ড থেকে দূরে থাকতে হবে।", en: "Must stay away from antisocial and criminal activities." },
    { bn: "সংগঠনের কার্যক্রমে সময় ও শ্রম দেওয়ার মানসিকতা থাকতে হবে।", en: "Must be willing to give time and effort to the organisation's activities." }
  ],

  // ---- অনুদান তহবিল (নতুন যোগ করতে একটি { } ব্লক কপি করুন) ----
  funds: [
    { id: "edu",
      title: { bn: "শিক্ষা তহবিল", en: "Education Fund" },
      text:  { bn: "গ্রামের শিশুদের শিক্ষাকেন্দ্র, বই-খাতা ও বৃত্তির জন্য।", en: "For learning centres, books and scholarships for village children." },
      image: "fund-education.jpg" },
    { id: "skill",
      title: { bn: "দক্ষতা ও কর্মসংস্থান তহবিল", en: "Skills & Livelihood Fund" },
      text:  { bn: "প্রশিক্ষণ, কৃষি ও ছোট ব্যবসায় সহায়তার জন্য।", en: "For training, farming and small business support." },
      image: "fund-skills.jpg" },
    { id: "general",
      title: { bn: "সাধারণ তহবিল", en: "General Fund" },
      text:  { bn: "শেকড়ের সব কাজে ব্যবহারের জন্য।", en: "For all of Shekor's work." },
      image: "fund-general.jpg" }
  ],

  // ---- কার্যক্রম ----
  programs: [
    { tag: { bn: "শুরুর পরিকল্পনা", en: "Starting plan" },
      title: { bn: "গ্রামে শিক্ষাকেন্দ্র", en: "Village learning centres" },
      text: { bn: "শিশুদের জন্য শিক্ষাকেন্দ্র, পড়াশোনায় সহায়তা ও বৃত্তির ব্যবস্থা।", en: "Learning centres for children, study support and scholarships." },
      body: { bn: ["গ্রামের শিশুরা যাতে নিয়মিত পড়তে পারে, সেজন্য আমরা শিক্ষাকেন্দ্র গড়তে চাই।", "এখানে পড়াশোনায় সহায়তা ও মেধাবী শিক্ষার্থীদের জন্য বৃত্তির ব্যবস্থা থাকবে।"],
              en: ["We want to build learning centres so village children can study regularly.", "There will be study support and scholarships for talented students."] },
      image: "program-education.jpg" },
    { tag: { bn: "শুরুর পরিকল্পনা", en: "Starting plan" },
      title: { bn: "দক্ষতাভিত্তিক উদ্যোক্তা তৈরি", en: "Skill-based entrepreneurs" },
      text: { bn: "হাতে-কলমে প্রশিক্ষণ, কৃষি ও ছোট ব্যবসায় সহায়তা, যাতে নিজের পায়ে দাঁড়ানো যায়।", en: "Hands-on training, farming and small business support, so people can stand on their own feet." },
      body: { bn: ["দক্ষতা থাকা সত্ত্বেও পুঁজির অভাবে যারা উদ্যোগ নিতে পারছেন না, তাদের পাশে দাঁড়াতে চাই।", "প্রশিক্ষণ, পরামর্শ ও ছোট ব্যবসায় সহায়তা আমাদের পরিকল্পনায় আছে।"],
              en: ["We want to stand by people who have skills but lack capital to start.", "Training, guidance and small business support are in our plan."] },
      image: "program-skills.jpg" }
  ],

  // ---- ব্লগ ও নোটিশ ----
  // নতুন ব্লগ/নোটিশ আলাদা .md ফাইল হিসেবে আপলোড করুন (নিয়ম README তে)। ফাইলের নাম blog-… বা notice-… দিয়ে শুরু হতে হবে।
  // নিচের তালিকা ব্যাকআপ: এখানে নাম লিখে রাখলে GitHub এর বাইরেও (যেমন অন্য হোস্টে) লেখা আসবে।
  blogFiles: ["blog-why-shekor.md", "blog-shekor-begins.md"],
  noticeFiles: ["notice-2026-12-11-website-live.md"],
  // ছোট কিছু সরাসরি এখানেও দেওয়া যায় (ঐচ্ছিক): { date:"2026-12-20", title:{bn:"..."}, text:{bn:"..."}, body:{bn:["..."]} }
  blogs: [],
  notices: []
};
