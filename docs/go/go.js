// /go/<network>/ : counts one click (network + platform, nothing personal), then opens the
// right store. Public anon key: it only allows the log_link_click function (ADR 058).
(function () {
  const slug = document.documentElement.getAttribute('data-go');
  const ua = navigator.userAgent || '';
  const platform = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document) ? 'ios'
    : /Android/i.test(ua) ? 'android' : 'other';
  const stores = {
    ios: 'https://apps.apple.com/app/id6820433050?ct=' + slug + '&mt=8',
    android: 'https://play.google.com/store/apps/details?id=com.battiste.habitquest&referrer='
      + encodeURIComponent('utm_source=' + slug + '&utm_medium=social&utm_campaign=go'),
    other: (slug.endsWith('-ja') ? '/ja/' : '/') + '?utm_source=' + slug + '&utm_medium=social&utm_campaign=go',
  };
  const target = stores[platform];
  const link = document.getElementById('go-link');
  if (link) link.href = target;
  let done = false;
  function go() { if (!done) { done = true; location.replace(target); } }
  try {
    fetch('https://aksxyaullvozlkzcegth.supabase.co/rest/v1/rpc/log_link_click', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrc3h5YXVsbHZvemxremNlZ3RoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1NDg2MjUsImV4cCI6MjA4MjEyNDYyNX0.9GfZsW1PqDnOcV2zuOaqGrt1zj76PTwss6OfFl0PVOo', Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrc3h5YXVsbHZvemxremNlZ3RoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1NDg2MjUsImV4cCI6MjA4MjEyNDYyNX0.9GfZsW1PqDnOcV2zuOaqGrt1zj76PTwss6OfFl0PVOo' },
      body: JSON.stringify({ p_slug: slug, p_platform: platform }),
    }).then(go, go);
  } catch { go(); }
  setTimeout(go, 800);
})();
