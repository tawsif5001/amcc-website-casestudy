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
