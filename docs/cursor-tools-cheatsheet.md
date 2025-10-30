# Cursor Agents – Mini cheatsheet de herramientas

- codebase_search: búsqueda semántica por intención (repo/carpeta)
- grep: búsqueda exacta por patrón/símbolo (rápido, respeta .gitignore)
- read_file / list_dir / glob_file_search: lectura y navegación
- edit_file / apply_patch: ediciones atómicas con contexto
- read_lints: ver y corregir errores del linter post-edición
- todo_write: gestionar tareas (pending/in_progress/completed)
- run_terminal_cmd: comandos no interactivos con flags

Regla de oro:
1) Explorar amplio (codebase_search)
2) Afinar exacto (grep)
3) Editar mínimo (diff/edits) y validar (read_lints, tests)
