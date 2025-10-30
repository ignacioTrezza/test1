# Prompt estructurado (plantilla) para la demo

Rol/Contexto: TypeScript estricto, Node 20, estilo claro, sin comentarios superfluos.
Tarea: Implementá `normalizeUser(input)` en `src/normalizeUser.ts`.
Constraints: sin `any`, no mutar input, sin dependencias nuevas, fechas en UTC.
Criterios de aceptación:
- Pasa todos los tests en `tests/normalizeUser.test.ts`.
- Maneja `null/undefined` input (debe lanzar error claro).
- Email válido por regex simple; en inválido lanza error.
- `id` debe ser número finito; acepta strings numéricos.
- `createdAt` acepta ISO string o epoch en ms; debe ser `Date` válida.
Salida: Solo el edit del archivo indicado.
