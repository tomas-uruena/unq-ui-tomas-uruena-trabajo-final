# Palabra a palabra

Juego de palabras encadenadas desarrollado con React, TypeScript y Vite.

El objetivo es formar la cadena más larga posible antes de que se termine el
tiempo. Cada nueva palabra debe existir en el diccionario, no haberse usado en
la partida y comenzar con la última letra de la palabra anterior. Cada letra
válida suma un punto.

## Requisitos

- Node.js y npm.
- Conexión a Internet para validar las palabras con la API de la cátedra.

## Descargar e instalar

Cloná el repositorio y entrá a la carpeta del proyecto:

```bash
git clone https://github.com/tomas-uruena/unq-ui-tomas-uruena-trabajo-final.git
cd unq-ui-tomas-uruena-trabajo-final/final-project
npm ci
```

También podés usar `npm install` en lugar de `npm ci` para instalar las
dependencias.

## Ejecutar localmente

Desde `final-project`, iniciá el servidor de desarrollo:

```bash
npm run dev
```

Abrí en el navegador la dirección que indique Vite en la terminal.

## Otros comandos

```bash
npm run build  # Genera la versión de producción en dist/
npm run lint   # Ejecuta ESLint
npm run preview # Previsualiza la versión de producción
```

## Funcionalidades

- Partidas con 15 segundos para cada turno válido.
- Si la validación de una palabra responde después de que el contador llegue a
  cero, la palabra se suma únicamente si fue enviada dentro de esos 15 segundos
  y la API confirma que existe. Esto evita que una demora de red haga perder una
  palabra ya enviada a tiempo.
- Puntaje acumulado y visualización de la cadena de palabras.
- Avisos para palabras inexistentes, repetidas o que no respetan el
  encadenamiento.
- Pantalla de fin de partida con el resultado.
- Ranking local con las 10 mejores partidas, guardado en el navegador.
