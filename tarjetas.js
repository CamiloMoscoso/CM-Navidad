/**
 * Configuración de las 9 tarjetas navideñas personalizadas de Camilo.
 * - 7 tarjetas individuales personalizadas.
 * - 2 tarjetas para dos personas (abuelos maternos y abuelos paternos).
 * Todos usan un ÚNICO enlace y cada destinatario entra con su código personal único.
 */

(() => {
  window.NAVIDAD_CONFIG = {
    remitente: "Con mucho cariño, Camilo",
    anio: 2026,
    // Código privado para que Camilo vea todas las tarjetas y sus códigos
    codigoAdmin: "CAMILO",
    // Melodía predeterminada: Noche de Paz
    cancionPredeterminada: "noche-de-paz",
    // Nivel de volumen inicial regulado (0.0 a 1.0). 0.25 = suave y agradable.
    volumenPredeterminado: 0.25,
  };

  window.NAVIDAD_TARJETAS = [
    {
      id: "cynthia",
      codigo: "CYN-ESTRELLA",
      tipo: "individual",
      nombre: "Cynthia",
      relacion: "Mamá",
      badge: "Para la mejor mamá",
      cintillo: "Gracias por ser mi luz y mi hogar",
      sello: "💛",
      emblema: "✦ 💛 ✦",
      saludo: "¡Feliz Navidad, Mamá!",
      mensaje:
        "Gracias por tu amor incondicional, tu paciencia y por cuidarme siempre con tanto cariño. Qué bonito es poder celebrar esta Navidad juntos en casa. Cada paso que doy lleva tu esfuerzo y tu ejemplo, y te mereces toda la alegría y la paz del mundo.",
      posdata: "Te quiero con todo mi corazón, feliz Navidad ✨💛",
      regalo: {
        etiqueta: "🎁 Sorpresa para Mamá",
        titulo: "Vale por llevarte a comer",
        detalle:
          "Vale por llevarte a comer lo que tú quieras y elegir el lugar que más te provoque para consentirte como te mereces 💛",
      },
    },
    {
      id: "dionicio",
      codigo: "DIO-ROBLE26",
      tipo: "individual",
      nombre: "Dionicio",
      relacion: "Papá",
      badge: "Para un gran papá",
      cintillo: "Con profunda admiración y gratitud",
      sello: "⭐",
      emblema: "✦ ⭐ ✦",
      saludo: "¡Feliz Navidad, Papá!",
      mensaje:
        "Gracias por tu apoyo firme, tus consejos y todo lo que haces por mí cada día. Qué alegría poder celebrar esta Navidad juntos en casa. Eres un gran ejemplo de esfuerzo y cariño, y deseo que pases una noche increíble, tranquila y llena de buenos momentos.",
      posdata: "Un abrazo enorme, papá. ¡Feliz Navidad! 🎄⭐",
      regalo: {
        etiqueta: "🎁 Sorpresa para Papá",
        titulo: "Vale por un buen ceviche o tomar algo",
        detalle:
          "Vale por ir a disfrutar ese ceviche que tanto te gusta o salir a tomar algo los dos para relajarnos y pasarla genial ⭐",
      },
    },
    {
      id: "dayanna",
      codigo: "DAYA-CIELO26",
      tipo: "individual",
      corazones: true,
      nombre: "Dayanna",
      relacion: "Pareja",
      badge: "Para mi persona favorita 💖",
      cintillo: "Mi regalo favorito esta Navidad eres tú 😉❤️",
      sello: "❤️",
      emblema: "💖 ✦ 💖",
      saludo: "¡Feliz Navidad, Dayanna!",
      mensaje:
        "Mi amor, qué bonito es pasar otra Navidad pensándote y sabiendo lo feliz que me haces. Entre todas las luces de esta noche, ninguna brilla tanto como tú cuando sonríes. Gracias por cada abrazo, por tu cariño y por seguir robándome el corazón todos los días.",
      posdata: "Ojo, que esta Navidad vengo a cobrar todos mis besos y abrazos pendientes 😉❤️",
      regalo: {
        etiqueta: "💝 Vale exclusivo para ti",
        titulo: "Vale por una cita especial",
        detalle:
          "Vale por una salida especial a donde tú elijas + todos los besos y abrazos que quieras (sin fecha de vencimiento) 😉❤️",
      },
    },
    {
      id: "johana",
      codigo: "JOHA-PAZ26",
      tipo: "individual",
      nombre: "Sra. Johana",
      relacion: "Mamá de Dayanna (Respeto)",
      badge: "Con todo respeto y aprecio",
      cintillo: "Mis mejores deseos para usted y su hogar",
      sello: "❄",
      emblema: "✦ ❄ ✦",
      saludo: "¡Muy Feliz Navidad, Sra. Johana!",
      mensaje:
        "Estimada Sra. Johana, en esta fecha tan especial quiero expresarle mi más sincero respeto, estima y agradecimiento por su calidez y amabilidad. Le deseo de todo corazón que esta Navidad llene su hogar de paz, salud y hermosos momentos en familia, y que el nuevo año le traiga muchas bendiciones.",
      posdata: "Con mucho respeto y aprecio, le deseo unas felices fiestas ✨",
      remitente: "Con todo respeto y cariño, Camilo",
    },
    {
      id: "valeria",
      codigo: "VALE-LUZ26",
      tipo: "individual",
      nombre: "Valeria",
      relacion: "Hermana de Dayanna (Respeto)",
      badge: "Con respeto y los mejores deseos",
      cintillo: "Un saludo muy cordial en estas fiestas",
      sello: "🌟",
      emblema: "✦ 🌟 ✦",
      saludo: "¡Feliz Navidad, Valeria!",
      mensaje:
        "Estimada Valeria, quiero hacerle llegar un saludo muy cordial en esta Navidad y desearle unas fiestas llenas de alegría, paz y lindos momentos junto a su familia. Que la magia de esta noche ilumine su camino y que el próximo año esté repleto de salud, éxitos y metas cumplidas.",
      posdata: "Con mucho respeto y mis mejores deseos ✨",
      remitente: "Con respeto y aprecio, Camilo",
    },
    {
      id: "luis-alfredo",
      codigo: "LUIS-NOBLE26",
      tipo: "individual",
      nombre: "Sr. Luis Alfredo",
      relacion: "Abuelo de Dayanna (Respeto)",
      badge: "Con mucho respeto y cariño",
      cintillo: "Un abrazo grande en esta Navidad",
      sello: "⭐",
      emblema: "✦ ⭐ ✦",
      saludo: "¡Feliz Navidad, Sr. Luis Alfredo!",
      mensaje:
        "Sr. Luis Alfredo, en esta Navidad quiero desearle de todo corazón mucha salud, paz y momentos muy bonitos en familia. Admiro muchísimo el cariño, el ejemplo y todo lo que ha sido siempre para Dayanna. Que pase una noche hermosa y que el nuevo año le traiga puras bendiciones.",
      posdata: "Con todo respeto y cariño, le deseo unas muy felices fiestas ✨",
      remitente: "Con mucho cariño y respeto, Camilo",
    },
    {
      id: "maria-esther",
      codigo: "ESTHER-CALMA26",
      tipo: "individual",
      nombre: "Sra. María Esther",
      relacion: "Abuela de Dayanna (Respeto)",
      badge: "Con mucho respeto y cariño",
      cintillo: "Mis mejores deseos en esta noche especial",
      sello: "❄",
      emblema: "✦ ❄ ✦",
      saludo: "¡Feliz Navidad, Sra. María Esther!",
      mensaje:
        "Sra. María Esther, qué bonito poder desearle una muy feliz Navidad. Admiro mucho la dulzura, el amor y la dedicación con la que siempre ha cuidado y acompañado a Dayanna. Ojalá esta noche esté llena de tranquilidad, sonrisas y abrazos en casa, y que el próximo año la llene de salud y alegría.",
      posdata: "Con todo respeto y cariño, le deseo una hermosa Navidad ✨",
      remitente: "Con mucho cariño y respeto, Camilo",
    },
    {
      id: "beatriz-adelino",
      codigo: "BYA-HOGAR26",
      tipo: "pareja",
      nombre: "Beatriz y Adelino",
      relacion: "Abuelos maternos",
      badge: "Para mis queridos abuelos maternos",
      cintillo: "Dos pilares hermosos en mi vida",
      sello: "💛",
      emblema: "✦ 💛 ✦",
      saludo: "¡Feliz Navidad, Abuelitos Beatriz y Adelino!",
      mensaje:
        "Queridos abuelitos, tenerlos en mi vida es una de las bendiciones más grandes que tengo. Gracias por su cariño inmenso, sus historias, sus consejos y por ser siempre un ejemplo de unión. Que esta Navidad los abrace con mucha salud, calma y felicidad junto a toda la familia.",
      posdata: "Con todo mi amor de nieto, un abrazo enorme para los dos ✨💛",
    },
    {
      id: "alfredo-susana",
      codigo: "AYS-SOL26",
      tipo: "pareja",
      nombre: "Alfredo y Susana",
      relacion: "Abuelos paternos",
      badge: "Para mis queridos abuelos paternos",
      cintillo: "Siempre presentes en mi corazón",
      sello: "⭐",
      emblema: "✦ ⭐ ✦",
      saludo: "¡Feliz Navidad, Abuelitos Alfredo y Susana!",
      mensaje:
        "Queridos abuelitos, en esta noche estrellada quiero agradecerles por todo su amor, su ejemplo y cada momento bonito que he compartido con ustedes. Deseo de corazón que pasen una Navidad muy tranquila y feliz, y que la vida los siga colmando de salud y bendiciones juntos.",
      posdata: "Los quiero muchísimo, un abrazo doble para ambos ✨🎄",
    },
  ];
})();
