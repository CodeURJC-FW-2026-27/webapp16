# webapp16
# Bull and Pear

## Integrantes del equipo

* **Ismael Sakhisada García**
  * **Correo URJC:** i.sakhisada.2025@alumnos.urjc.es
  * **GitHub:** [@Sakhii-007](https://github.com/Sakhii-007)

* **Diego Fernández Martín**
  * **Correo URJC:** d.fernandezma.2025@alumnos.urjc.es
  * **GitHub:** [@Diego-Fdzz](https://github.com/Diego-Fdzz)

* **Sergio Fernández González**
  * **Correo URJC:** s.fernandezgo.2025@alumnos.urjc.es
  * **GitHub:** [@SergioFernandezURJC](https://github.com/SergioFernandezURJC)

* **Alejandro Delgado Merino**
  * **Correo URJC:** a.delgadom.2025@alumnos.urjc.es
  * **GitHub:** [@laalooo](https://github.com/laalooo)
   ## Funcionalidad

### Entidades
* **Entidad Principal:**
   * Representa los productos textiles comercializados en la plataforma.
  * **Atributos:**
    * `Nombre` (Texto)
    * `Descripción` (Texto largo)
    * `Precio` (Número decimal)
    * `Género` (Selección: Hombre, Mujer, Unisex)
    * `Tipo de producto` (Selección: Camiseta, Pantalón, Chaqueta, etc.)
    * `Color` (Texto / Selección)
    * `Talla` (Selección: XS, S, M, L, XL)
    * 
* **Entidad Secundaria:** `Reseña`
  * Relacionada con cada producto para complementar la información del artículo.
  * **Atributos (Reseñas):**
    * `Autor` (Texto)
    * `Puntuación` (Número del 1 al 5)
    * `Comentario` (Texto)
    * `Fecha` (Fecha)
 
   
      
      ### Imágenes

* Cada producto de ropa de la entidad principal tendrá asociada al menos una imagen junto con su descripción.

### Filtrado

* **Filtrado múltiple:** Formulario de filtrado avanzado que permitirá organizar y encontrar productos según:
  * Género
  * Tipo de producto
  * Color
  * Rango de precio



  ## Práctica 1
  ### Imágenes de las páginas
  * **Página principal**: ![Captura de pantalla de página principal](/Capturas%20de%20pantalla%20practica%201/Captura%20de%20pantalla%202026-10-14%20115618.png) ![Captura de pantalla de página principal](/Capturas%20de%20pantalla%20practica%201/Captura%20de%20pantalla%202026-10-14%20115633.png)

* **Página de detalle**: ![Captura de pantalla de página detalle](/Capturas%20de%20pantalla%20practica%201/Captura%20de%20pantalla%202026-10-14%20115653.png) ![Captura de pantalla de página detalle](/Capturas%20de%20pantalla%20practica%201/Captura%20de%20pantalla%202026-10-14%20115703.png)

* **Página de nuevo elemento**: ![Captura de pantalla de página nuevo elemento](/Capturas%20de%20pantalla%20practica%201/Captura%20de%20pantalla%202026-10-14%20115804.png) ![Captura de pantalla de página nuevo elemento](/Capturas%20de%20pantalla%20practica%201/Captura%20de%20pantalla%202026-10-14%20115810.png)


### Participaciones
* **Ismael:**
* He participado en la creación de la página principal y edición de la misma, modificando el grid dependiendo del tamaño de la pantalla. También he añadido la página de nuevo elemento em bruto para después corregir errores. Además de añadir la mayoria de imágenes

* Cinco commits más importantes

1. [Modificacion grid y cambios de estilo en la pagina principal](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/ae25bc52b41a0e307c764525b3076abac77bb8d8)
2. [Creación página nuevo elemento](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/71d3f1b17328c685f91d679d57e7d84512635a8e)
3. [Adición de colores en style.css](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/b053ff84a1588810f0e4130615d23d1138d24e0f)
4. [Eliminación de código sobrante del boostrap](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/984201bec7fd6b50f68b568bf2303faf08799b96)
5. [Corrección página nuevo elemento](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/6ba4cfaf3b8b497f81ed2f42d19afd639672aec4)

* ficheros en los que participo

1. [index.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/index.html)
2. [nuevo_elemento.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/nuevo_elemento.html)
3. [página_detalle.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/p%C3%A1gina_detalle.html)
4. [product-detail.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/css/product-detail.css)
5. [styles.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/css/styles.css)


* **Alejandro:**
* He participado en la creación de la página de detalle del producto y sus estilos CSS. También he completado el formulario de creación añadiendo desplegables para el tipo de producto y el género, un selector de imagen, un campo numérico para el precio y casillas para elegir varias tallas. Además, he corregido faltas de ortografía, traducido comentarios al inglés y actualizado los enlaces del catálogo para que apunten a la página de detalle.

* Cinco commits más importantes 

1. [Crear la página de detalle y sus estilos CSS](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/99ad789ce5880c83ec6de69971de7339e1ec0f1e)
2. [Mejorar los campos de precio y tallas](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/d85b65a454561c5487e22dbd735472c8152dc9d8)
3. [Añadir el selector de imagen](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/6ae89f2871aa638c96a20234ffb54be8d9df4dae)
4. [Añadir la selección de género](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/acceec269e04503ee1463067eb26466cda395170)
5. [Añadir el desplegable de tipo de producto](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/6b017b11a829d8ecb59e07bdd9ee11c2a80c699f)

* ficheros en los que participo

1. [index.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/index.html)
2. [nuevo_elemento.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/nuevo_elemento.html)
3. [página_detalle.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/p%C3%A1gina_detalle.html)
4. [product-detail.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/css/product-detail.css)
5. [styles.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/css/styles.css)


* **Sergio:**
* He participado en la pagina de detalle del producto y estilos, haciendo un diseño interactivo en las reseñas en las puntuaciones y fechas, también añadiendo perfiles en las reseñas para que sean usuarios los que las cuelguen y en la página principal he hecho que todos los botones de ver detalles funcionen redirigiendonos al producto de vaquero en detalle.
En la página de nuevo elemento he alineado las etiquetas y añadido márgenes.

* cinco commits
1. [Fechas en reseña realistas con un rango desde 2018-2030 en año](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/f6d4f5fe911e36f4ac6d00cdb3f05c998a95b0e3) 
2. [rediseño de review, puntuacion interactiva y reseña con contador de caracteres](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/41d1c68f708c86f2974e52f01a4669673bb16e83)
3. [fotos de perfil en las reseñas (pfp por defecto con iniciales)](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/ccb97bd2f43706678416aa1bb1bba5a9e50ec3d1)
4. [correcion de la pagina de detalles de sergio y alejandro](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/e9c9c408e08ac20e28d188d90af23795431016a2)
5. [cambio autor x usuario pagina detalle](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/156246f1dbe8d8f3b7c9047ccb8fc8b44ea01f87)

* ficheros en los que participo

1. [index.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/index.html)
2. [nuevo_elemento.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/nuevo_elemento.html)
3. [página_detalle.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/p%C3%A1gina_detalle.html)
4. [product-detail.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/css/product-detail.css)


* **Diego:**
* He colaborado en la elaboración de la pagina principal, lo cual implica adición de imágenes de los productos y modificación en cada producto (información, precio, etc.). Por otro lado, he modificado la estética (colores y tamaños) del nav, header y footer. Tambien,he sustituido el contenido predeterminado por el que encaja con nuestro tema. He reestructurado el formulario y he modificado totalmente la estética para que concordase mejor con la estética general de la página.

* cinco commits 

1. [Modificación del formulario (reestructuración y estética)](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/6d6734d902f5f3af8afeee2ad10279726c742346)
2. [Adición de imágenes](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/994a479c5cb230ca33b60bfded0f3c8a35ce7ec3)
3. [Modificaciones del nav](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/50bdd45130184a70febdf77566d35ef880ade39b)
4. [Modificación del footer](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/994a479c5cb230ca33b60bfded0f3c8a35ce7ec3)
5. [Modificación header](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/857653f37204fbafca3af464298e638b96a0ca31)


* ficheros en los que participo

1. [index.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/index.html)
2. [styles.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/css/styles.css)
3. [página_detalle.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/p%C3%A1gina_detalle.html)
4. [product-detail.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/css/product-detail.css)
5. [nuevo_elemento.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/startbootstrap-shop-homepage-gh-pages/nuevo_elemento.html)

## Práctica 2

### Instrucciones de ejecución

#### Requisitos y versiones utilizadas

La aplicación se ha probado con:

- Node.js 26.13.1.
- npm 11.20.0.
- MongoDB Community Server 9.0.4.

Estas son las versiones utilizadas durante el desarrollo. 

Las dependencias del proyecto se declaran en `package.json` y sus versiones
resueltas se registran en `package-lock.json`. Se instalan con `npm install`.

MongoDB Community Server es el servidor de base de datos. El paquete
`mongodb` de Node.js es la librería que permite conectarse a él.
Son componentes distintos y sus números de versión no tienen que coincidir.

También es necesario tener Git instalado.

#### Descargar el proyecto

```bash
git clone https://github.com/CodeURJC-FW-2026-27/webapp16.git
cd webapp16
```

#### Instalar las dependencias

Desde la carpeta raíz del proyecto:

```bash
npm install
```

#### Iniciar MongoDB

El servicio de MongoDB debe estar iniciado antes de ejecutar la aplicación.
La conexión está configurada en `src/database.js` con esta dirección:

```text
mongodb://localhost:27017
```

La base de datos utilizada se llama `bull-and-pear`.

#### Ejecutar la aplicación

Desde la carpeta raíz del proyecto:

```bash
npm start
```

Mantener la terminal abierta y acceder desde el navegador a:

```text
http://localhost:3000/
```

Al iniciar, la aplicación copia las imágenes de ejemplo desde `data/images/`
a `uploads/`. Si la colección de productos está vacía, carga los nueve
productos de ejemplo y sus reseñas desde `data/products.json`.

Los productos y las reseñas se guardan en MongoDB y permanecen después de
reiniciar la aplicación. Las imágenes subidas se guardan en `uploads/`.

Las carpetas `node_modules/` y `uploads/` no se incluyen en el repositorio:
se generan durante la instalación y la ejecución de la aplicación.

#### Detener la aplicación

Pulsar `Ctrl + C` en la terminal donde se está ejecutando el servidor.

### Descripción de los archivos

#### Código del servidor (`src/`)

 Archivo  Función 

 `src/app.js`  Configura Express, el motor de plantillas Mustache y las carpetas públicas. Conecta con MongoDB, ejecuta la carga inicial e inicia el servidor en el puerto 3000. 
 `src/database.js`  Gestiona la conexión con MongoDB y las operaciones de productos y reseñas. Incluye las consultas de búsqueda, filtrado y paginación, y la comprobación de nombres de productos duplicados. 
 `src/router.js`  Define las rutas de la aplicación. Recibe los formularios, llama a las operaciones de la base de datos y renderiza las vistas de catálogo, detalle, creación, edición y mensajes. También valida las reseñas y gestiona la eliminación de imágenes de productos. 
 `src/load_data.js`  Copia las imágenes de ejemplo desde `data/images/` a `uploads/` en cada arranque. Si la colección de productos está vacía, carga los productos y sus reseñas desde `data/products.json`, convirtiendo los identificadores de las reseñas a `ObjectId`. 
 `src/product-validation.js`  Comprueba los datos de productos en el servidor: nombre obligatorio, único y con mayúscula inicial; precio válido; género, tipo y tallas admitidos; color y materiales obligatorios; y longitud de la descripción. 
 `src/upload.js`  Configura Multer para guardar las imágenes en `uploads/`. Crea la carpeta si no existe, comprueba el tipo de archivo declarado y limita su tamaño a 5 MB. 

#### Vistas Mustache (`views/`)

 Archivo  Función 

 `views/index.html`  Muestra el catálogo dinámico de productos, los resultados de búsqueda y filtrado y los enlaces de paginación. 
 `views/detail.html`  Muestra los atributos y la imagen de un producto, sus botones de edición y borrado, las reseñas asociadas y el formulario para crear una reseña. 
 `views/form.html`  Formulario compartido para crear y editar productos. Al editar, muestra los datos actuales y permite conservar la imagen existente. 
 `views/edit_review.html`  Página de edición de una reseña. Utiliza el formulario parcial de reseñas con los datos actuales. 
 `views/message.html`  Vista común para mostrar las confirmaciones y los errores de las operaciones, con un enlace para continuar o volver al formulario correspondiente. 

#### Plantillas parciales (`views/partials/`)

 Archivo  Función 

 `views/partials/header.html`  Contiene la estructura inicial del HTML, los enlaces a los estilos, la cabecera y la navegación compartidas, con buscador, categorías y acceso a la creación de productos. 
 `views/partials/footer.html`  Contiene el pie de página común, los enlaces a los scripts y el cierre del documento HTML. 
 `views/partials/review_form.html`  Formulario reutilizado para crear y editar reseñas. Recoge usuario, fecha, puntuación y comentario; adapta el título, la ruta de envío y los botones según la operación. 


### Participación de los integrantes

* **Sergio:**
* He participado en la catalogación,paginación,buscador y categorias,implementando en database.js y router.js las consultas a MongoDB con paginación (skip/limit de 6 en 6), búsqueda por nombre ($regex) y filtrado por categoría (Unisex, Hombre, Mujer).
También he adaptado views/index.html a Mustache (bucles {{#products}} y utilizado y adaptado con partials el index,controles de paginación, barra de búsqueda y enlaces de categorías).También cambié los checkbox de las tallas por botones.

* cinco commits
1. [creo el router.js](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/453bfc30be5552de9948f917f4d6076a2102d8e0) 
2. [adapto app.js a router](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/987e84761191d70b2a62e977345078cdc25f94a5)
3. [cambio database para el catalogo](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/47e15c1785d1f0097450ad1666e805e59aff0651)
4. [cambio los html(partials) y corrijo router,js](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/0e1c744c4f08e0adfe2c07fa17f7890743943878)
5. [correccion buscador filtro](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/37f1864195cf66b3665bb301bce8e78a3dd7e122)

* ficheros en los que participo

1. [database.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/database.js)
2. [router.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/router.js)
3. [app.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/app.js)
4. [product-detail.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/css/product-detail.css)
5. [product-form.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/css/product-form.css)
6. [index.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/index.html)
7. [header.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/partials/header.html)
8. [footer.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/partials/footer.html)


#### Alejandro Delgado Merino

He implementado la creación, edición y borrado de productos, junto con la subida de imágenes mediante Multer a la carpeta `uploads/`. He creado las validaciones del servidor para comprobar el nombre único y su primera letra en mayúscula, los campos obligatorios, el rango y formato del precio, las categorías, las tallas y la longitud de la descripción. He preparado `views/form.html` para reutilizarlo al crear y editar, cargando los datos actuales y conservando la imagen si no se selecciona otra. También he añadido los botones de edición y borrado en la ficha, la eliminación de las imágenes sustituidas o de productos borrados y el uso de la vista común de mensajes para mostrar las confirmaciones y los errores. He comprobado estas operaciones y que las reseñas se conservan al editar y se eliminan al borrar el producto.

**Cinco commits más significativos**

1. [Configurar Multer para la subida de imágenes](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/99cf0c8a13df736c641e9f073ed83e29448f9419)
2. [Añadir validaciones de productos en el servidor](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/92bd1187af6154baac2985683549487a0ce03b83)
3. [Implementar creación de productos con imágenes y validaciones](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/ba4e3a44f9411d95b02ac8518be22093d20b4c53)
4. [Implementar edición de productos conservando la imagen actual](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/a706d31d22aca36cea4c1370ae1ba00b91d1e4b9)
5. [Implementar borrado de productos y sus imágenes](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/9a24e35bee0e5bbb240fb87f66493b420726359c)

**Cinco archivos con mayor participación**

1. [src/router.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/router.js): rutas de creación, edición y borrado de productos, procesamiento del formulario y gestión de sus imágenes.
2. [src/database.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/database.js): operaciones de inserción, actualización y borrado de productos y consulta para comprobar nombres duplicados.
3. [src/product-validation.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/product-validation.js): validaciones de los datos de los productos en el servidor.
4. [src/upload.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/upload.js): configuración de Multer, carpeta de destino, formatos admitidos y límite de tamaño.
5. [views/form.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/form.html): formulario Mustache compartido para crear y editar productos.

### Diego Fernández

* **Diego:**
* He participado en la página de detalle del producto y en la gestión completa de las reseñas. He adaptado la vista de detalle a Mustache para que muestre de forma dinámica los datos de cada producto y su lista de reseñas, usando la cabecera y el pie comunes de la aplicación. He implementado en MongoDB las operaciones para crear, editar y borrar reseñas dentro de cada producto mediante `$push`, `$set` y `$pull`, asignando a cada reseña su propio identificador, junto con sus rutas en el router. También he creado la vista de edición de reseñas y un formulario compartido para crear y editar, y he añadido las validaciones tanto en HTML como en el servidor (campos obligatorios, longitudes, puntuación entre 1 y 5 y fecha no posterior a hoy), mostrando los errores y las confirmaciones en la página común de mensajes con un enlace para volver al formulario o al producto.

* Cinco commits más importantes

1. [Añadir funciones de reseñas en la base de datos e ids a las reseñas](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/75def29140aeb1b33fa9bc3c12351b7efcf538dd)
2. [Añadir página de detalle de producto dinámica](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/d791e14ddd6a95e157303ca1b556759c4b27a794)
3. [Añadir creación de reseñas con validación en servidor](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/3284fcc71910f502005cef31fecf954674b4ac96)
4. [Añadir edición de reseñas](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/6c2032e669aa026200347e66fae52d3e9ee7b2cc)
5. [Añadir borrado de reseñas y validaciones HTML](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/a3345d40d695ae0477515e1c92db59be6a5ff41c)

* ficheros en los que participo

1. [router.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/router.js)
2. [database.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/database.js)
3. [detail.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/detail.html)
4. [edit_review.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/edit_review.html)
5. [review_form.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/partials/review_form.html)

### Ismael Sakhisada
* He de definido la estructura base del proyecto, configurar las dependencias y el control de versiones (package.json, package-lock.json y .gitignore), e implementar el servidor principal en Express con soporte para módulos ES y motor de plantillas Mustache (src/app.js). Desarrollé la conexión con la base de datos MongoDB (src/database.js) y el script de inicialización automática (src/load_data.js), encargado de insertar los productos iniciales desde data/products.json y copiar automáticamente sus imágenes desde data/images/ hacia la carpeta uploads/ cuando la colección está vacía. Asimismo, creé las plantillas parciales reutilizables (views/partials/header.html y views/partials/footer.html), la vista dinámica de mensajes de confirmación y error (views/message.html)


* commits más importantes

1. [Creacion del gitignore, los paquetes json y modulosjs](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/a5a020eca656d72c03cdc0962c59300c4b2f8da4)
2. [Modificacion modulos app y database](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/2f683fc52e6854b79a6f0793ca33b26d6b6393ea)
3. [Creacion productjson y load data](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/e8ea1ffb806ddeb52fd79fe5ee670a0899518d29)
4. [Organizacion de carpetas (public, views etc...) creacion de partials y retoque en app.js](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/6d7efbf54382016cb705d49b87c05033ebfe4454)
5. [cambio de imagenes en ppublico a data/images y modificacion de loaddata](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/97e2bb932e3152935bd9e5fefd71711111ace58c)



* ficheros en los que participo

1. [load_data.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/load_data.js)
2. [app.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/app.js)
3. [database.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/database.js)
4. [header.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/partials/header.html)
5. [message.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/message.html)


#### Video:[text](https://www.youtube.com/watch?v=YmY7Lme9KLQ)

## Práctica 3

### Instrucciones de ejecución

#### Requisitos y versiones utilizadas

Se mantienen los requisitos de la Práctica 2. Las versiones utilizadas en el proyecto son:

- Node.js 26.13.1.
- npm 11.20.0.
- MongoDB Community Server 9.0.4.
- Git para descargar el repositorio.

Las dependencias se declaran en `package.json` y sus versiones resueltas se registran en `package-lock.json`. El paquete `mongodb` de Node.js es el controlador para conectar con MongoDB; su número de versión no tiene que coincidir con el del servidor de base de datos.

Se necesita un navegador moderno con JavaScript activado para las funcionalidades AJAX. También se necesita conexión a Internet para cargar Bootstrap y Bootstrap Icons desde sus CDN.

#### Descargar el proyecto e instalar las dependencias

```bash
git clone https://github.com/CodeURJC-FW-2026-27/webapp16.git
cd webapp16
npm install
```

Si ya se dispone del proyecto actualizado, basta con ejecutar `npm install` desde su carpeta raíz.

#### Iniciar MongoDB

El servicio de MongoDB debe estar iniciado antes de ejecutar la aplicación. La conexión se configura en `src/database.js`:

```text
mongodb://localhost:27017
```

La aplicación utiliza la base de datos `bull-and-pear` y la colección `products`. Las reseñas se guardan dentro de cada producto.

#### Ejecutar la aplicación

Desde la carpeta raíz del proyecto:

```bash
npm start
```

Mantener abierta esa terminal y acceder desde el navegador a:

```text
http://localhost:3000/
```

Para trabajar con reinicio automático del servidor al modificar archivos JavaScript, HTML o CSS, se puede utilizar este comando en lugar de `npm start`:

```bash
npm run watch
```

La aplicación debe abrirse a través del servidor de Express para que funcionen las consultas AJAX y MongoDB.

#### Datos e imágenes de ejemplo

En cada arranque, la aplicación crea `uploads/` si es necesario y copia allí las imágenes de `data/images/`. Si la colección `products` está vacía, carga los **18 productos de ejemplo** y sus reseñas desde `data/products.json`.

Si la colección ya contiene productos, se conservan sus datos y no se vuelve a importar el JSON. Por tanto, una base de datos utilizada en la Práctica 2 puede seguir teniendo nueve productos: actualizar el archivo de ejemplo no incorpora automáticamente los nuevos registros a una colección existente.

Los productos y las reseñas permanecen en MongoDB después de reiniciar la aplicación. Las imágenes subidas se guardan en `uploads/`. Las carpetas `node_modules/` y `uploads/` no se incluyen en el repositorio; se generan durante la instalación y la ejecución.

#### Detener la aplicación

Pulsar `Ctrl + C` en la terminal donde se está ejecutando el servidor.

### Descripción de los archivos

Esta descripción actualiza la de la Práctica 2 con los módulos, vistas y comportamientos de la Práctica 3.

#### Código del servidor (`src/`)

[src/app.js](src/app.js): Configura Express y Mustache, sirve los archivos de `public/` y las imágenes de `uploads/`, registra ambos routers, conecta con MongoDB e inicia la aplicación en el puerto 3000.

[src/database.js](src/database.js): Gestiona MongoDB y las operaciones de productos y reseñas. Incluye la búsqueda por nombre, el filtrado por género, la paginación de seis productos y la comprobación de nombres duplicados excluyendo el producto editado.

[src/router.js](src/router.js): Renderiza el catálogo, el detalle y el formulario de productos. Atiende la comprobación AJAX del nombre y la creación y edición con imagen, validaciones y respuestas JSON. También devuelve las tarjetas HTML solicitadas por el scroll infinito.

[src/detail-routes.js](src/detail-routes.js): Define las rutas JSON para borrar productos y crear, editar y borrar reseñas. Devuelve las tarjetas de reseña renderizadas para actualizar la página mediante AJAX.

[src/product-validation.js](src/product-validation.js): Valida los productos en el servidor: nombre obligatorio, único y con mayúscula inicial; precio, género, tipo, color, tallas, descripción y materiales.

[src/review-validation.js](src/review-validation.js): Recoge y valida usuario, fecha, puntuación y comentario de las reseñas. También prepara la fecha actual y las opciones de puntuación de los formularios.

[src/upload.js](src/upload.js): Configura Multer para recibir una imagen por producto, guardarla en `uploads/`, comprobar su tipo declarado y limitar su tamaño a 5 MB.

[src/image-files.js](src/image-files.js): Construye las rutas públicas de las imágenes y elimina sus archivos de `uploads/` al sustituirlos, quitarlos o borrar un producto.

[src/load_data.js](src/load_data.js): Copia las imágenes de ejemplo en cada arranque. Cuando la colección está vacía, importa los productos y sus reseñas y convierte los identificadores de reseñas a `ObjectId`.


#### JavaScript del navegador (`public/js/`)

[public/js/catalog.js](public/js/catalog.js): Detecta cuándo se alcanza el final del catálogo, solicita la siguiente página y añade sus tarjetas sin recargar. Mantiene la búsqueda y la categoría, muestra el spinner y permite reintentar después de un error.

[public/js/product-form.js](public/js/product-form.js): Valida los campos del producto con JavaScript y Bootstrap, comprueba los nombres duplicados en tiempo real y comparte el envío AJAX de creación y edición mediante `fetch` y `FormData`. Gestiona el spinner, los errores y la redirección al detalle.

[public/js/image-uploader.js](public/js/image-uploader.js): Gestiona la selección de archivos y el arrastre de imágenes, valida su tipo y tamaño y muestra la vista previa. Permite cambiar o quitar la imagen y prepara `removeImage` al editar.

[public/js/product-detail.js](public/js/product-detail.js): Gestiona el borrado de productos y la creación, edición en línea y eliminación de reseñas mediante AJAX. Actualiza la lista, limpia el formulario de creación y muestra las confirmaciones de borrado.

[public/js/form-helpers.js](public/js/form-helpers.js): Contiene las funciones utilizadas por los formularios de reseñas para validar campos, mostrar errores debajo de ellos, enviar peticiones AJAX y tratar las respuestas del servidor.

[public/js/utils.js](public/js/utils.js): Proporciona las funciones comunes de los modales Bootstrap de error y confirmación y de los indicadores de carga, incluido el spinner del botón de envío.


#### Vistas Mustache (`views/`)

[views/index.html](views/index.html): Muestra las primeras tarjetas del catálogo, los resultados de búsqueda y categoría y los datos necesarios para continuar el scroll infinito. Incluye su indicador de carga.

[views/detail.html](views/detail.html): Muestra el producto, su imagen o el marcador «Sin imagen», sus acciones y las reseñas. Incluye el formulario de creación y la plantilla que JavaScript utiliza para editar reseñas en línea.

[views/form.html](views/form.html): Formulario compartido para crear y editar productos, con mensajes Bootstrap bajo los campos, zona de imagen, vista previa y botón de guardado AJAX.

[views/edit_review.html](views/edit_review.html): Conserva la vista independiente que utiliza el formulario parcial de reseñas. En la Práctica 3, la edición habitual se realiza en línea desde el detalle mediante JavaScript.

[views/message.html](views/message.html): Vista común para las confirmaciones y errores de las rutas que renderizan una página HTML. Los errores de las operaciones AJAX se muestran en el modal común.


#### Plantillas parciales (`views/partials/`)

[views/partials/header.html](views/partials/header.html): Define el inicio del documento, los estilos, la cabecera y la navegación compartida con búsqueda, categorías y enlace para crear productos.

[views/partials/footer.html](views/partials/footer.html): Incluye el pie de página, el modal común, Bootstrap JavaScript y las funciones de `utils.js`. Cierra el documento HTML.

[views/partials/modal.html](views/partials/modal.html): Define el modal Bootstrap reutilizable para errores y confirmaciones, con título, contenido y botones configurados desde JavaScript.

[views/partials/product_cards.html](views/partials/product_cards.html): Genera las tarjetas de productos tanto en la carga inicial como en las peticiones del scroll infinito.

[views/partials/review_card.html](views/partials/review_card.html): Genera una tarjeta de reseña con sus datos y botones de edición y borrado. Se reutiliza al renderizar el detalle y al crear o editar reseñas mediante AJAX.

[views/partials/review_form.html](views/partials/review_form.html): Define el formulario reutilizable de reseñas con usuario, fecha, puntuación y comentario, mensajes de validación y botones de envío y cancelación.


#### Estilos, datos y configuración

[public/css/styles.css](public/css/styles.css): Estilos generales y base Bootstrap de la aplicación.

[public/css/product-form.css](public/css/product-form.css): Estilos del formulario de producto, la zona de arrastre, la vista previa y sus acciones.

[public/css/product-detail.css](public/css/product-detail.css): Estilos del detalle de producto, las tallas y las puntuaciones de reseñas.

[public/css/product-images.css](public/css/product-images.css): Define la proporción utilizada por los marcadores de productos sin imagen.

[data/products.json](data/products.json): Contiene los 18 productos iniciales y sus reseñas de ejemplo.

[data/images/](data/images/): Imágenes de ejemplo que se copian a `uploads/` al iniciar.

`uploads/`: Carpeta generada para las imágenes servidas por la aplicación y las nuevas subidas.

[package.json](package.json): Dependencias y comandos `start` y `watch`.

[package-lock.json](package-lock.json): Versiones resueltas de las dependencias de npm.

[.gitignore](.gitignore): Excluye del repositorio las dependencias instaladas y los archivos generados, como las imágenes de `uploads/`.


### Participación de los integrantes

#### Sergio Fernández González

He implementado la gestión de reseñas mediante AJAX, incluyendo su creación, edición en línea y borrado sin recargar la página. He añadido rutas JSON para estas operaciones y para borrar productos, separando las rutas de detalle y reseñas del router principal. También he refactorizado las validaciones de reseñas en un módulo propio, con comprobaciones de usuario, fecha, puntuación y comentario, y he preparado plantillas reutilizables para mostrar las reseñas y renderizar los cambios en el navegador.

**Cinco commits más significativos**

1. [Implementar CRUD AJAX y edición inline de reseñas](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/5002b3c3ef514201ccc3d41d0d3a298ddc572394)
2. [Crear rutas JSON para el detalle y las reseñas](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/4bf7b7e1a93478a421e4217f2e2c327cca4e809f)
3. [Separar rutas de detalle y reseñas del router principal](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/74e610fc6b41ed8751bedf3f1210ce234a4291dc)
4. [Crear plantillas reutilizables de detalle y reseñas](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/3cb51fc251a061a041e04fc5f25bae1627f5b453)
5. [Refactorizar validaciones y configuración de reseñas](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/f6cb1fed1441b1a72b68c7dd2dab66d6e97f9628)

**Cinco archivos con mayor participación**

1. [public/js/product-detail.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/js/product-detail.js): operaciones AJAX para borrar productos y crear, editar y eliminar reseñas, incluida la edición en línea.
2. [public/js/form-helpers.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/js/form-helpers.js): envío asíncrono de formularios, validación en cliente y presentación de errores.
3. [src/detail-routes.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/detail-routes.js): rutas JSON para las operaciones sobre productos y reseñas, con validación en el servidor.
4. [src/review-validation.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/review-validation.js): validaciones y preparación de los datos de las reseñas.
5. [views/detail.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/detail.html): vista dinámica del detalle, con la lista de reseñas y las plantillas necesarias para crearlas y editarlas.

#### Alejandro Delgado Merino

He implementado la validación y el envío mediante AJAX del formulario de creación y edición de productos. He añadido la validación Bootstrap con mensajes debajo de cada campo y comprobaciones JavaScript del nombre, precio, género, tipo de producto, color, tallas, descripción y materiales. También he implementado la comprobación en tiempo real de nombres duplicados mediante una consulta al servidor, excluyendo el propio producto al editar. Los errores se muestran mediante el modal Bootstrap común, conservando los datos para poder corregirlos y volver a intentarlo.

**Cinco commits más significativos**

1. [Añado validación Bootstrap al formulario de productos](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/76cebbb95c71f5ecec67c0edb5dc365bedf245d6)
2. [Implemento validaciones JavaScript de productos](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/9ad0573d605234844e83bdf52c43a6af4d9ea0ec)
3. [Comprobar nombres de productos duplicados mediante AJAX](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/0dfba66486e9ceff1ac20922dbe33dacfef2b695)
4. [Enviar creación y edición de productos mediante AJAX](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/c0167f5eb2790a43421d2aa74b564f3c77757d3c)
5. [Integrar spinner y modal de errores en el guardado de productos](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/d984f0ffe170261e779868fb677b84b62ea558f3)

**Archivos principales y módulos reutilizados**

1. [public/js/product-form.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/js/product-form.js): validaciones en cliente, comprobación AJAX del nombre, envío del formulario y uso del spinner y el modal común.
2. [views/form.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/form.html): formulario compartido de creación y edición, mensajes de validación Bootstrap e integración del script de productos.
3. [src/router.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/router.js): ruta de comprobación de nombres y adaptación de las respuestas de creación y edición al formato JSON, manteniendo las validaciones del servidor.
4. [src/database.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/database.js): módulo reutilizado para consultar nombres duplicados, excluyendo el identificador del producto que se está editando, y guardar los productos en MongoDB.
5. [public/js/utils.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/js/utils.js): módulo común reutilizado mediante `setButtonLoading` y `showErrorModal` para mostrar el spinner y los errores.

#### Diego Fernández

He implementado la zona de arrastrar y soltar junto con el selector estándar de archivos, la validación en cliente de tipo y tamaño con mensajes de Bootstrap debajo del campo, la vista previa inmediata dentro de la zona de subida, los botones de cambiar y quitar imagen, la carga de la imagen actual al editar, el campo `removeImage` y el borrado del fichero físico en `uploads/` desde el servidor, además de extraer la gestión de ficheros al módulo `src/image-files.js`.

**Cinco commits más significativos**

1. [Añadir zona de arrastrar y soltar al formulario de producto](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/a506720eca76a6b42c23286b15b10c99e2b2db2f)
2. [Gestionar selección, drag and drop y validación de la imagen en cliente](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/2fdb8c9688b18ddddb485303519cb91a226cd3ab)
3. [Integrar la vista previa en la zona de subida y mantener el foco al validar](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/fcc7aeaf44c2b483571324b2d98e2a96df28d49f)
4. [Añadir vista previa y botón de quitar imagen al crear y editar](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/628f9b84d7ad0b51ee35db579fc26bd47137d4da)
5. [Extraer la gestión de ficheros de imagen y borrar en el servidor la imagen quitada](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/ab12a10b0038d205ca2a258bc7a5d144ea5d9bb7)

**Cinco archivos con mayor participación**

1. [public/js/image-uploader.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/js/image-uploader.js): gestión de la selección, validación, vista previa y eliminación de imágenes en el cliente.
2. [src/image-files.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/image-files.js): construcción de rutas públicas y borrado seguro de ficheros de `uploads/`.
3. [views/form.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/form.html): estructura de la zona de subida, vista previa y campo `removeImage`.
4. [public/css/product-form.css](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/css/product-form.css): estilos de la zona de subida, vista previa y acciones.
5. [src/router.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/router.js): gestión de `removeImage` al editar y uso del módulo de ficheros de imagen.

#### Ismael Sakhisada

He implementado la infraestructura común de la interfaz de usuario para la Práctica 3 y el scroll infinito del catálogo en la página principal. He creado el modal común de Bootstrap y las utilidades compartidas (`public/js/utils.js`) para mostrar mensajes de error y el indicador de carga (*spinner*) en las operaciones AJAX. También he sustituido la paginación manual por scroll infinito mediante fragmentos HTML, creando la ruta `/products/load` en el router, el parcial de tarjetas de producto y el script del cliente (`public/js/catalog.js`), además de eliminar el código sobrante de la paginación antigua. Por último, he ampliado los datos de ejemplo con 9 productos adicionales para completar 3 páginas (18 productos en total) y poder comprobar correctamente el funcionamiento del scroll infinito.

**Cinco commits más significativos**

1. [Creación del modal de aviso HTML](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/0d510e7)
2. [Adición de utilidades para modales y spinners](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/47128f5)
3. [Adición de 9 productos más de ejemplo](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/c1bc16b)
4. [Implementación del scroll infinito con fragmentos HTML](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/cc012da)
5. [Eliminación de código sobrante de la paginación antigua](https://github.com/CodeURJC-FW-2026-27/webapp16/commit/796592c)

**Cinco archivos con mayor participación**

1. [public/js/catalog.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/js/catalog.js): lógica del cliente para detectar el scroll, solicitar nuevas páginas mediante AJAX (`/products/load`), mostrar el *spinner* y gestionar errores con el modal común.
2. [public/js/utils.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/public/js/utils.js): utilidades compartidas (`setButtonLoading`, `showErrorModal`, etc.) reutilizadas en el resto de la aplicación.
3. [src/router.js](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/src/router.js): ruta `/products/load` para devolver fragmentos HTML paginados y limpieza de las variables antiguas de paginación en la ruta principal.
4. [views/index.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/index.html): adaptación del catálogo para integrar el scroll infinito y el indicador de carga.
5. [views/partials/product_cards.html](https://github.com/CodeURJC-FW-2026-27/webapp16/blob/main/views/partials/product_cards.html): plantilla parcial reutilizada para renderizar los bloques de tarjetas de producto que se cargan dinámicamente.

### Video demostrativo:https://youtu.be/l-96qA2ssB0