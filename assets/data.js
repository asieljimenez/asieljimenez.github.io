/* ===== EDITA AQUÍ TUS DATOS. Todo el sitio se genera desde este archivo. ===== */
window.PORTAFOLIO = {
  nombre: 'Asiel Jiménez',
  roles: ['Diseñador web', 'Desarrollador web', 'Ingeniero en sistemas', 'Creador de apps'],
  intro: 'Diseño y construyo sitios web, aplicaciones móviles y aplicaciones de escritorio con alma de videojuego.',
  sobreMi: 'Escribe aquí tu historia: quién eres, qué te apasiona y cómo trabajas. Me encargo de que cada proyecto se vea increíble y se sienta como jugar.',
  foto: 'assets/img/asiel.jpg',
  cv: '#',
  estudios: [
    { t: 'Técnico en programación', l: 'Institución', a: '20XX' },
    { t: 'Ingeniería en Sistemas Computacionales', l: 'Universidad', a: '20XX' },
    { t: 'Certificación en servicios en la nube', l: 'Google', a: '20XX' }
  ],
  plataformas: [
    { n: 'Sitios web', i: 'globe', d: 'Landing pages, tiendas, catálogos y plataformas a medida.' },
    { n: 'Apps móviles', i: 'phone', d: 'Apps para Android e iOS, también con Capacitor.' },
    { n: 'Apps de escritorio', i: 'desktop', d: 'Programas para Windows, macOS y Linux.' }
  ],
  servicios: [
    { n: 'Diseño web y UI', i: 'palette', d: 'Interfaces con identidad, animaciones y atención al detalle.' },
    { n: 'Desarrollo web', i: 'bolt', d: 'Sitios rápidos, responsivos y fáciles de mantener.' },
    { n: 'Apps móviles', i: 'phone', d: 'Convierto tu sitio o idea en una app instalable.' },
    { n: 'Apps de escritorio', i: 'desktop', d: 'Herramientas y juegos de escritorio con Electron.' },
    { n: 'Nube', i: 'cloud', d: 'Despliegue y servicios en la nube de Google.' },
    { n: 'Branding', i: 'sparkle', d: 'Logotipos, ilustración y retoque de imagen.' }
  ],
  /* [nombre, color, (texto opcional del icono)] — "sugerida" = la agregué yo, quítala si no aplica */
  herramientas: [
    { n: 'Lenguajes', i: [['HTML', '#e8552b'], ['CSS', '#2d8ae6'], ['JavaScript', '#f2c200', 'JS'], ['Python', '#3b78b0', 'PY'], ['PHP', '#7a86b8'], ['SQL', '#0f7f9f']] },
    { n: 'Librerías y frameworks', i: [['jQuery', '#0868ac'], ['Three.js', '#222222', '3JS'], ['Bootstrap', '#7a3fd6', 'BS'], ['Julieta', '#e0428b', 'JU'], ['Tailwind', '#19b2c7', 'TW'], ['React', '#25a6c9', 'RE'], ['Driver.js', '#f06a2b', 'DR'], ['AOS', '#34b36b']] },
    { n: 'Diseño', i: [['Photoshop', '#1a82d9', 'PS'], ['Illustrator', '#ee8a00', 'AI'], ['Lumina', '#f0568a', 'LU'], ['Figma', '#a259ff', 'FG']] },
    { n: 'Editores e IDE', i: [['Nébula', '#6a3fe0', 'NB'], ['Visual Studio Code', '#1f7acb', 'VSC'], ['Android Studio', '#3ba85a', 'AS']] },
    { n: 'Gestores y control de versiones', i: [['npm', '#cb3837'], ['Composer', '#8a5a36', 'CO'], ['Homebrew', '#e0a010', 'HB'], ['Git', '#e8532b'], ['GitHub', '#222222', 'GH']] },
    { n: 'Móvil, escritorio y nube', i: [['Capacitor', '#2f86f6', 'CAP'], ['Electron', '#3b9fb8', 'EL'], ['Node.js', '#5fa04e', 'NO'], ['Firebase', '#f5a300', 'FB'], ['Google Cloud', '#4285f4', 'GC'], ['WordPress', '#2b6fa6', 'WP']] }
  ],
  /* tipo: web | movil | escritorio */
  proyectos: [
    { t: 'Tendencia Interior', tipo: 'web', d: 'Comercialización de pisos, recubrimientos y acabados de alta gama para proyectos residenciales y comerciales, con soluciones para diseño de interiores y arquitectura.', img: '/assets/img/tendenciainterior.webp', tags: ['HTML', 'CSS', 'JS', 'JSON', 'WORDPRESS', 'PHP'], demo: 'https://tendenciainterior.com/', code: '#' },
    { t: 'Muebles Troncoso', tipo: 'web', d: 'Tienda en línea especializada en la venta de muebles para el hogar, con soluciones para recámaras, salas, comedores y decoración.', img: '/assets/img/mueblestroncoso.webp', tags: ['HTML', 'CSS', 'JS', 'JSON', 'LIQUID', 'SHOPIFY'], demo: 'https://www.mueblestroncoso.com.mx/', code: '#' },
    { t: 'Revista Cosas', tipo: 'web', d: 'Revista digital especializada en actualidad, entretenimiento, moda, cultura, estilo de vida, gastronomía y tendencias.', img: '/assets/img/cosas.webp', tags: ['HTML', 'CSS', 'JS', 'JSON', 'WORDPRESS', 'PHP'], demo: 'https://revistacosas.mx/', code: '#' },
    { t: 'Maderas Outlet', tipo: 'web', d: 'Tienda especializada en la venta de pisos laminados, vinílicos, madera natural y porcelanatos, con catálogos digitales, galerías y promociones. Maderas Outlet', img: '/assets/img/maderasoutlet.webp', tags: ['HTML', 'CSS', 'JS', 'JSON', 'WORDPRESS', 'PHP'], demo: 'https://www.maderasoutlet.mx/', code: '#' },
    { t: 'XandA Dev', tipo: 'web', d: 'Empresa de tecnología digital con un ecosistema de herramientas gratuitas para diseñadores y desarrolladores.', img: '/assets/img/xandadev.webp', tags: ['HTML', 'CSS', 'JS'], demo: '#', code: '#' },
    { t: 'XandA Juegos', tipo: 'web', d: 'Empresa de videojuegos que reúne una colección de videojuegos para disfrutar directamente desde el celular.', img: '/assets/img/xandajuegos.webp', tags: ['HTML', 'CSS', 'JS'], demo: 'https://xandajuegos.github.io/', code: '#' },
    { t: 'Lg-Display', tipo: 'web', d: 'Diseño y fabricación de displays, exhibidores y soluciones publicitarias personalizadas con materiales sostenibles.', img: '/assets/img/lg.webp', tags: ['HTML', 'CSS', 'JS'], demo: 'https://lg-display.com/#', code: '#' },
    { t: 'Beute Bath', tipo: 'web', d: 'Diseño y comercialización de grifería y accesorios para baño, con propuestas que combinan elegancia, innovación y funcionalidad.', img: '/assets/img/beute.webp', tags: ['HTML', 'CSS', 'JS', 'JSON'], demo: '#', code: '#' },
    { t: 'Nebula', tipo: 'escritorio', d: 'IDE de desarrollo web que integra editor de código, plantillas, terminal, herramientas de diseño responsivo y detección de errores en un solo entorno.', img: '/assets/img/nebula.webp', tags: ['ELECTRON', 'HTML', 'CSS', 'JS'], demo: 'https://nebulaide.github.io/', code: '#' },
    { t: 'Casi Perfecto', tipo: 'movil', d: 'Videojuego móvil de habilidad y precisión en el que deberás construir torres perfectas sin derrumbarlas.', img: '/assets/img/casiperfecto.jpeg', tags: ['CAPACITOR', 'HTML', 'CSS', 'JS', 'JSON', 'THREE.JS'], demo: 'https://play.google.com/store/apps/details?id=com.asieljimenez.casiperfecto', code: '#' },
    { t: 'Casino Fortuna', tipo: 'movil', d: 'Videojuego móvil de casino que combina una amplia variedad de juegos y personajes únicos, que compiten para posicionarse como el mejor del mundo.', img: '/assets/img/casinofortuna.webp', tags: ['CAPACITOR', 'HTML', 'CSS', 'JS', 'JSON', 'THREE.JS'], demo: '#', code: '#' },
    { t: 'Sonora', tipo: 'movil', d: 'Aplicación móvil de reproducción musical que ofrece un sin fin de herramientas para personalizar tú música', img: '/assets/img/sonora.webp', tags: ['CAPACITOR', 'HTML', 'CSS', 'JS'], demo: '#', code: '#' },
    { t: 'Cumbre 200', tipo: 'web', d: 'El evento más importante a nivel nacional sobre las 200 mujeres más importantes e influyentes de México', img: '/assets/img/cumbre200.webp', tags: ['HTML', 'CSS', 'JS'], demo: 'https://mundoejecutivo.com.mx/cumbre200-2024/', code: '#' }
  ],
  contacto: {
    correo: 'ingenieroasielj@gmail.com',
    redes: [{ n: 'GitHub', u: '#' }, { n: 'LinkedIn', u: '#' }, { n: 'Instagram', u: '#' }, { n: 'WhatsApp', u: 'https://wa.me/525536980694' }, { n: 'Correo', u: 'mailto:ingenieroasielj@gmail.com' }]
  }
};
