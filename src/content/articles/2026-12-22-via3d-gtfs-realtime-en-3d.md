---
title: "Cómo visualizar 100 trenes en 3D en tiempo real con GTFS-Realtime, Python y Three.js"
slug: "via3d-gtfs-realtime-en-3d"
date: "2026-12-22"
pillar: "proyectos"
tags: "Python, Three.js, MapLibre GL, GTFS-Realtime, Arquitectura"
summary: "Lecciones de arquitectura al construir Via3D: cómo reconciliar posiciones ruidosas de Cercanías Madrid en Python/SQLite y renderizarlas a 60 FPS en el navegador."
readingTime: "4 min"
relatedProjectPath: "/projects/via3d"
relatedProjectLabel: "Explorar arquitectura de Via3D"
---

Cuando empecé **Via3D**, el objetivo era claro: transformar los datos abiertos **GTFS** y **GTFS-Realtime** de Renfe en un mapa 3D vivo de Cercanías Madrid (~100 trenes simultáneos sobre 12 líneas y 95 estaciones), sin que el navegador ni el backend colapsaran.

## El problema real: los datos en tiempo real son ruidosos

Un feed GTFS-Realtime no es una animación suave a 60 FPS. En producción te encuentras con:

- Trenes cuya posición llega con retraso o salta entre actualizaciones.
- Entidades que desaparecen temporalmente de un snapshot y vuelven en el siguiente.
- Diferencias entre la geometría teórica de la vía (`shapes.txt`) y la coordenada GPS reportada.

Si envías esos datos crudos al frontend, los trenes "teletransportan" o se salen de la vía.

## Reconciliación ligera en Python + SQLite

En lugar de montar un clúster pesado, diseñé un backend con la **biblioteca estándar de Python** y **SQLite**:

1. **Proyección sobre la vía:** Cada posición recibida se proyecta sobre la polilínea de su ruta para mantener el tren siempre alineado con el trazado real.
2. **Estado e interpolación:** El frontend recibe snapshots limpios con velocidad estimada y progreso sobre el tramo, lo que permite interpolar el movimiento suavemente en **Three.js** sobre **MapLibre GL**.
3. **Verificación automatizada:** Toda la lógica crítica (parseo GTFS, reconciliación de posiciones e incidencias) está cubierta por **~155 tests** entre `pytest` y `Vitest`.

## Qué aprendí construyéndolo

- **Menos dependencias, menos fallos:** Usar la biblioteca estándar de Python redujo el consumo de memoria y simplificó el despliegue en Docker.
- **Separar dominio de renderizado:** Mantener la reconciliación geográfica en el backend hace que el cliente WebGL solo se preocupe de interpolar y dibujar.

Si quieres ver el sistema en funcionamiento o revisar el detalle técnico completo, puedes explorar la ficha del proyecto o escribirme directamente.
