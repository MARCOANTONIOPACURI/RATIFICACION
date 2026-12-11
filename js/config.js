/* =====================================================
   CONFIGURACIÓN — cambie aquí lo que necesite
   ===================================================== */
const CONFIG = {
  COLEGIO: 'COLEGIO LEONCIO PRADO',
  CIUDAD: 'Arequipa',
  DIRECTOR: 'MARIO EDUARDO PACURI CARBAJAL',
  ANIO_ACTUAL: 2026,
  ANIO_RATIFICA: 2027,
  FECHA_LIMITE: '15 de diciembre',

  // WhatsApp del colegio: 937 048 230
  WHATSAPP_MOSTRAR: '937048230',
  WHATSAPP_LINK: '51937048230',   // 51 = código de Perú + número, sin espacios

  MAX_ESTUDIANTES: 6,

  GRADOS: [
    'Inicial 3 años', 'Inicial 4 años', 'Inicial 5 años',
    '1° Primaria', '2° Primaria', '3° Primaria', '4° Primaria', '5° Primaria', '6° Primaria',
    '1° Secundaria', '2° Secundaria', '3° Secundaria', '4° Secundaria', '5° Secundaria'
  ],

  // OPCIONAL: pegue aquí la URL de la aplicación web de Google Apps Script
  // (carpeta "google-sheets-opcional") para que cada constancia se guarde también en una hoja de Google.
  // Déjelo vacío ('') si no lo necesita.
  WEBHOOK_URL: ''
};
