/* About page: live counts from the database + sponsors */
(function () {
  const { db, yearOf, $, onLang, renderSponsors } = MTS;
  onLang(renderSponsors);
  db(`events?select=starts_at&is_published=eq.true&starts_at=lt.${new Date().toISOString()}`)
    .then(rows => {
      $('#statEvents').textContent = rows.length + (rows.length ? '+' : '');
      $('#statYears').textContent = new Set(rows.map(r => yearOf(r.starts_at))).size;
    })
    .catch(err => console.error(err));
})();
