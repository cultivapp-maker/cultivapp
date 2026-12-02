// Configuración de CultivApp.
// Sin SUPABASE_URL y SUPABASE_ANON_KEY la app funciona en "modo demostración":
// todo se guarda solo en el celular. Con los dos datos, se sincroniza con la nube.
window.CULTIVAPP = {
  SUPABASE_URL: '',        // ej: https://abcdxyz.supabase.co
  SUPABASE_ANON_KEY: '',   // la clave "anon public" (o "publishable") del proyecto
  EMAIL_DOMAIN: 'cultivapp.app' // los usuarios se guardan como usuario@este-dominio (nunca se envían correos)
};
