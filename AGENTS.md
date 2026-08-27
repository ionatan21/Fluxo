# Guía de implementación para agentes — Fluxo

Este archivo es el contrato de implementación visual del proyecto. Todo agente que cree o modifique interfaces en Fluxo debe seguirlo para mantener una experiencia coherente, accesible y reconocible.

## 1. Objetivo del producto

Fluxo es una aplicación personal de gestión financiera. La interfaz debe permitir que una persona responda **“¿cómo voy con mi dinero este mes?”** en menos de 30 segundos y registre un gasto en menos de 10 segundos.

Principios de producto:

- Priorizar comprensión y acción sobre densidad de datos.
- Mostrar primero total gastado, presupuesto, disponible e información accionable.
- Diseñar mobile-first; registrar un gasto desde el teléfono es un flujo principal.
- Usar lenguaje claro, breve y humano. Evitar terminología técnica o de base de datos.
- Diseñar siempre estados de carga, vacío, error, éxito y deshabilitado.

### Confidencialidad de la implementación

Todo texto visible para clientes debe describir la situación desde su experiencia, nunca desde la arquitectura interna de Fluxo.

- No mencionar tecnologías, proveedores de infraestructura, frameworks, librerías, servicios internos, bases de datos ni mecanismos de autenticación en alertas, errores, estados vacíos, confirmaciones, ayudas o notificaciones.
- No mostrar códigos de error, nombres de colecciones, reglas de acceso, endpoints, trazas, excepciones ni instrucciones operativas internas.
- No interpolar directamente `error.message`, `error.code` ni respuestas técnicas en la interfaz. Traducir cada caso a un mensaje seguro, breve y accionable mediante una capa centralizada.
- Formular los mensajes desde la acción del cliente: qué ocurrió, qué puede hacer ahora y, cuando corresponda, si debe intentarlo más tarde o contactar soporte.
- Los detalles técnicos pueden registrarse únicamente en herramientas internas de diagnóstico y deben quedar separados del contenido presentado al cliente.
- Solo se puede nombrar una integración cuando sea una opción explícita y visible del producto que la persona haya elegido, por ejemplo, “Continuar con Google”.

Ejemplo correcto: `No pudimos guardar tus cambios. Inténtalo nuevamente.`

Ejemplo prohibido: `Firestore rechazó la escritura. Publica las reglas y vuelve a intentar.`

## 2. Fuentes de verdad

Antes de implementar UI, revisar en este orden:

1. `PLAN.md`: objetivo, alcance y decisiones de producto.
2. `src/styles/tokens.css`: valores visuales primitivos y semánticos.
3. `src/shared/ui/index.ts`: componentes públicos disponibles.
4. `src/App.tsx`: galería viva y ejemplos aprobados.

No crear una solución paralela si ya existe un token, componente o patrón equivalente.

## 3. Identidad visual

La identidad de Fluxo combina:

- Verde petróleo: confianza, estabilidad y control financiero.
- Lima: progreso, oportunidad y datos destacados.
- Neutros cálidos: claridad con menor fatiga visual.
- Superficies limpias, bordes suaves y elevación contenida.
- Tipografía de sistema legible; no añadir fuentes remotas sin una decisión explícita de producto.

La UI debe sentirse calmada, ligera y precisa. Evitar efectos decorativos que compitan con cantidades, presupuestos o alertas.

### Logotipo

Usar siempre el componente `BrandLogo`; no insertar los archivos directamente en pantallas.

```tsx
import { BrandLogo } from '../../shared/ui'

<BrandLogo size="md" />
```

Reglas:

- La variante `auto` es la predeterminada: usa `FLUXO_LOGO_BLACK.webp` en tema claro y `FLUXO_LOGO_WHITE.webp` en tema oscuro.
- `variant="black"` solo se usa sobre superficies claras conocidas.
- `variant="white"` solo se usa sobre superficies oscuras conocidas.
- No recolorear, deformar, rotar, añadir sombras ni recortar el logotipo.
- Mantener el área de protección incorporada por `BrandLogo`.
- Usar `size="sm"` en navegación, `md` en autenticación y `lg` en comunicaciones o estados de bienvenida.
- Los archivos originales viven en `public/FLUXO_LOGO_BLACK.webp` y `public/FLUXO_LOGO_WHITE.webp` y no deben modificarse desde componentes.

## 4. Tokens: uso obligatorio

Todos los valores visuales repetibles deben proceder de `tokens.css`.

### Colores

- Consumir tokens semánticos: `--color-background`, `--color-surface`, `--color-text`, `--color-border`, `--color-primary`, etc.
- No usar hex, RGB ni nombres de color dentro de features o páginas.
- Los colores crudos solo pueden existir en `tokens.css` para definir primitivas o semántica.
- Para un estado nuevo, crear primero su token claro y oscuro; después consumirlo desde el componente.
- No usar color como único medio para comunicar éxito, advertencia o error. Acompañarlo con texto, icono o estructura.

### Espaciado y layout

- Usar la escala `--space-*`, basada en incrementos de 4 px.
- No introducir márgenes, paddings o gaps arbitrarios si existe un token cercano.
- Usar `--content-max-width` para contenedores principales.
- Los controles táctiles deben medir al menos `--control-height-md`.

### Tipografía

- Usar `--font-family-sans` y la escala `--font-size-*`.
- Usar pesos `regular`, `medium`, `semibold` o `bold` definidos como tokens.
- Cantidades financieras principales pueden usar `--font-size-3xl`; reservar `--font-size-display` para títulos editoriales.
- Evitar mayúsculas sostenidas salvo etiquetas breves con `--letter-spacing-wide`.

### Forma, elevación y movimiento

- Usar `--radius-*`, `--shadow-*`, `--border-width-*` y `--duration-*`.
- No crear sombras duras o elevaciones altas para contenido ordinario.
- Toda animación debe respetar `prefers-reduced-motion`.

## 5. Temas claro y oscuro

Toda interfaz nueva debe funcionar en ambos temas desde su primera implementación.

- El tema se controla con `data-theme` y la clase `dark` en `<html>`.
- La preferencia se inicializa antes de React para evitar destellos y se persiste mediante `useTheme`.
- Usar `ThemeToggle`; no crear interruptores alternativos.
- No consultar `prefers-color-scheme` directamente desde componentes de negocio.
- Nunca crear estilos como `.dark .mi-componente` si un token semántico puede resolver la diferencia.
- Al añadir un token de superficie, texto, estado o gráfico, declarar su valor en `:root` y `[data-theme='dark']`.
- La transición de tema usa View Transitions con fallback instantáneo; no reemplazarla desde features.

## 6. Componentes públicos

Importar desde el barrel público:

```tsx
import { Button, Card, Input, Progress } from '../../shared/ui'
```

Componentes actuales:

- `BrandLogo`: identidad de marca sensible al tema.
- `Button`: acciones `primary`, `secondary`, `ghost` y `danger`; tamaños `sm`, `md`, `lg`; soporta iconos, carga y ancho completo.
- `IconButton`: acciones exclusivamente icónicas; `label` accesible es obligatorio.
- `Input` y `Select`: incluyen label, ayuda, error y asociación accesible.
- `Card`: superficies con padding normalizado y elevación opcional.
- `Badge`: estados `neutral`, `primary`, `success`, `warning`, `danger`.
- `Progress`: progreso limitado, con etiqueta, porcentaje y tonos semánticos.
- `Tabs`: selección controlada y navegación con flechas.
- `EmptyState`: estado vacío con explicación y acción opcional.
- `Skeleton`: representación estable durante carga.
- `Icon`: iconografía interna con tamaño y trazo coherentes.

Reglas de uso:

- No copiar el CSS de un componente para crear una variante local.
- Si una variante será usada por más de una pantalla, extender el componente público.
- Mantener las props tipadas y heredar atributos HTML nativos cuando corresponda.
- Todo componente interactivo debe soportar teclado, foco visible, disabled y nombre accesible.
- Exportar componentes nuevos desde `src/shared/ui/index.ts`.
- Componentes genéricos pertenecen a `shared/ui`; componentes financieros como `ExpenseCard` pertenecen a su feature.

## 7. Gráficos y Recharts

No usar primitivas de Recharts directamente dentro de páginas o features. Consumir la capa del design system:

- `DonutChart`: distribución porcentual.
- `TrendChart`: evolución temporal o acumulada.
- `CategoryBarChart`: comparación entre categorías.
- `ChartCard`: encabezado y superficie estándar.
- `ChartEmptyState`: ausencia de datos.
- `formatCRC`: formato monetario de colones costarricenses.

Importar los gráficos desde `shared/ui/Charts` y los formateadores desde `shared/ui/chartUtils`. No reexportarlos desde el barrel general `shared/ui`, porque eso incorporaría Recharts a páginas que no muestran visualizaciones.

```tsx
<ChartCard title="Gastos por categoría" description="Distribución del mes">
  <DonutChart
    ariaLabel="Distribución de gastos por categoría"
    data={categoryTotals}
    centerLabel="Gastado"
  />
</ChartCard>
```

Forma de datos:

```ts
type ChartDatum = { name: string; value: number; color?: string }
type TrendDatum = { label: string; value: number }
```

Reglas:

- Preferir la paleta automática `--color-chart-1` a `--color-chart-6`.
- Usar `color` solo cuando el dominio tenga una asociación cromática estable.
- Proporcionar siempre `ariaLabel` que explique la conclusión del gráfico.
- Mostrar un estado vacío si no existen datos; nunca renderizar ejes o una dona sin información.
- Formatear dinero con `formatCRC` o pasar un `valueFormatter` explícito.
- No duplicar tooltips, leyendas, ejes o estilos de cuadrícula en features.
- Mantener gráficos legibles a 320 px y en ambos temas.
- Cargar rutas analíticas bajo demanda para evitar que Recharts aumente el paquete inicial.

## 8. Responsive y accesibilidad

- Diseñar desde 320 px y ampliar progresivamente.
- No permitir scroll horizontal en páginas ni gráficos.
- No ocultar información financiera esencial únicamente por tamaño de pantalla.
- Usar HTML semántico antes que roles ARIA.
- Cada campo debe tener `label`; cada icon button debe tener nombre accesible.
- El foco debe permanecer visible y seguir un orden lógico.
- Texto y controles deben cumplir contraste WCAG AA.
- No depender solo de hover: la funcionalidad debe estar disponible en touch y teclado.
- Respetar zoom, tamaños fluidos y `prefers-reduced-motion`.

## 9. Cómo extender el design system

Antes de crear un componente:

1. Confirmar que el patrón se repetirá o es verdaderamente transversal.
2. Revisar si puede resolverse con composición de componentes existentes.
3. Definir la API más pequeña posible y estados necesarios.
4. Añadir tokens semánticos si aparece un concepto visual nuevo.
5. Implementar variantes clara y oscura sin valores locales rígidos.
6. Añadir un ejemplo realista a la galería de `App.tsx`.
7. Verificar escritorio, 390 px y 320 px.
8. Exportar desde `shared/ui/index.ts`.

Convenciones:

- Componentes y tipos: PascalCase.
- Hooks: `useCamelCase`.
- CSS: prefijo `ui-` para el design system y BEM para partes/variantes.
- Nombres de tokens: `--color-*`, `--space-*`, `--font-*`, `--radius-*`, `--shadow-*`.
- Evitar APIs dependientes de una única feature en componentes compartidos.

## 10. Validación obligatoria

Antes de entregar cambios visuales:

```bash
pnpm run build
pnpm run lint
```

Comprobar además:

- Tema claro y oscuro.
- Viewport móvil de 390 px y mínimo de 320 px.
- Ausencia de overflow horizontal.
- Navegación por teclado y foco visible.
- Loading, empty, error, success y disabled cuando apliquen.
- Ausencia de errores o advertencias nuevas en consola.
- Cantidades formateadas en CRC y fechas en español de Costa Rica cuando corresponda.
- Reutilización de tokens y componentes existentes.

## 11. Criterio final de aceptación

Una implementación está terminada solo si:

- Ayuda a comprender o registrar información financiera con rapidez.
- Parece parte de Fluxo en ambos temas y tamaños de pantalla.
- No duplica patrones ya presentes en el design system.
- Es accesible, tipada y responsive.
- Incluye todos sus estados relevantes.
- Compila, pasa lint y está representada en la galería cuando introduce un patrón nuevo.
