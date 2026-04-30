# Coverage Report — CensonSud Frontend
Fecha: 2026-04-30  |  Stack: TypeScript/React/Vite  |  Directorio: frontend

## 1. Resumen Ejecutivo

| Métrica | Valor |
|---------|-------|
| Estado | CRITICO |
| Cobertura total | 26% |
| Tests ejecutados | 1 |
| Tests pasaste | 1 |
| Tests fallidos | 0 |

**Evaluación General:** El proyecto frontend tiene cobertura mínima (26%). Solo se ejecutó 1 test exitosamente. La cobertura de componentes React es extremadamente baja.

## 2. KPIs Principales

| Indicador | Valor | Umbral | Estado |
|-----------|-------|--------|--------|
| Cobertura Statements | 26% | >=90% | FAIL |
| Cobertura Branches | 20% | >=80% | FAIL |
| Cobertura Functions | 9% | >=90% | FAIL |
| Cobertura Lines | 28% | >=90% | FAIL |
| Tests Totales | 1 | - | - |
| Tests Pasados | 1 | - | - |
| Tests Fallidos | 0 | 0 | OK |

## 3. Cobertura por Tipo de Métrica

**Statements:** Evalúa cuántas líneas de código ejecutables fueron cubiertas.
- Cobertura: 26%
- Total: 90 | Cubiertos: 23 | Sin cubrir: 67

**Branches:** Evalúa las ramificaciones lógicas (if/else).
- Cobertura: 20%
- Total: 40 | Cubiertos: 8 | Sin cubrir: 32

**Functions:** Evalúa las funciones/métodos cubiertos.
- Cobertura: 9%
- Total: 43 | Cubiertos: 4 | Sin cubrir: 39

**Lines:** Evalúa las líneas físicas del código.
- Cobertura: 28%
- Total: 82 | Cubiertos: 23 | Sin cubrir: 59

## 4. Cobertura por Archivo

| Archivo | %Stmts | %Branch | %Funcs | %Lines | Estado |
|---------|--------|---------|--------|--------|--------|
| src/App.tsx | 80.00 | 50.00 | 16.66 | 100.00 | WARN |
| src/components/Auth/LoginForm.tsx | 55.55 | 50.00 | 25.00 | 55.55 | FAIL |
| src/components/Auth/RegisterForm.tsx | 9.09 | 0.00 | 0.00 | 9.09 | FAIL |
| src/components/Layout/Navbar.tsx | 100.00 | 50.00 | 100.00 | 100.00 | WARN |
| src/components/Layout/ProtectedRoute.tsx | 80.00 | 50.00 | 100.00 | 80.00 | FAIL |
| src/components/Questions/QuestionForm.tsx | 5.55 | 0.00 | 0.00 | 5.88 | FAIL |
| src/components/Questions/QuestionList.tsx | 11.11 | 0.00 | 0.00 | 14.28 | FAIL |
| src/components/Results/ResultDetail.tsx | 50.00 | 100.00 | 0.00 | 50.00 | FAIL |
| src/components/Results/ResultList.tsx | 14.28 | 0.00 | 0.00 | 20.00 | FAIL |
| src/components/Tests/TestDetail.tsx | 20.00 | 0.00 | 0.00 | 20.00 | FAIL |
| src/components/Tests/TestForm.tsx | 11.11 | 0.00 | 0.00 | 11.11 | FAIL |
| src/components/Tests/TestList.tsx | 12.50 | 0.00 | 0.00 | 16.66 | FAIL |

**Análisis:** La cobertura más alta está en App.tsx (80%) y Navbar (100%). Los componentes de formulario (TestForm, QuestionForm) tienen cobertura muy baja (<12%). Los componentes de Results tienen 14-50%.

## 5. Tests Fallidos

No hay tests fallidos en el frontend.

## 6. Líneas Sin Cubrir

| Archivo | Líneas sin cubrir |
|---------|-------------------|
| src/App.tsx | 19-39 |
| src/components/Auth/LoginForm.tsx | 15-16, 29-40 |
| src/components/Auth/RegisterForm.tsx | 11-52 |
| src/components/Questions/QuestionForm.tsx | 10-54 |
| src/components/Questions/QuestionList.tsx | 11-25 |
| src/components/Results/ResultDetail.tsx | 9 |
| src/components/Results/ResultList.tsx | 10-17 |
| src/components/Tests/TestDetail.tsx | 12-33 |
| src/components/Tests/TestForm.tsx | 10-37 |
| src/components/Tests/TestList.tsx | 11-22 |

**Impacto:** La baja cobertura indica que casi ningún componente React individual ha sido probado. Esto representa un riesgo significativo para la calidad del frontend.

## 7. Recomendaciones

1. **Prioridad ALTA:** Agregar tests unitarios para todos los componentes de formulario (TestForm, QuestionForm, LoginForm, RegisterForm).
2. **Prioridad MEDIA:** Agregar tests para TestList, QuestionList, ResultList.
3. **Prioridad BAJA:** Considerar usar Storybook o компонент tests para coverage más granular.

## 8. Análisis QA

### Fortalezas
- Test básico de App.tsx pasa exitosamente
- Estructura de testing configurada correctamente con vitest + testing-library
- Configuración de jsdom environment correcta

### Debilidades
- Solo 1 test implementado para todo el frontend
- Cobertura extremely baja (9% en funciones)
- Ningún test para hooks (useAuth, useTests, useQuestions, useResults)
- Ningún test para API client

### Propuesta de Mejora
- Crear tests para cada componente individual de forma aislada
- Agregar tests para los custom hooks
- Implementar tests de integración para flujos de usuario

## 9. Metadata del Proyecto

| Campo | Valor |
|-------|-------|
| Proyecto | CensonSud Frontend |
| Directorio | frontend |
| Framework | React/Vite |
| Lenguaje | TypeScript |
| Fecha ejecución | 2026-04-30 18:39:00 |
| Duración | 9.54s |
| Coverage threshold | >=90% |

## 10. Output Completo

```
 RUN  v4.1.5 /workspace/5b1c0706-6f6e-4904-bc65-191cf99e2d2c/frontend
      Coverage enabled with v8

 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  18:39:18
   Duration  9.54s (transform 649ms, setup 480ms, import 1.04s, tests 216ms, environment 4.96s)

 % Coverage report from v8
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|-------------------
All files          |   25.55 |       20 |     9.3 |   28.04 |
 src               |      80 |       50 |   16.66 |     100 |
  App.tsx          |      80 |       50 |   16.66 |     100 | 19-39
 ...omponents/Auth |      30 |       25 |   11.11 |      30 |
  LoginForm.tsx    |   55.55 |       50 |      25 |   55.55 | 15-16,29-40
  RegisterForm.tsx |    9.09 |        0 |       0 |    9.09 | 11-52
 ...mponents/Layout|   85.71 |       50 |     100 |   85.71 |
  Navbar.tsx       |     100 |       50 |     100 |     100 | 16
  ...ctedRoute.tsx |      80 |       50 |     100 |      80 | 13
 ...ents/Questions |     7.4 |        0 |       0 |    8.33 |
  QuestionForm.tsx |    5.55 |        0 |       0 |    5.88 | 10-54
  QuestionList.tsx |   11.11 |        0 |       0 |   14.28 | 11-25
 ...onents/Results |   22.22 |        0 |       0 |   28.57 |
  ResultDetail.tsx |      50 |      100 |       0 |      50 | 9
  ResultList.tsx   |   14.28 |        0 |       0 |      20 | 10-17
 ...mponents/Tests |   13.63 |        0 |       0 |      15 |
  TestDetail.tsx   |      20 |        0 |       0 |      20 | 12-33
  TestForm.tsx     |   11.11 |        0 |       0 |   11.11 | 10-37
  TestList.tsx     |    12.5 |        0 |       0 |   16.66 | 11-22
-------------------|---------|----------|---------|---------|-------------------

=============================== Coverage summary ===============================
Statements   : 25.55% ( 23/90 )
Branches     : 20% ( 8/40 )
Functions    : 9.3% ( 4/43 )
Lines        : 28.04% ( 23/82 )
================================================================================
```

---
*Reporte generado por AI Factory QA Agent — 2026-04-30*
