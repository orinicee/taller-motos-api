# 🚀 Comandos para Subir a GitHub

## Paso 1: Inicializar Git (si no está inicializado)

```bash
git init
```

## Paso 2: Agregar todos los archivos

```bash
git add .
```

## Paso 3: Hacer el primer commit

```bash
git commit -m "Initial commit: API REST Taller de Motos"
```

## Paso 4: Crear el repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `taller-motos-api` (o el que prefieras)
3. **NO** marques "Initialize with README" (ya tenemos archivos)
4. Click en **Create repository**

## Paso 5: Conectar con GitHub y subir

```bash
git remote add origin https://github.com/orinicee/taller-motos-api.git
git branch -M main
git push -u origin main
```

**Nota:** Si tu repositorio tiene otro nombre, cambia `taller-motos-api` por el nombre que elegiste.

---

## 📋 Comandos Completos (Copia y Pega)

```bash
# Inicializar repositorio
git init

# Agregar archivos
git add .

# Primer commit
git commit -m "Initial commit: API REST Taller de Motos"

# Conectar con GitHub (cambia el nombre del repo si es diferente)
git remote add origin https://github.com/orinicee/taller-motos-api.git

# Cambiar a rama main
git branch -M main

# Subir a GitHub
git push -u origin main
```

---

## 🔐 Si GitHub te pide autenticación

Si te pide usuario y contraseña:
- **Usuario:** orinicee
- **Contraseña:** Usa un **Personal Access Token** (no tu contraseña de GitHub)

### Crear Personal Access Token:
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Selecciona permisos: `repo` (todos los permisos de repositorio)
4. Genera y copia el token
5. Úsalo como contraseña cuando git lo pida

---

## ✅ Verificar que se subió correctamente

Ve a: https://github.com/orinicee/taller-motos-api

Deberías ver todos tus archivos allí.
