export const CONTACT_CONFIG = {
  whatsapp: {
    number: '59168181644', // Número oficial proporcionado por el usuario
    countryCode: '591',
    fullNumber: '59168181644',
    messageTemplates: {
      packageInquiry: (packageName) => 
        `¡Hola MTB! 💚 Quiero añadir el paquete *"${packageName}"* a mi carrito de aventuras. ¿Podrían darme más información?`,
      general: '¡Hola MTB! 💚 Quisiera obtener información sobre sus tours y paquetes de aventura.'
    }
  },
  social: {
    facebook: 'https://www.facebook.com/share/1E1Gdz81d1/',
    instagram: 'https://www.instagram.com/travelbol_maniatic?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
    tiktok: 'https://www.tiktok.com/@travelbolmaniatic'
  }
};
