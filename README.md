# Recetario App

---

## 1. Nombre del proyecto
**Recetario App**

---

## 2. Descripción general de la aplicación
Aplicación móvil multiplataforma enfocada en la **cocina casera**, desarrollada con React Native y Expo. Permite a los usuarios organizar su propio recetario personal y consultar qué recetas propias pueden preparar según los ingredientes que tienen disponibles en casa, manteniendo sus recetas de forma privada.

---

## 3. Problema o necesidad que resuelve
Actualmente existen aplicaciones que sugieren qué cocinar con los ingredientes disponibles, pero **no son tus propias recetas** y no te dice cuales de tus propias recetas puedes preparar con lo que tienes en tu cocina. Además, muchas plataformas requieren subir o compartir tus recetas con terceros.

**Recetario App** resuelve esta necesidad ofreciendo un espacio personal y privado donde el usuario puede:
- Guardar y organizar sus propias recetas caseras sin compartirlas con terceros.
- Identificar fácilmente qué recetas de su colección de recetas personales puede cocinar con los ingredientes que tiene disponibles.

---

## 4. Integrantes del equipo y rol de cada uno
| Integrante | Rol / Responsabilidad |
| :--- | :--- |
| Carlos Emanuel Plascencia Gonzalez | Líder técnico |
| Diego Maximiliano Llamas Guerrero | Desarrollador frontend |
| Juan Pablo Ramirez Baltierra | Desarrollador backend |
| Valeria Lizzeth Perez Molgado | Desarrolladora backend |

---

## 5. Tecnologías utilizadas
- **React Native** (`0.88.1`)
- **Expo** (`~58.1.1`)
- **React** (`19.3.0`) y **React DOM** (`19.3.0`)
- **React Native Web** (`^0.21.4`)
- **React Navigation** (`@react-navigation/native` `^7.5.2`, `@react-navigation/native-stack` `^7.21.1`)
- **react-native-screens** (`~4.30.1`) y **react-native-safe-area-context** (`~5.11.1`)
- **AsyncStorage** (`@react-native-async-storage/async-storage` `2.2.0`) para persistencia local
- **Expo Image Picker** (`expo-image-picker` `~58.0.10`) para selección de imágenes desde galería o cámara
- **Expo Status Bar** (`expo-status-bar` `~58.0.5`)
- **Expo Vector Icons** (`@expo/vector-icons` `^15.0.2`)
- **ESLint** (`eslint` `^9.0.0`, `eslint-config-expo` `~58.0.4`) para análisis de código
- **JavaScript**

---

## 6. Herramienta(s) de IA utilizadas
- **Antigravity**

---

## 7. Prompts principales utilizados / Resumen de uso de la IA
- **Estructura inicial:** “Crea estas carpetas dentro de la raíz (`recetario-app/`): `src/screens/`, `src/components/`, `src/data/` y `docs/`. Crea archivos vacíos o base (placeholders) para `InicioScreen.js`, `RecetasScreen.js`, `AgregarRecetaScreen.js` y `DetalleRecetaScreen.js` dentro de `src/screens/`, para que la app compile desde el inicio y cada integrante pueda editar su archivo asignado.”
- **Interfaz frontend:** “Quiero que realices únicamente la parte del frontend del proyecto basándote en el archivo de pantallas `mi recetario.pdf`, sin incluir la navegación. Sigue las instrucciones de `Proyecto_Final_App_Tema_Libre.pdf`, basado en `practica_9_IA_Antigravity.pdf`. Es una aplicación móvil de un recetario personal creada con React Native; en la carpeta está la base del proyecto. Elimina cualquier archivo innecesario que se encuentre en el proyecto base.”
- **Navegación y pie de página:** “Borra el pie de página que está en la página principal, porque para eso está el apartado de información. Agrega la navegación: con el botón naranja de la parte inferior derecha se va a la página de creación de receta; al pulsar una receta se va a la página de detalles.”
- **Creación y almacenamiento de recetas:** “Borra las recetas actuales y las categorías, ya que las debe crear el usuario. Implementa una forma de guardar recetas adecuada para una aplicación móvil y completa la pantalla para agregarlas. Las categorías deben empezar vacías; el usuario puede escribir una nueva y luego reutilizar categorías guardadas. Una receta puede tener varias categorías. El tiempo debe aceptar únicamente números en minutos y mostrarse convertido a horas cuando corresponda.”
- **Mejoras del formulario y categorías:** “Añade una forma de agregar una imagen en el formulario. Haz que las listas desplegables de categorías en búsqueda/resultados y creación de recetas tengan scroll y se cierren al pulsar fuera. Guarda cada categoría en formato oración (primera letra mayúscula y el resto minúsculas). Convierte el campo de categorías en un buscador que filtre mientras se escribe, tanto en el formulario como en resultados. Añade un botón rojo para borrar cada categoría y pide confirmación; al borrarla, quítala de las recetas que la usan. Las categorías deben ser opcionales y, si una receta no tiene, muestra ‘sin categoria’.”
- **Edición de recetas:** “En el detalle de receta añade un botón para editar. Crea una pantalla de edición similar a la de agregar receta que permita modificar todos sus detalles e incluya un botón para borrar la receta.”
- **Instalación y ejecución:** “Instala las dependencias y ejecuta el proyecto.”
- **Información del equipo:** “Añade en la sección de información los integrantes Diego Maximiliano Llamas Guerrero, Carlos Emanuel Plascencia Gonzalez, Valeria Lizzeth Pérez Molgado y Juan Pablo Ramirez Baltierra, además del profesor Zeus Emanuel Gutierrez Cobian. No asignes roles a los integrantes.”
- **Ajustes visuales, teclado y correcciones en Expo Go:** “Necesito que realices unas correcciones: 1- Mueve un poco los botones de añadir receta y editar receta hacia arriba, aproximadamente el tamaño de la barra de botones de navegación inferior de los celulares moviles. 2- Al ser una aplicación movil, se tiene que abrir el teclado para escribir en añadir y editar receta, sin embargo al abrir el teclado puede llegar a tapar el campo donde se está escribiendo, entonces, quiero que hagas que al poner el teclado ponga un campo flotante arriba del teclado para ver lo que se escribe. 3- También hay un bug en la imagen del osito de la vista principal, donde las letras parecen hacerse hacia abajo y el oso hacia arriba, al replicar la resolución en inspeccionar no existe ese problema, este unicamente ocurre al usar expo go, intenta repararlo. 4- Cambia el nombre de Zeuz por Zeus en la seccion de información.”
- **Desplazamiento de vista con teclado:** “Modifica lo del campo flotante y en su lugar haz algo similar a WhatsApp, donde al abrir el teclado todo se mueve hacia arriba apuntando al campo en el que se va a escribir.”
- **Acceso directo y título en búsqueda:** “Quiero que modifiques el componente del buscador en la página de mis recetas, en lugar de ser un campo, este abrirá directamente la ventana de búsqueda de recetas independientemente de donde hagas click. Adicionalmente modifica el nombre en ‘resultados de búsqueda’ por ‘Buscar receta:’.”

---

## 8. Funcionalidades principales
- **Inicio (`InicioScreen.js`):** Pantalla principal con barra de búsqueda, banner de bienvenida (*"¿Qué cocino hoy?"*), listado de recetas personales guardadas, botón flotante (`+`) para crear una receta e ícono de información (`?`) que despliega el modal con los datos académicos y del equipo (`ProjectInfoModal.js`).
- **Búsqueda y filtrado de recetas (`RecetasScreen.js`):** Catálogo con búsqueda en tiempo real y filtro desplegable de categorías con buscador integrado, scroll y cierre automático al tocar fuera del menú.
- **Agregar receta (`AgregarRecetaScreen.js` y `RecipeFormScreen.js`):** Formulario para registrar recetas personales con imagen opcional desde galería o cámara (`expo-image-picker`), selector/creador de múltiples categorías opcionales en formato oración (con opción para eliminar categorías previa confirmación), ingredientes, preparación y tiempo en minutos con conversión automática a horas al mostrarse.
- **Detalle de receta (`DetalleRecetaScreen.js`):** Vista completa con imagen, duración formateada, categorías (o *"sin categoria"* cuando no tiene), ingredientes, pasos de preparación y botón flotante para editar la receta.
- **Editar y eliminar receta (`EditarRecetaScreen.js`):** Permite modificar todos los datos de una receta existente o eliminarla mediante confirmación.
- **Persistencia local (`src/storage/recipeStorage.js` y `src/context/RecipesContext.js`):** Almacenamiento local en el dispositivo con `AsyncStorage` para guardar recetas y categorías creadas por el usuario.

---

## 9. Estructura del proyecto
```text
recetario-app/
├── assets/                             # Iconos, splash e imagen del banner (bear-chef.jpg)
├── docs/                               # Diagrama de pantallas y capturas de evidencia
├── src/
│   ├── components/                     # Componentes reutilizables de interfaz
│   │   ├── CategoryDropdownModal.js    # Selector/buscador desplegable de categorías
│   │   ├── CategoryPill.js             # Etiqueta visual de categoría seleccionada
│   │   ├── ProjectInfoModal.js         # Modal con información académica y del equipo
│   │   ├── RecipeCard.js               # Tarjeta resumen de receta
│   │   ├── RecipeFormScreen.js         # Formulario compartido para crear y editar recetas
│   │   ├── ScreenContainer.js          # Contenedor base con área segura
│   │   ├── ScreenHeader.js             # Encabezado con botón de regreso
│   │   └── SearchBar.js                # Barra de búsqueda reutilizable
│   ├── context/
│   │   └── RecipesContext.js           # Estado global de recetas y categorías
│   ├── data/
│   │   └── recipes.js                  # Recurso gráfico del banner y datos del proyecto
│   ├── screens/                        # Pantallas principales de navegación
│   │   ├── InicioScreen.js
│   │   ├── RecetasScreen.js
│   │   ├── AgregarRecetaScreen.js
│   │   ├── DetalleRecetaScreen.js
│   │   └── EditarRecetaScreen.js
│   ├── storage/
│   │   └── recipeStorage.js            # Persistencia local con AsyncStorage
│   ├── theme/
│   │   └── colors.js                   # Paleta de colores, radios y sombras
│   └── utils/
│       └── recipeUtils.js              # Utilidades de formato y normalización
├── App.js                              # Configuración de navegación y proveedor de estado
├── app.json                            # Configuración de Expo
├── eslint.config.js                    # Configuración de ESLint
├── index.js                            # Punto de entrada de la aplicación
├── package.json                        # Dependencias y scripts
├── package-lock.json                   # Bloqueo de versiones de dependencias
└── README.md                           # Documentación del proyecto
```

---

## 10. Instrucciones para instalar y ejecutar

### Requisitos previos
- [Git](https://git-scm.com/) instalado
- [Node.js](https://nodejs.org/) instalado
- App **Expo Go** en tu dispositivo móvil (Android/iOS) o un emulador configurado

### Pasos
1. Clonar el repositorio y entrar a la carpeta del proyecto:
   ```bash
   git clone https://github.com/CARLOSDESTYT/Recetario-app.git
   cd Recetario-app
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo de Expo:
   ```bash
   npm start
   ```
   También puedes ejecutar directamente en una plataforma específica:
   ```bash
   npm run android   # Abrir en Android
   npm run ios       # Abrir en iOS
   npm run web       # Abrir en navegador web
   ```
4. Escanear el código QR con **Expo Go** (Android) o la cámara (iOS).

---

## 11. Capturas de pantalla o enlaces a evidencias

### Diagrama de pantallas y flujo de navegación
![Diagrama de pantallas](docs/diagrama-pantallas.jpg)

### Capturas de la aplicación
| Pantalla de Inicio | Información del proyecto |
| :---: | :---: |
| ![Pantalla de Inicio](docs/captura-inicio.jpg) | ![Información del proyecto](docs/captura-info-modal.jpg) |

| Buscar receta | Filtro por categoría |
| :---: | :---: |
| ![Buscar receta](docs/captura-buscar-receta.jpg) | ![Filtro por categoría](docs/captura-filtro-categoria.jpg) |

| Agregar receta (imagen y datos) | Agregar receta (ingredientes, pasos y tiempo) |
| :---: | :---: |
| ![Agregar receta parte 1](docs/captura-agregar-receta-1.jpg) | ![Agregar receta parte 2](docs/captura-agregar-receta-2.jpg) |

---

## 12. Enlaces del proyecto
- **Link del repositorio:** https://github.com/CARLOSDESTYT/Recetario-app
- **Link de despliegue o evidencia de ejecución:** https://drive.google.com/file/d/1jrYv6w_K9LGf8t7dkFXLuiW-ZwIXF6Rw/view?usp=sharing

---

## 13. Conclusiones del equipo

### Carlos Emanuel Plascencia Gonzalez *(Líder técnico)*
Esta actividad representó un buen ejercicio de coordinación y gestión de equipo, para sincronizar e integrar el trabajo de todos en una sola aplicación funcional. Desde mi rol como líder técnico, el proyecto me permitió consolidar la arquitectura en React Native y Expo para asegurar que la navegación, el almacenamiento local con AsyncStorage y el flujo de datos operan sin conflictos. Además, comprobar cómo la integración estratégica de herramientas de inteligencia artificial acelera significativamente los tiempos de desarrollo y resolución de problemas. Sin duda, esta dinámica de trabajo nos deja bases sólidas y una dinámica de colaboración muy eficiente para futuros desarrollos como nuestro proyecto modular.

### Diego Maximiliano Llamas Guerrero *(Desarrollador frontend)*
En conclusión esta actividad nos ayudó a organizarnos bastante bien en equipo (curiosamente mejor de lo que nos organizamos para el modular), entonces esta forma de trabajo nos ayudó bastante a ver cómo podemos aplicar el ponernos de acuerdo para trabajar como equipo de manera más efectiva. Fuera de eso, este proyecto me dio otra perspectiva sobre el desarrollo web y móvil y me hizo conocer la herramienta de Antigravity y las funcionalidades que puede llegar a tener.

### Juan Pablo Ramirez Baltierra *(Desarrollador backend)*
En conclusión puedo decir que esta actividad genuinamente nos ayudó mucho con la parte de trabajo en equipo, la coordinación y encontramos una mejor manera de trabajar, tanto de forma asincrónica como sincrónica y creo que el uso de IA también será muy útil, dándonos una mejor forma de trabajar que nos servirá en el futuro, e incluso como un apoyo a nivel personal. Adicionalmente me ayudó a entender un poco mejor cómo funcionan las aplicaciones móviles y el hecho de trabajar con react native será una gran ayuda en el futuro cercano al momento de realizar nuestro modular.

### Valeria Lizzeth Pérez Molgado *(Desarrolladora backend)*
La creación de una aplicación que recopila recetas propias de los usuarios y que las almacena de forma local es una gran ventaja a la hora de querer cocinar.

En la realización de este proyecto se evidencio la organización y aunque el desarrollo en su mayoría fue delegado a la IA se pudo implementar y poner en práctica otra forma de desarrollo de aplicaciones web que involucró tanto a los desarrolladores como el apoyo externo.

Esta colaboración realizada fue tomada desde una perspectiva de desarrollo futuro en la rama de la ingeniería informática, un ejercicio que aporta nuevas herramientas al trabajo web y que en cuestión de minutos realiza tareas de programación que llevan días o incluso semanas.

En conclusión el uso de la IA y las herramientas planteadas como React Native y Expo nos familiarizó como informáticos a una nueva perspectiva de desarrollo y creación web.
