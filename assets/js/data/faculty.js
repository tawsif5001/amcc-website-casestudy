/* AMCC — department faculty (names, designations and photos as published on amcc.edu.bd department pages).
   Merged into SITE.people: an existing person with the same name gets the department, photo and designation. */
(function () {
  const S = window.SITE;
  const list = [
  {"id": "sanjoy-kumar-chakraborty", "name": "Sanjoy Kumar Chakraborty", "post": "Professor & Head", "dept": "anatomy", "exp": "Gross Anatomy, Clinical Anatomy, Neuroanatomy, Histology, Embryology, Genetics", "photo": "assets/images/faculty/sanjoy-kumar-chakraborty.jpg"},
  {"id": "kanta-sree-dutta", "name": "Kanta Sree Dutta", "post": "Assistant Professor", "dept": "anatomy", "exp": "Gross Anatomy, Clinical Anatomy, Histology", "photo": "assets/images/faculty/kanta-sree-dutta.jpg"},
  {"id": "banany-roy", "name": "Banany Roy", "post": "Lecturer", "dept": "anatomy", "exp": "Histology", "photo": "assets/images/faculty/banany-roy.jpg"},
  {"id": "hasnat-jahan", "name": "Hasnat Jahan", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/hasnat-jahan.jpg"},
  {"id": "md-sajid-hossain", "name": "Md. Sajid Hossain", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/md-sajid-hossain.jpg"},
  {"id": "sadia-jamir", "name": "Sadia Jamir", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/sadia-jamir.jpg"},
  {"id": "mohammad-motahar-hossen", "name": "Mohammad Motahar Hossen", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/mohammad-motahar-hossen.jpg"},
  {"id": "nafiz-khan", "name": "Nafiz Khan", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/nafiz-khan.jpg"},
  {"id": "saharukh-hossan", "name": "Saharukh Hossan", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/saharukh-hossan.jpg"},
  {"id": "suraiya-yasmin", "name": "Suraiya Yasmin", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/suraiya-yasmin.jpg"},
  {"id": "debjani-chakraborty", "name": "Debjani Chakraborty", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/debjani-chakraborty.jpg"},
  {"id": "sanjida-haque", "name": "Sanjida Haque", "post": "Lecturer", "dept": "anatomy", "exp": "Gross Anatomy", "photo": "assets/images/faculty/sanjida-haque.jpg"},
  {"id": "s-m-suhrawardy", "name": "S.M. Suhrawardy", "post": "Professor & Head", "dept": "physiology", "exp": "Physiology", "photo": "assets/images/faculty/s-m-suhrawardy.jpg"},
  {"id": "halima-sadia", "name": "Halima Sadia", "post": "Assistant Professor", "dept": "physiology", "exp": "Physiology", "photo": "assets/images/faculty/halima-sadia.jpg"},
  {"id": "anwar-jahan-jessie", "name": "Anwar Jahan Jessie", "post": "Lecturer", "dept": "physiology", "exp": "Physiology", "photo": "assets/images/faculty/anwar-jahan-jessie.jpg"},
  {"id": "durjoy-chowdhury", "name": "Durjoy Chowdhury", "post": "Lecturer", "dept": "physiology", "exp": "Physiology", "photo": "assets/images/faculty/durjoy-chowdhury.jpg"},
  {"id": "muhammad-omeo", "name": "Muhammad Omeo", "post": "Lecturer", "dept": "physiology", "exp": "Physiology", "photo": "assets/images/faculty/muhammad-omeo.jpg"},
  {"id": "rubiyat-iffat-ruponti", "name": "Rubiyat Iffat Ruponti", "post": "Lecturer", "dept": "physiology", "exp": "Physiology", "photo": "assets/images/faculty/rubiyat-iffat-ruponti.jpg"},
  {"id": "saifun-nahar-faiz", "name": "Saifun Nahar Faiz", "post": "Professor (CC)", "dept": "biochemistry", "exp": "Medical Biochemistry", "photo": "assets/images/faculty/saifun-nahar-faiz.jpg"},
  {"id": "prasun-barua", "name": "Prasun Barua", "post": "Associate Professor", "dept": "biochemistry", "exp": "Medical Biochemistry", "photo": "assets/images/faculty/prasun-barua.jpg"},
  {"id": "tajnin-surat", "name": "Tajnin Surat", "post": "Lecturer", "dept": "biochemistry", "exp": "Medical Biochemistry", "photo": "assets/images/faculty/tajnin-surat.jpg"},
  {"id": "farhana-yesmin", "name": "Farhana Yesmin", "post": "Lecturer", "dept": "biochemistry", "exp": "Medical Biochemistry", "photo": "assets/images/faculty/farhana-yesmin.jpg"},
  {"id": "ikram-ullah-khan", "name": "Ikram Ullah Khan", "post": "Associate Professor & Head", "dept": "pharmacology", "exp": "Pharmacology", "photo": "assets/images/faculty/ikram-ullah-khan.jpg"},
  {"id": "jannatul-ferdoush", "name": "Jannatul Ferdoush", "post": "Associate Professor (Part Time)", "dept": "pharmacology", "exp": "Pharmacology", "photo": "assets/images/faculty/jannatul-ferdoush.jpg"},
  {"id": "munstasir-uddin", "name": "Munstasir Uddin", "post": "Lecturer", "dept": "pharmacology", "exp": "Pharmacology", "photo": "assets/images/faculty/munstasir-uddin.jpg"},
  {"id": "ahmad-sadek", "name": "Ahmad Sadek", "post": "Associate Professor & Head", "dept": "forensic-medicine", "exp": "Forensic Medicine", "photo": "assets/images/faculty/ahmad-sadek.jpg"},
  {"id": "rakhika-rafique", "name": "Rakhika Rafique", "post": "Lecturer", "dept": "forensic-medicine", "exp": "Forensic Medicine", "photo": "assets/images/faculty/rakhika-rafique.jpg"},
  {"id": "shahanaj-sultana", "name": "Shahanaj Sultana", "post": "Lecturer", "dept": "forensic-medicine", "exp": "Forensic Medicine", "photo": "assets/images/faculty/shahanaj-sultana.jpg"}
  ];
  const norm = s => s.toLowerCase().replace(/^(prof\s+)?dr\.?\s*/, '').replace(/[^a-z]/g, '');
  list.forEach((f, i) => {
    const key = norm(f.name);
    let p = S.people.find(q => { const n = norm(q.name); return n === key || n.endsWith(key) || key.endsWith(n); });
    if (!p) {
      p = { id: f.id, group: ['faculty'], rank: 'Dr', name: f.name, post: f.post, quals: '', dept: f.dept, photo: '', highlights: [], pubs: [] };
      S.people.push(p);
    }
    p.dept = f.dept;
    if (!p.photo || (Array.isArray(p.photo) && !p.photo.length)) p.photo = f.photo;
    if (!(p.group || []).includes('faculty')) p.group = (p.group || []).concat('faculty');
    p.fpost = f.post;
    p.exp = f.exp;
    p.forder = i;
    if (!p.about) p.about = f.post + ', Department of ' + ((S.pages[f.dept] || {}).title || f.dept) + ', Army Medical College Chattogram.' + (f.exp ? ' Areas of expertise: ' + f.exp + '.' : '');
  });
})();
