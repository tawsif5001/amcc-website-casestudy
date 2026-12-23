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
