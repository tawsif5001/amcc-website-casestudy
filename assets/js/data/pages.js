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
