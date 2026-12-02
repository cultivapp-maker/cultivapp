// Configuración de CultivApp.
// Sin SUPABASE_URL y SUPABASE_ANON_KEY la app funciona en "modo demostración":
// todo se guarda solo en el celular. Con los dos datos, se sincroniza con la nube.
window.CULTIVAPP = {
  SUPABASE_URL: 'https://fsngnuevtyclzpwjpdoj.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZzbmdudWV2dHljbHpwd2pwZG9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMDI2MTEsImV4cCI6MjExMTc3ODYxMX0.LztSym_xdkLTU5FhyaN7rleJ4xJh4LY3JX1iAGIzFII', // pública por diseño: protegen las reglas de schema.sql
  EMAIL_DOMAIN: 'cultivapp.app' // los usuarios se guardan como usuario@este-dominio (nunca se envían correos)
};
