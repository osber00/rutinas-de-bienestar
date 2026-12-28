---
name: "Rutinas de bienestar · CECAR"
description: "Cuaderno fotográfico para observar la intención pedagógica en los gestos de cuidado."
colors:
  primary: "#573d67"
  primary-deep: "#34223e"
  primary-hover: "#694f78"
  selected: "#eee4f4"
  accent: "#f4bb9f"
  accent-hover: "#ffd3bd"
  accent-ink: "#85452f"
  focus: "#934a31"
  paper: "#f7f1f4"
  surface: "#fffafd"
  ink: "#301f37"
  muted: "#655268"
  line: "#cfc0ce"
  control-line: "#9983a0"
  on-dark-muted: "#f4e8f5"
  feedback-correct: "#e4eee4"
  feedback-correct-border: "#7a9b80"
  feedback-revise: "#fce8df"
  feedback-revise-border: "#bc8069"
typography:
  display:
    fontFamily: "Bricolage, 'Trebuchet MS', sans-serif"
    fontWeight: 750
    lineHeight: 0.91
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage, 'Trebuchet MS', sans-serif"
    fontWeight: 750
    lineHeight: 1.06
    letterSpacing: "-0.027em"
  body:
    fontFamily: "system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.87rem"
    fontWeight: 700
    lineHeight: 1.6
  label-action:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 750
    lineHeight: 1.32
  caption:
    fontFamily: "system-ui, sans-serif"
    fontSize: "0.86rem"
    lineHeight: 1.6
rounded:
  badge: "3px"
  control: "5px"
  reveal: "6px"
  panel: "7px"
  frame: "9px"
  photo-note: "2rem"
spacing:
  tight: "0.55rem"
  control-gap: "0.65rem"
  paragraph-gap: "0.85rem"
  block: "1rem"
  section: "1.35rem"
  divider-gap: "3rem"
components:
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary-deep}"
    rounded: "{rounded.control}"
    typography: "{typography.label-action}"
  button-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    typography: "{typography.label-action}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    typography: "{typography.label-action}"
  button-references:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
  phase-current:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.ink}"
  photo-note:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-deep}"
    rounded: "{rounded.photo-note}"
  pin:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary-deep}"
    size: "2.85rem"
  pin-visited:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  exercise:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  option:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  option-selected:
    backgroundColor: "{colors.selected}"
  feedback-correct:
    backgroundColor: "{colors.feedback-correct}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  feedback-revise:
    backgroundColor: "{colors.feedback-revise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.frame}"
---

# Sistema de diseño: Rutinas de bienestar · CECAR

## Overview

**Creative North Star: "Cuaderno fotográfico de observación"**

La fotografía sitúa la mirada en un gesto de cuidado. Los marcadores y las notas invitan a detenerse, leer la escena y preguntarse qué intención pedagógica hay detrás del gesto.

El papel rosado, los filetes finos y los pies de foto discretos dan al recorrido el ritmo de un cuaderno. La ciruela sostiene los títulos compactos y el durazno señala dónde empezar y dónde mirar. En interiores, las fases y los encabezados comparten eje con los bloques de lectura y práctica.

**Key Characteristics:**
- Fotografías de rutinas cotidianas con un gesto de cuidado legible.
- Jerarquía editorial de títulos compactos y texto de lectura abierto.
- Anotaciones numeradas con acceso desde la foto y desde una guía textual.

## Colors

- **Ciruela:** bloques de apertura y transferencia, acciones sólidas y subrayados activos. La ciruela profunda enmarca el pie y da contraste al texto sobre durazno.
- **Durazno y terracota:** el durazno destaca la acción de entrada, el remate del título y los marcadores; la terracota identifica las cifras del índice, las fases y la guía, y marca el foco sobre fondos claros.
- **Papel rosado, superficie clara y tinta ciruela:** el papel da continuidad; la superficie distingue tarjetas y diálogos. El malva atenuado acompaña la lectura secundaria. El borde de los controles es más marcado que el de los divisores.
- **Lavanda, salvia y durazno suave:** la lavanda señala selección y organiza los paneles conceptuales; la salvia identifica el acierto y el durazno suave invita a revisar. Ambos resultados llevan borde y encabezado explícito.

## Typography

Bricolage se sirve localmente y da a titulares y cifras un trazo compacto. La tipografía del sistema se reserva para lectura, botones, navegación y pies de foto.

- **Portada:** título de peso 750, interlínea 0.91 y tamaño fluido (`clamp(3.25rem, 6.42vw, 6rem)`); se recalibra a 800 y 580 px. El subtítulo usa Bricolage de peso 650.
- **Interiores:** títulos con interlínea 1.06 y espaciado de letra de −0.027 em; el título de escena usa `clamp(2.55rem, 6vw, 5rem)`.
- **Lectura:** cuerpo de 1 rem con interlínea 1.6; la introducción de escena se limita a 65 caracteres de ancho (`65ch`). Pies de foto de 0.86 rem. Cifras tabulares en índice, fases, contadores y encabezados de ejercicio.

## Layout

El contenedor centrado tiene un máximo de 81 rem y márgenes fluidos (`min(100% - clamp(2rem, 9vw, 9rem), 81rem)`). La portada enfrenta texto y foto en proporción `0.92fr / 1.08fr`. El índice une tres capítulos con filetes; en aplicación, la foto 3:2 domina y la guía queda al costado.

Las fases y el encabezado de escena se centran sobre los bloques interiores, que también se centran dentro de sus anchos máximos. La introducción centra y equilibra sus líneas; preguntas y opciones siguen alineadas a la izquierda. El paginador, de hasta 68 rem, mantiene el contador en el eje central con las acciones en los extremos.

- **Hasta 800 px:** la navegación institucional pasa a una segunda fila y el índice a una sola columna.
- **Hasta 580 px:** portada, foto con guía, práctica de asociación y cierre se apilan; las fases ocupan todo el ancho y conservan sus etiquetas sin los prefijos numéricos.

## Elevation & Depth

El papel se ordena con filetes y cambios de tono. La sombra suave de la nota de portada (`0 4px 18px #34223e38`) y el aro ciruela de los marcadores los separan de la fotografía. El diálogo suma sombra (`0 18px 60px #34223e50`) y un velo ciruela translúcido (`#34223eb8`).

## Shapes

Esquinas cortas y bordes de 1 px: 5 px en botones y opciones, 6 px en tarjetas desplegables, 7 px en fotos y tarjetas de práctica y 9 px en portada y diálogo. Los círculos identifican marcadores y cierre; la nota de portada agrupa el signo más y su etiqueta en una cápsula de 2 rem.

## Components

- **Botones:** durazno para iniciar o contrastar, ciruela para avanzar o comprobar y contorno para retroceder o reiniciar. Comparten relleno de `.62rem 1.15rem` y altura mínima de `3rem`. El foco visible es un contorno de 3 px separado 4 px: terracota sobre papel, durazno sobre ciruela y claro con halo oscuro sobre foto.
- **Navegación:** el subrayado ciruela ubica el tema actual. Las fases centradas añaden fondo lavanda y filete inferior al paso actual y subrayan el enlace al pasar el puntero. El paginador combina «Anterior», un contador centrado y «Continuar».
- **Observación fotográfica:** la cápsula de portada abre una pregunta. En aplicación, cada marcador numerado y su fila en la guía abren el mismo diálogo. Al verlo, el círculo pasa de durazno a ciruela y la fila añade «Vista». Las fotos interiores mantienen un pie discreto.
- **Diálogo:** superficie clara, cierre circular y límite de altura con desplazamiento. La entrada breve, el pulso inicial de los marcadores y el despliegue de notas se suprimen con la preferencia de movimiento reducido.
- **Práctica:** tarjeta clara con encabezado y contador, opciones en botones y selección con fondo lavanda y borde ciruela reforzado. La retroalimentación aparece debajo de las opciones, en salvia para acierto o durazno suave para revisión, y explica el resultado.

## Do's and Don'ts

### Do:
- Conservar el gesto relevante dentro del recorte de cada fotografía, también en móvil.
- Mantener sincronizados el número del marcador y su nota en la guía textual.
- Identificar selección, visita y resultado con señales además del color.
- Usar los logos de CECAR en sus variantes para fondo claro y oscuro y el favicon del proyecto.

### Don't:
- Sustituir las fotografías de las escenas por ilustraciones vectoriales.
- Aplicar sombras a todas las tarjetas; el papel, los filetes y el tono organizan la lectura.
