# Contrato: Feature-Developer ↔ QA-Reviewer

## 📝 Contrato Formal Entre Agentes

Define el "handoff" formal entre ambos agentes para garantizar calidad, velocidad y trazabilidad.

---

## 📤 Feature-Developer ENVÍA a QA-Reviewer

### QUÉ INCLUYE LA ENTREGA

#### 1. Código Modificado (Detallado)
```
- Archivo(s) exacto(s): ruta completa
- Descripción: qué cambió
- Líneas: antes/después de cambio
- Contexto: por qué se cambió
```

#### 2. Contexto de Negocio
```
- Requerimiento: qué necesidad resuelve
- Audiencia: quién lo usará
- Alertas: qué puede fallar visualmente
```

#### 3. Archivos Involucrados (TODOS)
```
Ejemplo:
- c:\portafolio\components\Header.jsx líneas 10-20 (cambio navegación)
- c:\portafolio\App.css líneas 240-260 (nuevos estilos)
```

#### 4. Checklist Auto-Validación
```
- ✅ Testeado localmente sin errores
- ✅ Sigo convenciones del proyecto
- ✅ Sin breaking changes (validado)
- ✅ Código modular (≤80 líneas)
- ✅ Responsive: 480/768/1200px simulado
- ✅ Listo para QA
```

#### 5. Preguntas Específicas (si hay)
```
- "¿Se ve responsivo en iPhone 5 (480px)?"
- "¿El contacto es accesible para screen readers?"
- "[Otra pregunta técnica]"
```

### FORMATO DE ENTREGA

```markdown
## Feature: [Nombre Descriptivo]

### Cambios Implementados
- [c:\ruta\Archivo.jsx](c:\ruta\Archivo.jsx) líneas X-Y: [descripción]
- [c:\ruta\App.css](c:\ruta\App.css) líneas X-Y: [descripción]

### Contexto
Breve descripción de qué resuelve, quién lo usará, qué puede fallar.

### Archivos Todos Involucrados
- [c:\portafolio\components\Header.jsx](ruta) líneas 10-20
- [c:\portafolio\App.css](ruta) líneas 240-260

### Checklist Feature-Developer
- [x] Testeado localmente sin errores
- [x] Sigo convenciones (camelCase, kebab-case, etc)
- [x] Sin breaking changes (verificado)
- [x] Código modular (≤80 líneas/componente)
- [x] Responsive: 480/768/1200px validado
- [x] Listo para QA

### Preguntas QA
- ¿Se ve bien en mobile?
- [Otra pregunta]

---

→ **ENVIANDO A: qa-reviewer para validación** ✅
```

---

## 📥 QA-Reviewer DEVUELVE a Feature-Developer

### QUÉ INCLUYE EL REPORTE

#### 1. Status Claro & Decisión
```
✅ APROBADO → Listo para producción
🟡 CONDICIONADO → Necesita cambios menores
🔴 RECHAZADO → Problemas serios, reescribir
```

#### 2. Reporte Detallado (por categoría)
```
- Técnica: sintaxis, imports, lógica
- Visual: responsive, coherencia
- Accesibilidad: contraste, semantic HTML
- Performance: console errors, optimización
```

#### 3. Detalles de Issues
```
Si hay issue:
- Qué exactamente está mal (ubicación exacta)
- Impacto: qué se rompe
- Solución sugerida
```

#### 4. Testing Realizado
```
- Responsive: 480px ✅, 768px ✅, 1200px ✅
- Accesibilidad: ✅
- Performance: ✅
```

#### 5. Decisión Final
```
Si ✅: LISTO PARA PRODUCCIÓN
Si 🟡: Feedback claro + vuelve a Feature-Dev (ciclo rápido)
Si 🔴: Crear issue + vuelve a Feature-Dev para reescribir
```

### FORMATO DE REPORTE

```markdown
# QA Report: [Feature Name]

## 🎯 Status: ✅ APROBADO / 🟡 CONDICIONADO / 🔴 RECHAZADO

### Validación Técnica
- ✅ Sintaxis JSX: OK
- ✅ Imports/Exports: OK
- ✅ Props destructuring: OK
- ✅ Event handlers: OK

### Testing Lógico
- ✅ Flujo navegación (3 rutas): OK
- ✅ Formulario Contact: validación OK
- ✅ List rendering: keys únicos OK

### Responsive (Simulado)
- ✅ Mobile 480px: OK
- ✅ Tablet 768px: OK
- ✅ Desktop 1200px: OK

### Accesibilidad
- ✅ Contraste ≥4.5:1: OK
- ✅ Semantic HTML: OK
- ✅ Button padding ≥44px: OK

### Performance
- ✅ Sin console errors: OK
- ✅ Destructuring props: OK
- ✅ CSS: variablesreutilizadas OK

### Impresión Visual
"Excelente integración. Colores, tipografía y espaciado coherentes con existentes."

---

## Conclusión

| Campo | Valor |
|-------|-------|
| Feature | [Nombre] |
| Status | ✅ APROBADO |
| Revisor | QA-Reviewer |
| Fecha | [DATE] |

### Próximo Paso
→ **LISTO PARA PRODUCCIÓN ✅**
```

---

## 🔄 Ciclo Completo (Flujo de Trabajo)

```
USER REQUEST
"Agregar sección Testimoniales"
        ↓
┌──────────────────────────────────┐
│   FEATURE-DEVELOPER              │
│ • Analiza requerimiento           │
│ • Crea componente Testimonial.jsx │
│ • Edita App.jsx, App.css          │
│ • Valida: sin errors, responsive  │
│ • Completa checklist              │
│ • Prepara entrega detallada       │
└──────────────┬───────────────────┘
               │ ENTREGA:
               │ - Código + cambios
               │ - Checklist ✅
               │ - Preguntas específicas
               ↓
┌──────────────────────────────────┐
│   QA-REVIEWER                    │
│ • Recibe entrega                  │
│ • Revisa: técnica + visual        │
│ • Simula: mobile/tablet/desktop   │
│ • Valida: responsive + accesible  │
│ • Redacta reporte QA              │
│ • Decide: ✅/🟡/🔴               │
└──────────────┬───────────────────┘
               │ SI ✅ APROBADO:
               │ └→ "LISTO PRODUCCIÓN"
               │
               │ SI 🟡 CONDICIONADO:
               │ └→ "Feedback específico"
               │    └→ Vuelta a Feature-Dev
               │
               │ SI 🔴 RECHAZADO:
               │ └→ "Critical issues"
               │    └→ Vuelta a Feature-Dev (reescribir)
               ↓
┌──────────────────────────────────┐
│   DEPLOY / PRODUCCIÓN             │
│   (si status = ✅)                │
└──────────────────────────────────┘
```

---

## 📋 Matriz de Responsabilidades

| Responsabilidad | Feature-Dev | QA-Reviewer | Usuario |
|-----------------|------------|------------|---------|
| Desarrolla feature | ✅ | - | - |
| Código sigue convenciones | ✅ | Valida | - |
| Testing local | ✅ | - | - |
| Responsive validation | ✅ | ✅ | - |
| Accesibilidad check | ✅ | ✅ | - |
| Aprobación final | - | ✅ | - |
| Decisión merge | - | ✅ | - |
| Deploy | - | - | ✅ |

---

## ⏱️ SLAs (Service Level Agreements)

| Etapa | Owner | Target | Críterico |
|-------|-------|--------|-----------|
| Feature Development | Feature-Developer | 30-60 min | Completar checklist |
| QA Review | QA-Reviewer | 15-30 min | Reporte con status |
| **TOTAL** | **Ambos** | **45-90 min** | Feature en producción |

---

## 🚨 Caminos de Escalación

```
ESCENARIO 1: Feature-Dev dice "No puedo hacerlo"
→ Consultar a User para clarificar requerimiento
→ QA-Reviewer elige: status RECHAZADO o CONDICIONADO

ESCENARIO 2: QA-Reviewer encuentra critical issue
→ Reporte y feedback específico
→ Feature-Dev recibe y reintenta (ciclo rápido)

ESCENARIO 3: Ambos en desacuerdo
→ Consultar a User
→ Documentar decisión en CHANGELOG
```

---

## ✅ Firma Digital (Contrato Aceptado)

```
Agente Principal: Portfolio-Feature-Developer
Responsabilidades: Implementación + código limpio + testing local
Firma: Implementado ✅
Fecha: 31-Mar-2026
Version: 1.0

---

Subagente: Portfolio-QA-Reviewer
Responsabilidades: Validación + testing + aprobación
Firma: Implementado ✅
Fecha: 31-Mar-2026
Version: 1.0

---

Proyecto: Portfolio-Copilot
Stack: React 18.2 + Vite + CSS puro
Objetivo: Portafolio profesional narrativo
Crítica: ALTA (conversión recruitment)

Contrato Status: ✅ ACTIVO
```

---

## 📞 Referencia Rápida

**Invocar Feature-Developer cuando**:
- Necesitas nueva feature o mejora
- Hay bug que arreglar
- Refactor de componente

**Invocar QA-Reviewer cuando**:
- Feature-Dev dice "¡terminé!"
- Necesitas validación visual
- Revisión de cambios antes de deploy

**Status esperados**:
- ✅ = Procede a producción
- 🟡 = Vuelve a Feature-Dev (rápido)
- 🔴 = Reescribir desde cero

