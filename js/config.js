/* 1KM site settings. The publishable key is safe to be public: the database only lets visitors add a sign-up,
   and only the admin emails can read them (row-level security). */
window.KM = {
  url: 'https://cqgbioqqjtkykrbxsfue.supabase.co',
  key: 'sb_publishable_TRg6M6uYFzfLCuQgTbdgjg_Hn7xWI5D',
  adminEmails: ['amirlan.gerelchuluun@gmail.com', 'emujinariunbold72@gmail.com'],
  formUrl: 'https://1km-tomyo.github.io/',
};
window.KM.db = window.supabase && window.supabase.createClient ? window.supabase.createClient(window.KM.url, window.KM.key) : null;
