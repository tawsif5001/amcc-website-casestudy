/* international student page */
window.SITE.pages["international"].segments = [{ type: "intl" }];

/* modern admission sub-pages */
(function () { const P = window.SITE.pages;
  P["accreditation"].segments = [{ type: "accredX" }];
  P["prospectus"].segments = [{ type: "prospX" }];
  P["fee-local"].segments = [{ type: "feeX", k: "local" }];
  P["fee-international"].segments = [{ type: "feeX", k: "intl" }];
})();

/* career page */
window.SITE.pages["career"].segments = [{ type: "careerX" }];

/* result page */
window.SITE.pages["result"].segments = [{ type: "resultX" }];

/* magazine page */
window.SITE.pages["magazine"].segments = [{ type: "magX" }];

/* alumni page */
window.SITE.pages["alumni"].segments = [{ type: "alumniX" }];

/* fee structures (as published on amcc.edu.bd) */
window.SITE.fees = {
  bank: { bank: "Trust Bank Ltd.", branch: "Chattogram Cantonment Branch", name: "Army Medical College Chattogram Fund", no: "0006-0210057100", swift: "TTBLBDDHXXX" },
  local: {
    cols: ["Children of Army personnel (serving / retired)", "Children of civilians"],
    rows: [["At admission", "13,53,000", "19,65,000"], ["2nd year", "6,60,000", "5,07,000"], ["3rd year", "6,60,000", "5,07,000"], ["4th year", "2,73,000", "2,85,000"], ["5th year", "2,63,000", "2,75,000"]],
    total: ["32,09,000", "35,39,000"]
  },
  intl: {
    session: "2024–25",
    rows: [["Booking fee", "Before admission", "8,000"], ["On joining", "At admission", "14,500"], ["2nd year", "1st month of 2nd year", "6,000"], ["3rd year", "1st month of 3rd year", "6,000"], ["4th year", "1st month of 4th year", "6,000"], ["5th year", "1st month of 5th year", "6,500"]],
    total: "47,000",
    covers: ["Admission", "Tuition", "Hostel", "Messing", "Outfit", "Laundry", "Library", "Magazine", "Games & sports", "Internship"],
    extra: "288.35",
    internship: "2,000",
    agent: { name: "Fortune Education", addr: "23/C, Zigatola, Dhaka-1209", phones: ["+880 1995-529533", "+91 99033 55537"], web: "https://fortuneedu.org", services: "Attestation, eligibility certificate, visa guidance, documentation, airport pick-up and drop" }
  }
};

/* international admission details (as published on amcc.edu.bd/international-student) */
window.SITE.intlAdm = {
  apply: "https://fortuneedu.org/application/",
  eligibility: [
    ["cap", "Educational background", "12 years of schooling (higher secondary, A-level or equivalent) with Biology, Chemistry and Physics."],
    ["award", "Minimum marks", "An aggregate of at least 70% in Biology, Chemistry and Physics. Requirements for O/A-level students may vary slightly."],
    ["globe", "English proficiency", "Teaching is in English. Students whose first language is not English may need IELTS or TOEFL scores."]
  ],
  documents: ["Academic certificates and transcripts (O/A-level or equivalent)", "Copy of a valid passport", "Recent passport-size photographs", "Medical certificate of fitness", "Proof of English proficiency, if applicable", "Non-refundable application processing fee"],
  steps: [
    ["Check eligibility", "Make sure your schooling, marks and English meet the criteria above."],
    ["Apply with documents", "Submit the application form and documents through the authorised representative."],
    ["Entrance exam, if required", "Depending on your country, you may sit an entrance test or be admitted on high-school results."],
    ["Online interview", "Some candidates are invited to a short online interview."],
    ["Offer and visa", "After the offer of admission, apply for a student visa with the college's guidance."]
  ],
  prospectus: ["assets/images/prospectus/intl-01.jpg", "assets/images/prospectus/intl-02.jpg", "assets/images/prospectus/intl-03.jpg", "assets/images/prospectus/intl-04.jpg", "assets/images/prospectus/intl-05.jpg", "assets/images/prospectus/intl-06.jpg", "assets/images/prospectus/intl-07.jpg", "assets/images/prospectus/intl-08.jpg", "assets/images/prospectus/intl-09.jpg", "assets/images/prospectus/intl-10.jpg", "assets/images/prospectus/intl-11.jpg", "assets/images/prospectus/intl-12.jpg", "assets/images/prospectus/intl-13.jpg", "assets/images/prospectus/intl-14.jpg"]
};

/* governance composition (as published on amcc.edu.bd/governing-body and /board-of-trustees) */
window.SITE.councils = {
  "governing-body": {
    title: "Composition of the Governing Body",
    groups: [
      ["Chairman", [["General Officer Commanding", "24 Infantry Division & Area Commander, Chattogram Area"]]],
      ["Members", [
        ["Station Commander", "Station Headquarters Chattogram"],
        ["Commandant", "CMH Chattogram"],
        ["Colonel Admin", "Chattogram Area"],
        ["Dean", "Faculty of Medical Studies, BUP"],
        ["Representative", "Welfare and Rehabilitation"],
        ["Representative", "Army Welfare Trust (Education Division)"],
        ["Joint Secretary (Planning)", "Representative, Ministry of Health and Family Welfare"],
        ["Representative", "Directorate of Health Education"],
        ["Principal", "Chattogram Medical College"],
        ["Principal", "Army Medical College Chattogram"]
      ]],
      ["Member Secretary", [["Chief Executive Officer", "Army Medical College Chattogram"]]]
    ]
  },
  "board-of-trustees": {
    title: "Composition of the Board of Trustees",
    groups: [
      ["Chairman", [["General Waker-Uz-Zaman", "Chief of Army Staff, Bangladesh Army", "SBP, OSP, SGP, psc"]]],
      ["Vice Chairman", [["Maj Gen Md Masudur Rahman", "Adjutant General, Bangladesh Army", "ndc, psc"]]],
      ["Members", [
        ["Maj Gen Sajedur Rahman", "Military Secretary, Bangladesh Army", "ndc, psc"],
        ["Maj Gen Mir Mushfiqur Rahman", "GOC, 24 Infantry Division & Area Commander, Chattogram Area", "BSP, SUP, ndc, psc"],
        ["Maj Gen Md Mahbub-ul-Alom", "Vice Chancellor, BUP", "BSP, ndc, afwc, psc, MPhil, PhD"],
        ["Maj Gen Mohammad Yousuf", "Commandant, AFMC", "FCPS (Physical Medicine)"],
        ["Managing Director", "Army Welfare Trust", ""],
        ["Brig Gen Neelima Akhter", "Director, DMS", "SGP, MMED, MPhil, MPH"],
        ["Brig Gen Md Sajjad Hossaine", "Director, Welfare and Rehabilitation", "ndc, afwc, psc"]
      ]],
      ["Member Secretary", [["Brig Gen S M Golam Ambia (Retd)", "Director, Education Division, Army Welfare Trust", "afwc, psc"]]]
    ]
  }
};
(function () { const P = window.SITE.pages;
  P["governing-body"].segments.splice(1, 0, { type: "council", k: "governing-body" });
  P["board-of-trustees"].segments = [{ type: "council", k: "board-of-trustees" }, { type: "officialLink" }];
})();

/* College Main contacts, organogram, prospectus image (from amcc.edu.bd) */
(function () {
  const S = window.SITE, P = S.pages;
  S.keyContacts = [
    { id: "ceo", phone: "01769244504" },
    { id: "principal", phone: "01769244526" },
    { name: "Md. Arif Ullah", post: "College Secretary", phone: "01769240225", photo: "assets/images/faculty/arif-ullah.jpg" }
  ];
  S.organogram = { img: "assets/images/org/organogram.jpg", cap: "Army Medical College (for up to 100 students per batch)" };
  S.prospectusImg = "assets/images/prospectus/amcc-prospectus.jpg";
  if (P["college-main"]) P["college-main"].segments.unshift({ type: "keyContacts" });
  if (P["organogram"]) P["organogram"].segments.splice(1, 0, { type: "orgChart" });
})();

/* About: history, objectives, core values (from amcc.edu.bd/about) */
(function () {
  const S = window.SITE, P = S.pages;
  S.aboutX = {
    history: [
      ["2015", "10 January", "Inauguration", "The Honourable Prime Minister inaugurated the college at a temporary site in Combined Military Hospital (CMH) Chattogram, sanctioned by the Ministry of Health and Family Welfare."],
      ["2015", "11 January", "First classes", "Academic activities began with 60 students and 13 faculty members."],
      ["BUP", "Affiliation", "Degree from BUP", "The college is affiliated with the Bangladesh University of Professionals, which confers the MBBS degree. It is accredited by BM&DC."],
      ["2020", "January", "First graduates", "The first batch (session 2014–15) completed the MBBS programme. Since then 50 students have been admitted each year."],
      ["Today", "Khillapara", "Permanent campus", "The college has moved to its own campus at Khillapara beside the Bhatiary–Hathazari link road, with a 500-bed teaching hospital under construction."]
    ],
    objectives: [
      "Teach the medical sciences graduates need to give preventive and curative health care to the people of Bangladesh.",
      "Produce disciplined, self-motivated and dedicated doctors who show kindness, patience, compassion and devotion to duty.",
      "Build students who are physically and mentally fit, morally and ethically upright and professionally dedicated, able to serve in difficult conditions at home and abroad.",
      "Develop strong character, a sense of righteousness and a desire to serve suffering humanity.",
      "Prepare and inspire graduates to join the National Health Service and the Army Medical Corps."
    ],
    values: [
      ["shield", "Integrity", "The highest ethical and moral responsibility."],
      ["target", "Discipline", "Firm discipline in all activities."],
      ["award", "Creativity", "Creativity in every sphere of work and study."],
      ["heart", "Commitment", "Leadership in medical education and health care."]
    ]
  };
  if (P.about) P.about.segments.splice(1, 0, { type: "aboutHistory" }, { type: "aboutGoals" });
})();
