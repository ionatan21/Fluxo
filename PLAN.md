# Plan: Fluxo - Aplicación de Gestión Financiera Personal

---

## 1. Objetivo de la herramienta

### Objetivo principal

Crear una aplicación web personal de gestión financiera que permita:

- Registrar gastos rápidamente.
- Organizarlos por categorías.
- Consultar gastos por mes.
- Visualizar la distribución del gasto.
- Comparar meses.
- Identificar categorías que están consumiendo más presupuesto.
- Detectar patrones, especialmente en gastos hormiga.
- Establecer presupuestos mensuales.
- Tener una visión clara de cuánto dinero se ha gastado y cuánto queda disponible.

La pregunta que debería responder el sistema al abrirlo es:

> "¿Cómo voy con mi dinero este mes?"

Y **no**:

> "¿Cuántos registros tengo en Firestore?"

---

## 2. La experiencia que buscaría

Yo apuntaría a una UX muy parecida conceptualmente a:

**Abrir → entender → registrar → continuar.**

No quiero que el usuario tenga que navegar por 5 pantallas para agregar un café de ₡1.500.

### Registrar un gasto

Idealmente:

```
+ Nuevo gasto

₡ 2,500

Categoría
☕ Gastos hormiga

Descripción
Café + repostería

Fecha
26 Ago 2026

[ Guardar gasto ]
```

Y listo.

Incluso posteriormente podrías hacer que el formulario recuerde:

- última categoría utilizada
- fecha actual
- categorías frecuentes
- comercios frecuentes

---

## 3. La pantalla principal

Esta sería probablemente la pantalla más importante de toda la aplicación. La imaginaría así:

```
┌─────────────────────────────────────────────────────────┐
│ Mis Finanzas                         Agosto 2026        │
│                                                         │
│ Hola, Jonatan 👋                                        │
│ Este es tu resumen financiero                           │
│                                                         │
│ ┌─────────────────┐  ┌─────────────────┐               │
│ │ Gastado         │  │ Presupuesto     │               │
│ │ ₡425,350        │  │ ₡650,000        │               │
│ │                 │  │                 │               │
│ │ 65.4%           │  │ ₡224,650 libre  │               │
│ └─────────────────┘  └─────────────────┘               │
│                                                         │
│ Gastos por categoría                                   │
│                                                         │
│ Alimentación       ███████████████  ₡120,000           │
│ Vivienda           █████████████    ₡100,000           │
│ Transporte         ███████          ₡65,000            │
│ Ocio               █████            ₡42,000            │
│ Hormiga            ████             ₡35,000            │
│                                                         │
│ Evolución del gasto                                    │
│           ╭────╮                                       │
│       ╭───╯    ╰──╮                                    │
│ ──────╯            ╰────                               │
│                                                         │
│                 + Nuevo gasto                           │
└─────────────────────────────────────────────────────────┘
```

La información importante debería estar arriba y visible inmediatamente.

---

## 4. Las métricas que mostraría

No llenaría el dashboard de números. Empezaría con 4:

| Métrica | Valor |
|---------|-------|
| 💰 Gastado este mes | ₡425,350 |
| 🎯 Presupuesto | ₡650,000 · 65.4% utilizado |
| 💵 Disponible | ₡224,650 |
| 📈 Promedio diario | ₡17,014 / día |

Y una quinta métrica que considero especialmente interesante:

| Métrica | Valor |
|---------|-------|
| 🔥 Mayor categoría | Alimentación · ₡120,000 · 28.2% |

Esto convierte los datos en información.

---

## 5. Categorías

Las categorías que propones están bastante bien para un MVP:

| Categoría | Tipo |
|-----------|------|
| 🏠 Vivienda | Fijo |
| 💡 Servicios básicos | Fijo |
| 🛒 Alimentación | Variable |
| 🚗 Transporte | Variable |
| 🎮 Ocio y entretenimiento | Variable |
| 👕 Ropa y calzado | Variable |
| ☕ Gastos hormiga | Variable |
| 🚨 Gastos imprevistos | Variable |

Pero haría una modificación importante a nivel de modelo:

> No trataría "categoría" y "tipo de gasto" como la misma cosa.

Por ejemplo:

```
Categoría: Alimentación
Tipo: Variable
Descripción: Supermercado Walmart
```

Esto te permite posteriormente agregar categorías sin tener que cambiar la arquitectura.

---

## 6. Arquitectura

Para tu stack:

```
React
   │
   ├── TypeScript
   ├── React Router
   ├── TanStack Query
   ├── Recharts
   └── Design System
          │
          ▼
       Firebase
          │
          ├── Authentication
          ├── Firestore
          └── Storage (futuro)
```

No necesitas un backend propio inicialmente. Firebase puede encargarse perfectamente de:

- autenticación
- persistencia
- seguridad
- sincronización
- hosting

---

## 7. Arquitectura frontend

Yo utilizaría **Feature-Based Architecture**, no una estructura puramente técnica como:

```
components/
services/
hooks/
utils/
pages/
```

porque conforme crezca el proyecto terminarás con cientos de archivos mezclados.

Preferiría:

```
src/
│
├── app/
│   ├── router/
│   ├── providers/
│   └── config/
│
├── features/
│   │
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── pages/
│   │
│   ├── expenses/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── categories/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── budgets/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   │
│   └── dashboard/
│       ├── components/
│       ├── hooks/
│       └── services/
│
├── shared/
│   ├── components/
│   ├── ui/
│   ├── hooks/
│   ├── utils/
│   └── types/
│
├── lib/
│   └── firebase/
│
└── main.tsx
```

Esto te permite que cada funcionalidad tenga bastante autonomía.

---

## 8. Modelo de datos en Firestore

Yo empezaría con algo muy sencillo.

```
users
  └── {userId}
       ├── profile
       └── preferences

expenses
  └── {expenseId}
       ├── userId
       ├── amount
       ├── categoryId
       ├── description
       ├── date
       ├── createdAt
       └── updatedAt

categories
  └── {categoryId}
       ├── name
       ├── icon
       ├── type
       └── active

budgets
  └── {budgetId}
       ├── userId
       ├── month
       ├── amount
       └── categoryBudgets
```

Para empezar, incluso podrías simplificar:

```
expenses
  userId
  amount
  categoryId
  description
  date
  createdAt
```

No sobrearquitectures Firestore desde el inicio.

---

## 9. Algo importante: guardar el mes

Aunque puedes obtener el mes desde `date`, yo consideraría almacenar:

```ts
monthKey: "2026-08"
```

Así puedes hacer consultas como:

```
userId == currentUser
monthKey == "2026-08"
```

Esto facilita muchísimo:

- dashboard mensual
- estadísticas
- filtros
- comparación
- presupuestos

Y puedes mantener:

```ts
date: Timestamp
monthKey: string
```

---

## 10. Tipos TypeScript

Tu entidad principal podría comenzar así:

```ts
type Expense = {
  id: string;
  userId: string;
  amount: number;
  categoryId: string;
  description?: string;
  date: Date;
  monthKey: string;
  createdAt: Date;
  updatedAt: Date;
};
```

Y:

```ts
type ExpenseCategory = {
  id: string;
  name: string;
  icon: string;
  type: "fixed" | "variable";
  active: boolean;
};
```

Esto te deja espacio para crecer.

---

## 11. Dashboard y gráficos

Aquí React + TypeScript puede quedar bastante bonito. Yo tendría inicialmente 3 visualizaciones.

### 1. Distribución por categoría

**Donut chart:**

```
             Alimentación
                 28%
              ╭──────╮
          ╭───╯      ╰───╮
        ╭─╯               ╰─╮
        │       ₡425K        │
        ╰─╮                 ╭╯
          ╰────╮       ╭────╯
               ╰───────╯
```

Permite responder: **¿Dónde se está yendo mi dinero?**

### 2. Evolución diaria/semanal

**Line chart:**

```
₡
│                    ╭──╮
│              ╭─────╯  ╰─╮
│        ╭─────╯            ╰
│   ╭────╯
│───╯
└────────────────────────────
  1   5   10   15   20   25
```

Pregunta: **¿Cómo estoy gastando durante el mes?**

### 3. Comparación mensual

Por ejemplo:

|           | Julio | Agosto |
|-----------|-------|--------|
| Vivienda  | ████████ | ████████ |
| Comida    | ███████ | █████████ |
| Ocio      | █████ | ███ |
| Transp.   | ████ | █████ |

Pregunta: **¿Estoy mejorando o empeorando?**

---

## 12. Gastos hormiga: convertirlo en una feature

Esta categoría podría convertirse en una de las funcionalidades más interesantes.

Por ejemplo:

```
☕ GASTOS HORMIGA

Este mes

₡35,420

8.3% de tus gastos

────────────────────

Café              ₡12,500
Snacks            ₡8,200
Delivery          ₡7,320
Otros             ₡7,400
```

Y posteriormente:

> 💡 Has gastado ₡35,420 en gastos hormiga este mes. Eso representa aproximadamente ₡1,180 diarios.

Eso es mucho más útil que simplemente mostrar un gráfico.

---

## 13. UX: debe sentirse liviana

Esta sería una de mis reglas principales:

> **Registrar gasto < 10 segundos.**

No quiero:

```
Crear gasto
↓
Seleccionar fecha
↓
Seleccionar categoría
↓
Seleccionar tipo
↓
Seleccionar método de pago
↓
Agregar descripción
↓
Confirmar
```

Para el MVP:

```
₡ 2500

[ Alimentación ▾ ]

Café

        [Agregar]
```

La fecha puede ser automáticamente hoy.

---

## 14. Mobile-first

Aunque dijiste web, este tipo de aplicación debería diseñarse pensando primero en móvil. Porque probablemente vas a registrar:

> "Acabo de pagar ₡3,000"

desde el teléfono.

**Desktop:**

```
┌────────────┬───────────────────────────┐
│ Dashboard  │                           │
│ Gastos     │       Dashboard           │
│ Presupuesto│                           │
│ Categorías │       gráficos            │
│            │                           │
└────────────┴───────────────────────────┘
```

**Mobile:**

```
┌────────────────────────┐
│ Agosto 2026            │
│                        │
│ ₡425,350               │
│ Gastado                │
│                        │
│ ███████████░░          │
│                        │
│ Alimentación           │
│ ₡120,000               │
│                        │
│ Transporte             │
│ ₡65,000                │
│                        │
│              ＋         │
├────────────────────────┤
│ Inicio │ Gastos │ Más  │
└────────────────────────┘
```

---

## 15. Design System

Como además tienes experiencia trabajando con Design Systems, aprovecharía este proyecto para hacerlo bien desde el inicio.

### Componentes UI

```
ui/
├── Button
├── Input
├── Select
├── Card
├── Modal
├── Badge
├── Progress
├── EmptyState
├── Skeleton
├── IconButton
└── Tabs
```

### Componentes de dominio

```
features/
  expenses/
    components/
      ExpenseForm
      ExpenseCard
      ExpenseList
      ExpenseCategorySelect

  dashboard/
    components/
      SpendingSummary
      CategoryBreakdown
      SpendingTrend
      BudgetProgress
```

La diferencia importante: `Button` pertenece al Design System. `ExpenseCard` pertenece al dominio de gastos.

---

## 16. Estados que debes diseñar

No diseñes solamente el "happy path". Cada pantalla debería contemplar:

### Loading

```
████████████
████████
██████████████
```

### Empty

```
        💸

Todavía no tienes gastos este mes.

Registra tu primer gasto
para comenzar a visualizar tus finanzas.

[ + Registrar gasto ]
```

### Error

```
No pudimos cargar tus gastos.

[ Intentar nuevamente ]
```

### Success

```
✓ Gasto agregado

₡2,500 · Alimentación
```

Ese feedback hace que la aplicación se sienta mucho más profesional.

---

## 17. Navegación

Para el MVP usaría únicamente:

- Dashboard
- Gastos
- Presupuesto
- Configuración

No más.

**En desktop:**

```
┌──────────────┐
│ 💰 Finanzas  │
│              │
│ Dashboard    │
│ Gastos       │
│ Presupuesto  │
│              │
│ ───────────  │
│ Configuración│
└──────────────┘
```

**En móvil:**

```
Inicio | Gastos | Presupuesto | Más
```

Y un botón flotante:

```
     ╭───╮
     │ + │
     ╰───╯
```

---

## 18. Roadmap que te recomiendo

No intentaría construir todo desde el principio.

### Fase 1 — Foundation

**Objetivo:** tener la aplicación funcionando.

- React + TypeScript + Vite
- Firebase
- Authentication
- Firestore
- React Router
- Design System base
- Layout
- Tema
- Responsive

**Resultado:**

```
Login → Dashboard vacío
```

### Fase 2 — Expenses

**Objetivo:** poder registrar y administrar gastos.

- Crear gasto
- Editar gasto
- Eliminar gasto
- Listar gastos
- Filtrar por mes
- Filtrar por categoría
- Categorías iniciales
- Validaciones
- Empty states

**Resultado:**

```
Crear gasto → Firestore → Lista de gastos
```

### Fase 3 — Dashboard

**Objetivo:** convertir los registros en información.

Implementar:

- Total gastado
- Presupuesto
- Disponible
- Promedio diario
- Distribución por categoría
- Evolución del gasto
- Mayor categoría
- Gastos hormiga

Esta fase es donde la aplicación empieza a tener verdadero valor.

### Fase 4 — Presupuestos

Agregar:

```
Presupuesto mensual

₡650,000

Vivienda       ₡150,000
Alimentación   ₡120,000
Transporte      ₡60,000
Ocio            ₡40,000
...
```

Y progreso:

```
Alimentación

₡120,000 / ₡150,000

████████████████░░░░ 80%
```

### Fase 5 — Analytics

Después puedes agregar:

```
Comparación mensual

Julio     ₡520,000
Agosto    ₡425,350
Variación
↓ 18.2% vs. julio
```

```
Tendencias

Alimentación  ↑ 12%
Ocio          ↓ 23%
Transporte    ↑ 4%
```

Esto transforma la app de "registrador de gastos" a "herramienta de análisis financiero personal".

### Fase 6 — Features futuras

Una vez que el MVP funcione:

- **Gastos recurrentes**
  ```
  🏠 Alquiler · ₡250,000 · Cada 1 del mes
  ```

- **Ingresos** (Salario, Freelance, Otros)

  Entonces podrías calcular:

  ```
  Ingresos       ₡1,000,000
  Gastos          ₡650,000
  ────────────────────────
  Disponible      ₡350,000
  ```

- **Métodos de pago** (Efectivo, Tarjeta, SINPE, Transferencia)

- **Exportar** CSV / Excel / PDF

- **Importación bancaria** (muchísimo más adelante)

---

## 19. Estructura general del producto

Yo lo conceptualizaría así:

```
                   ┌───────────────┐
                   │   Dashboard   │
                   └───────┬───────┘
                           │
            ┌──────────────┼──────────────┐
            ▼              ▼              ▼
        Gastos        Presupuesto      Analytics
            │              │              │
            ▼              ▼              ▼
        Firestore       Firestore       Derived data
```

Pero conceptualmente:

```
                   FINANZAS
                      │
       ┌──────────────┼──────────────┐
       │              │              │
     Gastos       Presupuesto     Insights
       │              │              │
       └──────────────┼──────────────┘
                      │
                  Dashboard
```

---

## 20. Mi recomendación de stack

Para este proyecto usaría:

| Área | Tecnología |
|------|-----------|
| Frontend | React |
| Lenguaje | TypeScript |
| Build | Vite |
| Routing | React Router |
| Estado servidor | TanStack Query |
| Backend | Firebase |
| Auth | Firebase Auth |
| DB | Firestore |
| Charts | Recharts |
| Forms | React Hook Form |
| Validación | Zod |
| Styling | Tailwind CSS |
| Testing | Vitest + Testing Library |
| E2E | Playwright |
| Deploy | Firebase Hosting |

> No necesitas Redux para esto.

---

## 21. La visión del MVP

Si tuviera que reducir todo el proyecto a una primera versión, haría solamente esto:

```
                    ┌──────────────┐
                    │   DASHBOARD  │
                    │              │
                    │ ₡425,350     │
                    │ Gastado      │
                    │              │
                    │ ███████░░░   │
                    │              │
                    │ Distribución │
                    │ por categoría│
                    │              │
                    │ Evolución    │
                    └──────┬───────┘
                           │
                     + Nuevo gasto
                           │
                           ▼
                    ┌──────────────┐
                    │    GASTO     │
                    │              │
                    │ ₡ ______     │
                    │              │
                    │ Categoría    │
                    │              │
                    │ Descripción  │
                    │              │
                    │ [Guardar]    │
                    └──────────────┘
```

Eso ya sería un producto funcional. Después añadiría presupuesto, comparación mensual e insights.

---

## 22. La decisión de producto más importante

No construiría la aplicación pensando:

> "Quiero almacenar mis gastos."

La construiría pensando:

> **"Quiero que una persona pueda entender su situación financiera en menos de 30 segundos."**

Eso cambia muchas decisiones de UX.

El flujo ideal sería:

```
Gasto → dato → análisis → insight → decisión
```

Y **no** simplemente:

```
Gasto → Firestore
```