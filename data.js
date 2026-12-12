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

  // ---- ব্লগ (নতুন লেখা উপরে বসান) ----
  blogs: [
    { date: "2026-12-09",
      title: { bn: "শেকড়ের যাত্রা শুরু", en: "Shekor begins" },
      text: { bn: "গ্রামের শিক্ষা ও কর্মসংস্থান নিয়ে আমাদের নতুন পথচলা শুরু হলো।", en: "Our new journey for village education and livelihood has begun." },
      body: { bn: ["গ্রামের উন্নয়নের স্বপ্ন নিয়ে আজ শুরু হলো শেকড়ের পথচলা।", "আমরা বিশ্বাস করি, গ্রামের মানুষের কথা আগে শুনতে হবে। তাই প্রথম ধাপে আমরা গ্রামে গিয়ে মানুষের প্রয়োজন বুঝব।", "এই পথে আপনিও আমাদের সঙ্গী হতে পারেন।"],
              en: ["Today Shekor begins its journey with a dream of village development.", "We believe village people must be heard first, so we will start by understanding their needs.", "You can walk with us on this path."] },
      image: "blog-shekor-begins.jpg" }
  ],

  // ---- নোটিশ ----
  notices: [
    { date: "2026-12-11", title: { bn: "শেকড়ের ওয়েবসাইট চালু হয়েছে।", en: "The Shekor website is live." } }
  ]
};
