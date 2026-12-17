# III Guerra Mundial · Observatorio nuclear

Sitio web estático que recopila información detallada y específica sobre el **estado actual del armamento nuclear en el mundo**, con especial atención a **Estados Unidos**. Publicado con GitHub Pages.

## Contenido

| Página | Descripción |
| --- | --- |
| `index.html` | Radiografía global: 12.187 ojivas, distribución por país y claves de 2026 |
| `eeuu.html` | Página monográfica del arsenal nuclear de EE. UU.: tríada, ojivas, modernización, despliegue en Europa, doctrina y evolución histórica 1945–2026 |
| `historia.html` | Series históricas 1945–2026 con gráficos interactivos (ECharts): inventario mundial, arsenal por país, EE. UU. frente a Rusia y cuota estadounidense |
| `rusia.html` | Rusia: fuerzas estratégicas y no estratégicas, Oreshnik, Burevestnik |
| `china.html` | China: expansión, campos de silos y nuevos sistemas |
| `reino-unido.html` | Reino Unido: Vanguard, Dreadnought y F-35A para la OTAN |
| `francia.html` | Francia: M51.3, nueva base aérea y aumento del arsenal |
| `india.html` · `pakistan.html` | India y Pakistán |
| `corea-del-norte.html` · `israel.html` | Corea del Norte e Israel |
| `control-de-armas.html` | Tratados: fin de New START, TNP, CTBT, TPNW, INF |
| `fuentes.html` | Fuentes primarias y metodología |

## Datos

- Estimaciones a **enero de 2026** (SIPRI Yearbook 2026, FAS *Status of World Nuclear Forces* 2026 y FAS *Nuclear Notebook* 2026).
- Estado de programas y tratados actualizado con fuentes de 2026 (CRS, GAO, CBO, NNSA, USNI News, SIPRI).
- Última actualización del sitio: **17 de diciembre de 2026**.

## Estructura

```
.
├── index.html
├── eeuu.html
├── historia.html
├── rusia.html · china.html · reino-unido.html · francia.html
├── india.html · pakistan.html · corea-del-norte.html · israel.html
├── control-de-armas.html
├── fuentes.html
├── 404.html
├── assets/
│   ├── css/style.css
│   ├── js/site.js
│   ├── js/charts.js
│   ├── js/nuclear-history.js
│   ├── js/vendor/echarts.min.js
│   └── img/favicon.svg
├── .nojekyll
└── README.md
```

HTML, CSS y JavaScript sin paso de compilación ni peticiones a CDN: ECharts (Apache 2.0) se sirve localmente desde `assets/js/vendor/echarts.min.js`. Las series históricas 1945–2026 están en `assets/js/nuclear-history.js` (FAS Nuclear Notebook vía Our World in Data).

## Publicación en GitHub Pages

El repositorio se sirve directamente desde la rama `main`:

1. En GitHub, entra en **Settings → Pages**.
2. En *Build and deployment* elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`.
4. Guarda. El sitio quedará en `https://mcortesgranados.github.io/III_GUERRA_MUNDIAL/`.

El archivo `.nojekyll` evita el procesado de Jekyll. `404.html` actúa como página de error personalizada.

## Mantenimiento

Los datos se publican una vez al año (SIPRI Yearbook, normalmente en junio). Para actualizar:

1. Exportar las tablas al apartado visual con la misma estructura y estilo.
2. Revisar la tabla «World nuclear forces» y las notas país por país.
3. Actualizar la fecha de «Última actualización» en todas las páginas.

## Fuentes principales

- SIPRI Yearbook 2026, cap. 8: <https://www.sipri.org/yearbook/2026/08>
- FAS, Status of World Nuclear Forces: <https://fas.org/initiative/status-world-nuclear-forces/>
- FAS Nuclear Notebook: <https://thebulletin.org/nuclear-notebook/>
- Congressional Research Service: <https://www.congress.gov/crs-product/IF11681>
- NNSA, US Nuclear Weapons Stockpile: <https://www.energy.gov/nnsa/us-nuclear-weapons-stockpile>

## Aviso

Proyecto divulgativo sin ánimo de lucro. Las cifras son estimaciones abiertas y no representan datos oficiales de ningún Gobierno. No está afiliado a SIPRI, FAS ni al *Bulletin of the Atomic Scientists*.
