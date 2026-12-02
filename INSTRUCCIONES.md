# CultivApp: cómo probarla y publicarla

Para estudiantes y docentes hay un manual sencillo en `manual/Manual-CultivApp.pdf`.

La carpeta `app` es la aplicación completa. No necesita instalar nada: son archivos web.

## 1. Probarla ya, sin nube (modo demostración)

Con la carpeta `app` abierta en una terminal:

    python -m http.server 8080

Abre `http://localhost:8080` en el navegador (mejor en vista de celular). En la pantalla de entrada hay dos botones:
**Entrar como estudiante** (María) y **Entrar como docente** (Profe).
En este modo todo se guarda solo en ese navegador. Sirve para la sustentación si no hay internet.

Cuentas de la demostración: `profe` / `profe123` · `maria.rios`, `juan.gomez`, `ana.londono` / `finca2026`.
Las guías de la demostración son de **ejemplo**: el docente las cambia o las borra desde "Guías".

## 2. Poner la nube (Supabase), gratis

1. Crea una cuenta en https://supabase.com y un proyecto nuevo (guarda la contraseña de la base de datos).
2. **SQL Editor** → pega todo el archivo `supabase/schema.sql` → **Run**.
3. **Authentication → Sign In / Providers → Email**: apaga **Confirm email** y deja prendido **Allow new users to sign up**.
4. **Authentication → Users → Add user → Create new user**: correo `profe@cultivapp.app`, una contraseña, marca **Auto Confirm User**.
5. De nuevo en **SQL Editor**, ejecuta (cambia el nombre si quieres):

       insert into profiles (id, username, name, role)
       select id, 'profe', 'Profe Claudia', 'docente' from auth.users where email = 'profe@cultivapp.app';

6. **Project Settings → API**: copia la **Project URL** y la clave **anon public** (o *publishable*) y pégalas en `app/config.js`:

       SUPABASE_URL: 'https://xxxx.supabase.co',
       SUPABASE_ANON_KEY: 'la-clave',

   La clave anon es pública por diseño: la protección está en los permisos del paso 2.

Con eso, el docente entra con `profe` y la contraseña del paso 4, crea los estudiantes desde la app y ellos entran con el usuario y la contraseña que la app les genera.
Cada estudiante entra **una vez con internet**; después todo funciona sin señal y se sincroniza solo cuando vuelve.

Si ya habías pegado una versión anterior de `schema.sql`, ejecuta de nuevo solo las últimas 3 líneas (las de "el docente puede borrar..."): son las que dejan reiniciar y eliminar estudiantes.
Eliminar un estudiante borra su perfil, avance y dudas; su usuario deja de poder entrar.

## 3. Publicarla en GitHub Pages (ya está) o en Vercel

La app ya está publicada en https://alianzaeducacionrural.github.io/cultivapp/ : cada cambio que se sube a la rama `main` se actualiza solo.
Si prefieres Vercel:

1. Crea una cuenta en https://vercel.com.
2. **Add New → Project**: sube la carpeta `app` (o conéctala desde GitHub). Framework: **Other**. No hay comandos de construcción.
3. Vercel te da un enlace `https://algo.vercel.app`. Ese enlace es la app: se comparte por WhatsApp.
4. En el celular, abre el enlace y usa **Instalar app** (Android/Chrome) o **Compartir → Añadir a pantalla de inicio** (iPhone/Safari).

## 4. Antes de sustentar

- Entra con cada rol una vez con internet en el celular que vas a usar, y abre las guías.
- Prueba en **modo avión**: abre la app, marca tareas, haz la autoevaluación. Al volver la señal, el chip de arriba dice "Todo al día".
- Cada vez que cambies archivos de la app, cierra y vuelve a abrir una vez con internet para que se actualice.

## Qué incluye y qué no

Incluye: se ve bien en celular y en PC (el docente tiene menú lateral en pantalla grande), entrar con usuario y contraseña, guías por pasos, actividad con tareas, autoevaluación con nota, dudas al docente, panel de administración del docente (estadísticas, tabla de avance por estudiante y guía con descarga a Excel, crear/reiniciar/eliminar estudiantes, guías, dudas), funcionamiento sin internet.
Las guías reales en PDF (carpeta `guias/`) se abren desde cada guía y se pueden guardar para leer sin internet. No incluye por ahora: subir PDF nuevos desde la app (las guías se escriben en pasos cortos, estilo Escuela Nueva; los PDF se agregan a la carpeta `guias/`), fotos en la actividad, lectura en voz alta, recuperar contraseña (el docente crea una cuenta nueva).
