# AgroSur

Sitio web del proyecto final de **Diseño de Páginas y Aplicaciones Web I**.
Presenta productos agropecuarios de la región sur (acuicultura, ganadería y cultivos) con un catálogo generado dinámicamente desde XML mediante XSLT.

## Enlaces

- **Sitio publicado:** [https://moffindeplata.github.io/proyecto_final_agrosur/](https://moffindeplata.github.io/proyecto_final_agrosur/)
- **Repositorio:** [https://github.com/Moffindeplata/proyecto_final_agrosur](https://github.com/Moffindeplata/proyecto_final_agrosur)


## Autor

- **Nombre:** Isaac Andrés Mercedes Santana
- **Matrícula:** 20230250
- **Carrera:** Ingeniería en Sistemas
- **Universidad:** Universidad Católica Tecnológica de Barahona (UCATEBA)

## Páginas

| Página | Descripción |
|---|---|
| `index.html` | Inicio |
| `about.html` | Información del proyecto y del autor |
| `catalog.html` | Catálogo dinámico (XML + XSLT) con filtros por categoría |
| `contact.html` | Formulario de contacto con validación |

## Tecnologías

- HTML5 semántico
- CSS externo con variables (`:root`), Flexbox, Grid, diseño responsive (móvil, tablet y escritorio) y transiciones
- JavaScript para la validación del formulario y para cargar el catálogo
- XML con DTD y XSLT para generar el catálogo

## Estructura

```
├── index.html
├── about.html
├── catalog.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   ├── catalog.js
│   └── contact.js
└── data/
    ├── datos.xml
    ├── datos.dtd
    └── datos.xsl
```

## Cómo funciona el catálogo

1. `datos.xml` contiene 6 productos y se valida contra `datos.dtd`.
2. `catalog.js` carga `datos.xml` y `datos.xsl` y aplica la transformación con `XSLTProcessor`.
3. El resultado (tarjetas y tabla de inventario) se inserta en `catalog.html`.

## Ejecutar en local

El catálogo necesita un servidor local, porque el navegador bloquea `fetch` al abrir el archivo directamente.

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.
