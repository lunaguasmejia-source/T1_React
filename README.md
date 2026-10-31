# 🌟 LUNA | Skincare 🌟

LUNA es una aplicación web de una tienda de skincare construida con **React**, una de las librerías de JavaScript más populares para crear interfaces de usuario. El proyecto reúne una página principal con productos y servicios, un flujo de cuentas (iniciar sesión, recuperar cuenta y crear cuenta) y una sección que consume la API de Rick and Morty como práctica. Tiene un diseño responsive, navegación del lado del cliente y una arquitectura modular, lo que lo hace fácil de mantener y de ampliar. 💆‍♀️✨

## 🚀 Características

* **Arquitectura modular:** cada parte de la aplicación es un componente independiente (Header, Main, Footer, Login, etc.), lo que facilita mantenerla y ampliarla.
* **Enrutamiento del lado del cliente:** usa React Router para navegar entre páginas sin recargar el sitio.
* **Diseño responsive:** se adapta a celulares, tablets y computadores.
* **Integración con Bootstrap:** usa Bootstrap para lograr un diseño consistente y atractivo, con una paleta propia en tonos crema, arena y terracota. 🎨
* **React Hooks:** usa `useState` y `useEffect` para manejar el estado y los efectos secundarios en componentes funcionales.
* **Consumo de API con Axios:** muestra personajes de Rick and Morty con tarjetas, paginación y búsqueda en vivo. 👽
* **Menú fijo:** el encabezado se queda visible mientras se hace scroll, con iconos en SVG.
* **Formularios con validación:** el registro verifica que la contraseña tenga al menos 8 caracteres y que coincida con su confirmación. 🔐
* **Accesibilidad y SEO:** metadescripción, punto de referencia principal (`<main>`) en cada página y texto con buen contraste. ♿

## 🛠️ Tecnologías

* **Frontend:** React, React Router, Bootstrap, CSS
* **Herramienta de compilación:** Vite
* **Consumo de API:** Axios
* **Dependencias:** react, react-dom, react-router-dom, bootstrap, axios
* **Dependencias de desarrollo:** vite, @vitejs/plugin-react, eslint

## 📦 Instalación

Para empezar con el proyecto, sigue estos pasos:

1. Clona el repositorio con `git clone https://github.com/tu-usuario/t1_react.git`
2. Entra a la carpeta con `cd t1_react`
3. Instala las dependencias con `npm install`
4. Inicia el servidor de desarrollo con `npm run dev`

## 💻 Uso

Para ejecutar la aplicación:

1. Inicia el servidor de desarrollo con `npm run dev`
2. Abre el navegador y entra a `http://localhost:5173`
3. Explora las páginas desde el menú o escribiendo la ruta directamente:

| Ruta | Página | ¿Qué hace? |
|---|---|---|
| 🏠 `/` | Inicio | Bienvenida, productos, servicios y boletín |
| 🔑 `/Login` | Iniciar sesión | Formulario de acceso |
| 📧 `/recuperar` | Recuperar cuenta | Pide solo el correo |
| 📝 `/crear-cuenta` | Crear cuenta | Registro con validación |
| 🧩 `/Props` | Props | Ejercicio de componentes y props |
| 👽 `/randm` | Rick and Morty | Personajes con paginación y búsqueda |

### 📸 Imágenes de productos

Las fotos van en `public/productos/` y se referencian en el campo `image` de cada producto. La ruta empieza con `/` y **no** lleva la palabra `public`:

```js
{ id: 1, name: 'Limpiador hidratante', price: '$28.000', image: '/productos/limpiador-hidratante.jpg' }
```

La altura de las fotos se controla con `IMAGE_HEIGHT`, al inicio de `Main.jsx`. Si una imagen no existe, se muestra un recuadro de color en su lugar.

## 📂 Estructura del proyecto

```
.
├── index.html
├── public
│   └── productos
├── src
│   ├── main.jsx
│   ├── App.jsx
│   └── features
│       └── landing
│           └── components
│               ├── Header.jsx
│               ├── Main.jsx
│               ├── Footer.jsx
│               ├── Login.jsx
│               ├── recuperar.jsx
│               ├── CrearCuenta.jsx
│               ├── Props.jsx
│               └── Rickandmorty.jsx
├── vite.config.js
├── package.json
└── README.md
```

## 🎨 Diseño

| Color | Valor | Uso |
|---|---|---|
| 🤍 Crema | `#f7f3ec` | Fondos principales |
| 🏜️ Arena | `#ece3d6` | Fondos secundarios y bordes |
| 🧡 Terracota | `#c98f7d` | Botones y acentos |
| 🖤 Tinta | `#2b2622` | Títulos y texto principal |
| 🩶 Gris cálido | `#5f554d` | Texto secundario |

Los títulos usan una fuente serif (Georgia).

## 📸 Capturas de pantalla
![Inicio](./docs/inicio.png)
![Login](./docs/login.png)
![Rick and Morty](./docs/randm.png)

## 📝 Pendientes

- [ ] 🔌 Conectar el inicio de sesión, la recuperación y el registro a un servidor (por ahora solo se simula la interfaz)
- [ ] 📄 Crear las páginas de Privacidad y Términos
- [ ] 🏷️ Hacer funcionales las categorías de productos con filtro
- [ ] ⚡ Optimizar el peso de las imágenes (formato `.webp`) para mejorar el rendimiento

## 🤝 Contribuir

Para contribuir al proyecto, sigue estos pasos:

1. Haz un fork del repositorio desde GitHub
2. Crea una rama nueva con `git checkout -b nombre-de-tu-rama`
3. Haz tus cambios y guárdalos con `git commit -m "tu-mensaje"`
4. Sube tus cambios con `git push origin nombre-de-tu-rama`
5. Abre un pull request para unir tus cambios a la rama principal

## 📝 Licencia

Este proyecto está bajo la licencia MIT.

## 📬 Contacto

Si tienes preguntas o comentarios, escríbenos a [lunaguasmejia.com](lunaguasmejia@gmail.com).

## 💖 Agradecimientos

Queremos agradecer a todas las personas que contribuyen y mantienen este proyecto. Es posible gracias a la comunidad de código abierto, y estamos agradecidos por su apoyo. 🌙