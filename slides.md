---
theme: default
lang: es
title: 'Economía Básica · Parte 2 — Invertir para dormir en paz'
info: 'Mesa redonda · 60 minutos · 3 moderadores + equipo'
transition: slide-left
mdc: true
colorSchema: light
favicon: 'data:,'
class: cover
fonts:
  sans: Inter
  mono: monospace
  local: [Inter, monospace]
---

Mesa Redonda · 60 Minutos

# Economía Básica · Parte 2

Invertir con sentido común para hacer crecer tus ahorros y dormir en paz.

<div class="journey"><span>Repaso (4m)</span><span>Mapa Riesgo</span><span>6 Debates Agrupados (~49m)</span><span>Fiscalidad</span><span>Cierre y QR</span></div>

<div class="columns columns-3">

<div>

**1. Educación, no asesoría**

Divulgación entre compañeros; cada situación es única.

</div>

<div>

**2. Cero preguntas “tontas”**

Si suena a jerga bancaria, nos paráis al momento.

</div>

<div>

**3. Mesa abierta (3 + equipo)**

Intervenid libremente en cada bloque de debate.

</div>

</div>

<div class="credits">

Formación realizada conjuntamente por [Cristian Suárez](https://github.com/CrisKrus), [Raúl Padilla Delgado](https://github.com/raulpadilladelgado) y [Mario S. Pinto Miranda](https://github.com/Marius9595).

</div>

<!--
Inicio rápido · Min 00:00 – 01:30 (1,5 min)

**Objetivo**

Presentación relámpago (90 segundos): dar la bienvenida, recordar el disclaimer y saltar directos al contenido.

**Qué decir**

¡Bienvenidos a Economía Básica Parte 2! Hoy es formato mesa redonda: nosotros tres lanzamos los bloques, pero la gracia es debatir entre todos.

Aviso rápido: esto es educación financiera entre compañeros, no asesoramiento personalizado, y no hay ninguna pregunta básica. ¡Vamos al lío!

**Reparto de roles**

Moderador 1 abre y recuerda las 3 reglas; Moderadores 2 y 3 saludan en 10 segundos.

**Pregunta al equipo**

A mano alzada rápida: ¿quién invierte ya algo y quién viene desde cero?

**A vigilar**

No pasar de 1,5 minutos aquí para proteger el tiempo de los debates.
-->

---
layout: default
title: 'Repaso Parte 1'
class: session-slide
---

<p class="eyebrow"><span>Resumen exprés · 4 min</span> <span>Supuesto de partida</span></p>

# Orden antes que rentabilidad

Para debatir hoy **partimos del supuesto** de que ya tienes cubiertos los deberes de la Parte 1:

<div class="columns columns-2">

<div>

✓

### Foto financiera clara

Sabes cuánto entra, cuánto sale y tienes prorrateados los gastos anuales.

</div>

<div>

✓

### Deudas bajo control

Sin créditos caros ni cuotas que ahoguen tu margen mensual.

</div>

<div>

✓

### Colchón de emergencia intacto

3 a 6 meses de gastos esenciales disponibles sin riesgo.

</div>

<div>

✓

### Margen real de ahorro

Dinero que NO necesitas a corto plazo y puedes poner a trabajar.

</div>

</div>

> “
> Invertir no arregla una economía desordenada. Y antes de buscar rentabilidad fuera, tu primera gran inversión siempre eres tú.

<!--
Punto de partida · Min 01:30 – 05:30 (4 min)

**Objetivo**

En 4 minutos dejar claro el punto de partida (Parte 1 superada) y pasar al mapa de inversiones.

**Qué decir**

En la Parte 1 vimos los 6 indicadores de salud financiera: ingresos, gastos, colchón, ratio de deuda, ratio de ahorro y capacidad de reacción.

Hoy partimos del supuesto de que esa base está cubierta: tienes tu colchón intacto y un excedente mensual que no necesitas mañana.

Si alguien aún está construyendo su colchón, esta charla le servirá de mapa para cuando llegue el momento, pero sin saltarse la casilla de salida.

**Reparto de roles**

Moderador 1 resume los 4 puntos en 2 minutos; Moderador 3 lanza una pregunta rápida de transición.

**Pregunta al equipo**

¿Alguien cambió algún hábito tras hacer su foto financiera en la Parte 1?

**A vigilar**

Mantenerlo en 4 minutos exactos; no reabrir toda la Parte 1.
-->

---
layout: default
title: 'Mapa Rentabilidad vs. Riesgo'
class: compact
---

Mapa antes del debate

# Rentabilidad esperada vs. Riesgo

Haz clic en cualquier fila para ir a su bloque de debate

<table class="w-full text-left border-collapse text-xs sm:text-sm">
<thead>
<tr>
<th>Activo / Vehículo</th>
<th>Bloque de debate</th>
<th>Riesgo</th>
<th>Rentabilidad</th>
<th>Horizonte</th>
<th>¿Te deja dormir?</th>
</tr>
</thead>
<tbody>
<tr @click="$slidev.nav.go(4)" @keydown.enter.stop.prevent="$slidev.nav.go(4)" @keydown.space.stop.prevent="$slidev.nav.go(4)" aria-label="Ir al bloque de Cuentas remuneradas y Bonos" role="link" tabindex="0">
<td>Cuentas remuneradas y Bonos</td>
<td>
<span>1 · Liquidez y Renta Fija</span>
</td>
<td>Muy bajo – Bajo</td>
<td>Baja (≈ inflación)</td>
<td>0 – 5 años</td>
<td>Sí (ideal colchón/calma)</td>
</tr>
<tr @click="$slidev.nav.go(5)" @keydown.enter.stop.prevent="$slidev.nav.go(5)" @keydown.space.stop.prevent="$slidev.nav.go(5)" aria-label="Ir al bloque de Fondos, ETFs y Roboadvisors" role="link" tabindex="0">
<td>Fondos, ETFs y Roboadvisors</td>
<td>
<span>2 · Motor Tranquilo</span>
</td>
<td>Medio (diversificado)</td>
<td>Media – Alta (L/P)</td>
<td>5 – 10+ años</td>
<td>Muy buena (piloto automático)</td>
</tr>
<tr @click="$slidev.nav.go(5)" @keydown.enter.stop.prevent="$slidev.nav.go(5)" @keydown.space.stop.prevent="$slidev.nav.go(5)" aria-label="Ir al bloque de Acciones individuales" role="link" tabindex="0">
<td>Acciones individuales</td>
<td>
<span>2 · Motor Tranquilo</span>
</td>
<td>Medio – Alto</td>
<td>Alta (con dispersión)</td>
<td>5 – 10+ años</td>
<td>Media (requiere estudio)</td>
</tr>
<tr @click="$slidev.nav.go(6)" @keydown.enter.stop.prevent="$slidev.nav.go(6)" @keydown.space.stop.prevent="$slidev.nav.go(6)" aria-label="Ir al bloque de Ladrillo / Vivienda" role="link" tabindex="0">
<td>Ladrillo / Vivienda</td>
<td>
<span>3 · El Ladrillo</span>
</td>
<td>Medio – Alto (ilíquido)</td>
<td>Moderada (neta gastos)</td>
<td>10+ años</td>
<td>Depende de deuda y gestión</td>
</tr>
<tr @click="$slidev.nav.go(7)" @keydown.enter.stop.prevent="$slidev.nav.go(7)" @keydown.space.stop.prevent="$slidev.nav.go(7)" aria-label="Ir al bloque de Oro y materias primas" role="link" tabindex="0">
<td>Oro y materias primas</td>
<td>
<span>4 · Otros Activos</span>
</td>
<td>Medio – Alto</td>
<td>Refugio (sin flujo caja)</td>
<td>Largo plazo</td>
<td>Buena como complemento</td>
</tr>
<tr @click="$slidev.nav.go(7)" @keydown.enter.stop.prevent="$slidev.nav.go(7)" @keydown.space.stop.prevent="$slidev.nav.go(7)" aria-label="Ir al bloque de Bitcoin y Criptomonedas" role="link" tabindex="0">
<td>Bitcoin y Criptomonedas</td>
<td>
<span>4 · Otros Activos</span>
</td>
<td>Muy alto</td>
<td>Muy variable</td>
<td>Largo / Especulativo</td>
<td>Solo con % pequeño</td>
</tr>
<tr @click="$slidev.nav.go(7)" @keydown.enter.stop.prevent="$slidev.nav.go(7)" @keydown.space.stop.prevent="$slidev.nav.go(7)" aria-label="Ir al bloque de Mercados privados (Startups/PE)" role="link" tabindex="0">
<td>Mercados privados (Startups/PE)</td>
<td>
<span>4 · Otros Activos</span>
</td>
<td>Alto (ilíquido)</td>
<td>Alta (incierta)</td>
<td>7 – 10+ años</td>
<td>Baja si necesitas liquidez</td>
</tr>
<tr @click="$slidev.nav.go(8)" @keydown.enter.stop.prevent="$slidev.nav.go(8)" @keydown.space.stop.prevent="$slidev.nav.go(8)" aria-label="Ir al bloque de Futuros, Cortos y Trading" role="link" tabindex="0">
<td>Futuros, Cortos y Trading</td>
<td>
<span>5 · Especulación</span>
</td>
<td>Extremo</td>
<td>Asimétrica (pérdidas &gt; capital)</td>
<td>Minutos – Meses</td>
<td>No es para dormir en paz</td>
</tr>
</tbody>
</table>

**Ley básica:** Rentabilidad y riesgo siempre viajan juntos. Si alguien promete alta rentabilidad “sin riesgo”, desconfía.

<!--
Visión global · Min 05:30 – 08:00 (2,5 min)

**Objetivo**

Mostrar en 2,5 minutos la escalera completa de menor a mayor riesgo antes de entrar en los 6 debates.

**Qué decir**

Aquí tenéis el mapa completo ordenado de menor a mayor riesgo, agrupado en los bloques que vamos a debatir hoy.

Arriba: liquidez y renta fija. En el centro: el motor tranquilo (fondos, ETFs, roboadvisors y acciones) y el ladrillo. Abajo: activos alternativos como oro, Bitcoin o mercados privados, y la zona puramente especulativa.

Recordad: si alguien os ofrece mucha rentabilidad sin riesgo, o no veis el riesgo oculto o es un engaño.

**Reparto de roles**

Moderador 2 presenta la tabla de arriba abajo en 2 minutos y da paso al Debate 1.

**Pregunta al equipo**

Viendo toda la escalera, ¿qué bloque tenéis más ganas de destripar hoy?

**A vigilar**

No quedarse aquí debatiendo cada fila; saltar rápido al Bloque 1 donde ya corre el reloj de debate.
-->

---
layout: default
title: 'Debate 1 · Cuentas y Bonos'
class: session-slide
---

<p class="eyebrow"><span>Debate 1 · Zona Estabilidad (Riesgo bajo)</span> <span>Colchón y corto plazo</span></p>

# Cuentas remuneradas y Bonos

El primer paso sensato: sacar el dinero parado del 0% sin asumir sustos bursátiles.

<div class="columns columns-2">

<div>

Cuentas remuneradas / Monetarios

### El “parking” de tu colchón

- Liquidez diaria para emergencias o gastos cercanos.
- Cubiertas por el FGD (hasta 100.000 €/titular y banco en UE).
- **Letra pequeña:** tipos temporales, topes y retención si el IBAN es extranjero.

</div>

<div>

Bonos y Letras del Tesoro (Renta Fija)

### Tú eres el banco que presta

- Prestas dinero a un Estado o empresa a cambio de un interés.
- **Mito “nunca baja”:** si vendes antes del vencimiento y suben los tipos, el precio cae.
- Actúan como amortiguador en carteras diversificadas.

</div>

</div>

<div class="debate">

Pregunta para la mesa (6 min)

¿Cuánto dinero dejamos en la cuenta corriente al 0% por pura pereza, y por qué tanta gente se asustó cuando bajó la “renta fija”?

</div>

<!--
Debate 1 · Estabilidad · Min 08:00 – 14:00 (6 min)

**Objetivo**

Debatir en 6 minutos cómo rentabilizar el colchón sin riesgo y desmontar el mito de que la renta fija nunca oscila.

**Qué decir**

Agrupamos aquí las dos herramientas más tranquilas: cuentas remuneradas (y fondos monetarios) por un lado, y bonos/Letras del Tesoro por otro.

La cuenta remunerada no te hace rico, pero evita que tu colchón pierda tanto poder de compra al 0% en el banco de siempre.

En los bonos, tú prestas dinero. Ojo al nombre “renta fija”: es fija si esperas al vencimiento; si suben los tipos de interés y vendes antes, tu bono viejo vale menos.

**Reparto de roles**

Moderador 1 explica cuentas remuneradas y FGD. Moderador 2 aclara el efecto balancín de los bonos y Letras del Tesoro. Moderador 3 pregunta al público qué usan para su colchón.

**Pregunta al equipo**

¿Quién tiene ya su colchón en cuenta remunerada o Letras, y qué os frenó (o animó) a dar el paso?

**A vigilar**

6 minutos es el tiempo justo para este bloque sencillo; no alargarlo comparando promociones concretas de bancos.
-->

---
layout: default
title: 'Debate 2 · Fondos, ETF, Roboadvisor y Acciones'
class: compact
---

<p class="eyebrow"><span>Debate 2 · El corazón de la inversión a largo plazo</span> <span>Manual vs. Automatizado vs. Selección</span></p>

# Fondos, ETFs, Roboadvisors y Acciones

Cuatro formas de invertir en empresas: desde el piloto automático total hasta elegir compañía por compañía.

<div class="columns columns-2">

<div>

### 1. Fondos de inversión

Traspasables ES

**Indexados** (replican un índice con comisiones mínimas) vs. **gestión activa** (más caros). En España puedes traspasar entre fondos sin tributar hasta reembolsar.

</div>

<div>

### 2. ETFs (Fondos cotizados)

Cotizan al segundo

Cestas diversificadas que se compran en bolsa como una acción. Muy baratos y globales, pero en España **no tienen traspaso exento**.

</div>

<div>

### 3. Roboadvisors

Piloto automático

Gestores automatizados (Indexa, MyInvestor, Finizens…) que crean tu cartera de fondos indexados según tu perfil de riesgo y la **reequilibran solos** a cambio de una comisión baja.

</div>

<div>

### 4. Acciones individuales

Más concentración

Ser copropietario de una empresa concreta. Sin comisión de gestión anual, pero exige tiempo, análisis y asumir que una empresa puede caer mucho más que un índice.

</div>

</div>

<div class="debate">

Debate abierto (11 min)

¿Qué preferís: delegar en un Roboadvisor por comodidad, montaros vuestros propios fondos/ETFs, o elegir acciones de empresas que conocéis?

</div>

<!--
Debate 2 · Motor Tranquilo · Min 14:00 – 25:00 (11 min)

**Objetivo**

Debate central de 11 minutos: comparar el enfoque indexado manual, la comodidad del Roboadvisor y el riesgo de elegir acciones sueltas.

**Qué decir**

Aquí está el corazón de “dormir en paz”. En lugar de buscar la aguja en el pajar, los fondos indexados y ETFs te permiten comprar el pajar entero.

¿Y qué es un Roboadvisor? Es un gestor automatizado: respondes un test de riesgo, te asigna una cartera diversificada de fondos indexados (renta variable + renta fija) y él solo ajusta los pesos cuando el mercado sube o baja. Pagas un poquito más que haciéndolo tú a mano, pero te quitas toda gestión y tentaciones.

En el otro extremo están las acciones individuales: tienes el control total y cero comisiones de gestión, pero si concentras mucho en pocas empresas (o en tu propia empresa/sector), el riesgo sube.

**Reparto de roles**

Moderador 1 presenta Fondos vs ETFs y la aportación periódica automática (DCA). Moderador 2 explica qué aporta un Roboadvisor frente a hacerlo manual. Moderador 3 abre el debate sobre acciones individuales y planes de acciones de empresa.

**Pregunta al equipo**

Si mañana la bolsa cae un 20% durante un año entero, ¿en cuál de estas 4 opciones dormiríais más tranquilos y en cuál caeríais en la tentación de tocar cosas?

**A vigilar**

Este es el bloque más largo (11 min): asegurarse de dar voz tanto a los 3 moderadores como a varios asistentes.
-->

---
layout: default
title: 'Debate 3 · El Ladrillo'
class: compact
---

<p class="eyebrow"><span>Debate 3 · Clásico en España · Activo ilíquido</span> <span>Emoción vs. Números</span></p>

# El ladrillo: ¿tu casa es una inversión?

En España nos educan con el “alquilar es tirar el dinero”, pero una vivienda no siempre es el mejor negocio financiero.

<div class="columns columns-2">

<div>

<p class="eyebrow"><span>Cuándo NO suele tener sentido</span> <span>Ejemplo común</span></p>

### Comprar “por inercia” o a corto plazo

Compras un piso de 250.000 € por presión social, pagas ~25.000 € a fondo perdido en impuestos y gastos (ITP/IVA, notaría) y te mudas en 4 años por trabajo o familia.

**Al alquilarlo:** tras IBI, comunidad, seguros, derramas, meses vacíos e IRPF, un 6% bruto suele quedarse en ~3% neto… con todo tu capital atado a un solo activo.

</div>

<div>

<p class="eyebrow"><span>Cuándo SÍ tiene sentido</span> <span>Ejemplo común</span></p>

### Estabilidad larga o apalancamiento prudente

Sabes que vas a vivir +10 años en la misma ciudad y fijas una hipoteca asumible: congelas tu mayor gasto mensual frente a subidas de alquiler y ganas estabilidad vital.

**Como inversión pura:** solo si los números salen siendo conservador (descontando todos los gastos) y usando financiación barata sin ahogar tu liquidez.

</div>

</div>

<div class="debate">

Debate abierto (9 min)

Tu vivienda habitual, ¿es una inversión financiera… o un bien de consumo que te da tranquilidad vital?

</div>

<!--
Debate 3 · Inversión Real · Min 25:00 – 34:00 (9 min)

**Objetivo**

Debate de 9 minutos sobre la cultura del ladrillo en España usando dos ejemplos muy cotidianos.

**Qué decir**

En España tenemos grabado a fuego que alquilar es tirar el dinero. Pero si ponemos los números encima de la mesa, el ladrillo tiene cara A y cara B.

Tu vivienda habitual no te paga rentas mientras vives en ella y tiene gastos fijos (IBI, comunidad, reformas, intereses). Primero es una decisión de estilo de vida y luego financiera.

Ahí tenéis dos casos reales: comprar con gastos del 10% para mudarte en 4 años suele destruir ahorro; en cambio, comprar a +10 años con hipoteca fija asumible te blinda frente a subidas del alquiler.

**Reparto de roles**

Moderador 1 plantea el coste de oportunidad de la entrada. Moderador 2 desglosa los gastos ocultos del alquiler/compra. Moderador 3 defiende cuándo sí compensa comprar y modera las posturas de la sala.

**Pregunta al equipo**

Con 60.000 € ahorrados hoy, ¿dormiríais más tranquilos usándolos de entrada en un piso o teniéndolos invertidos y líquidos mientras alquiláis?

**A vigilar**

Tema estrella en cualquier empresa: controlar el reloj de 9 minutos porque todos querrán opinar.
-->

---
layout: default
title: 'Debate 4 · Oro, Bitcoin y Privados'
class: compact
---

<p class="eyebrow"><span>Debate 4 · Activos alternativos y alta volatilidad</span> <span>Refugio, descentralización e iliquidez</span></p>

# Oro, Bitcoin/Criptos y Mercados Privados

Más allá de bolsa y bonos: activos que no generan flujo de caja o que exigen bloquear tu dinero durante años.

<div class="columns columns-3">

<div>

Oro y materias primas

### El refugio milenario

- Reserva de valor histórica ante crisis e inflación.
- **No produce nada:** no da dividendos ni intereses; solo vale lo que otro pague mañana.
- Útil como complemento pequeño (5–10%), no como motor único.

</div>

<div>

Bitcoin y Criptomonedas

### Volatilidad y convicción

- No es igual Bitcoin que miles de tokens o *memecoins*.
- Caídas del 60–80%, riesgo de custodia/estafas y FOMO.
- **Regla:** solo un porcentaje pequeño que no te quite el sueño.

</div>

<div>

Mercados privados

### Startups, PE y Crowdfunding

- Empresas no cotizadas o proyectos inmobiliarios.
- **Iliquidez total:** capital bloqueado 7–10 años.
- Que no cotice a diario no significa riesgo cero.

</div>

</div>

<div class="debate">

Debate abierto (9 min)

Entre el oro de toda la vida, Bitcoin como “oro digital” o invertir en startups/crowdfunding: ¿qué papel (y qué % máximo) les daríais en una cartera sensata?

</div>

<!--
Debate 4 · Otros Activos · Min 34:00 – 43:00 (9 min)

**Objetivo**

Comparar en 9 minutos tres activos fuera de la bolsa tradicional: el oro como refugio clásico, Bitcoin/criptos por su volatilidad y los mercados privados por su iliquidez.

**Qué decir**

Cuando salimos de acciones, bonos y pisos entramos en el terreno de los activos alternativos. Aquí juntamos tres mundos muy distintos: el oro, las criptomonedas y los mercados privados.

El oro lleva siglos protegiendo patrimonio en momentos de incertidumbre o inflación, pero tiene una pega: un lingote no fabrica nada ni reparte dividendos.

Bitcoin busca ser ese refugio escaso en versión digital, pero con una volatilidad brutal y mucho ruido alrededor (sobre todo cuando nos vamos a altcoins o memecoins).

Y los mercados privados (startups, venture capital, crowdfunding) suenan muy exclusivos, pero implican tener el dinero atrapado 7-10 años y asumir que muchos proyectos fracasan.

**Reparto de roles**

Moderador 2 explica el oro y los mercados privados (iliquidez). Moderador 3 lanza el contraste con Bitcoin/criptos (FOMO vs tesis a largo plazo). Moderador 1 modera qué porcentaje máximo tiene sentido destinar aquí.

**Pregunta al equipo**

¿Alguno invierte en oro (físico o ETC), criptos o crowdfunding? ¿Os ayuda a diversificar o os genera más pendiente del móvil?

**A vigilar**

Evitar debates técnicos interminables sobre blockchain o minería; centrarse en el tamaño de la posición y la tranquilidad.
-->

---
layout: default
title: 'Debate 5 · Futuros, Cortos y Trading'
class: session-slide
---

<p class="eyebrow"><span>Debate 5 · Zona Especulación (Riesgo extremo)</span> <span>Lo opuesto a dormir en paz</span></p>

# Futuros, posiciones en corto y Trading

Herramientas profesionales de cobertura que, usadas para especular a corto plazo, queman dinero y salud mental.

<div class="columns columns-3">

<div>

### Futuros y apalancamiento

Contratos a plazo operando con dinero prestado. Multiplica ganancias… y **multiplica pérdidas** (puedes perder más de lo aportado).

</div>

<div>

### Ponerse en corto

Apostar a que un activo bajará. Ganancia máxima del 100%, pero **pérdida teóricamente ilimitada** si el precio se dispara.

</div>

<div>

### Day Trading

Entrar y salir en horas compitiendo contra algoritmos. Los propios brókers avisan por ley: **~75–85% de minoristas pierden dinero**.

</div>

</div>

<div class="debate">

Debate abierto (6 min)

Si alguien ganase de verdad tanto dinero haciendo trading desde un coche de lujo… ¿por qué vive de vender cursos en redes?

</div>

<!--
Debate 5 · Especulación · Min 43:00 – 49:00 (6 min)

**Objetivo**

Explicar en 6 minutos qué son futuros, cortos y trading, y vacunar contra el marketing de gurús.

**Qué decir**

Cerramos la escalera del riesgo con el trío que más dinero quema entre particulares: futuros, cortos y trading diario.

Un futuro es un acuerdo a plazo (nació para cubrir precios reales, como aerolíneas o agricultores), pero con apalancamiento te permite apostar 10.000 € poniendo 1.000 €. Si gira en contra, te barren.

Ponerse en corto es vender algo prestado esperando recomprarlo más barato: si sube mucho, las pérdidas no tienen techo. Y en day trading compites contra superordenadores pagando comisiones e impuestos en cada giro.

**Reparto de roles**

Moderador 1 define futuros y cortos en lenguaje llano. Moderador 2 recuerda el aviso legal de CNMV/ESMA (75–85% pierden). Moderador 3 dinamiza con el humor sobre los cursos de redes sociales.

**Pregunta al equipo**

¿A cuántos os salen anuncios cada semana prometiendo “vivir del trading con 15 minutos al día”?

**A vigilar**

Mantenerlo en 6 minutos y respetar si alguien hace trading por ocio dejando claro que es especulación, no ahorro.
-->

---
layout: default
title: 'Debate 6 · Fiscalidad y Financia Europa'
class: compact
---

<p class="eyebrow"><span>Debate 6 · Impuestos e incentivos por residencia</span> <span>RDL 29/2026 · Pendiente reglamento (&lt; feb. 2027)</span></p>

# Fiscalidad en España y Cuenta Financia Europa

<div class="columns columns-3">

<div>

**1. Base del ahorro**

Tributas al vender o cobrar dividendos: **19%** hasta 6.000 €, **21%** hasta 50.000 €, **23%** hasta 200.000 € (hasta 30%).

</div>

<div>

**2. Traspaso de fondos**

En España cambias de fondo sin pagar impuestos hasta reembolsar (en acciones/ETFs/criptos cada venta tributa).

</div>

<div>

**3. Pérdidas y extranjero**

Compensas pérdidas hasta 4 años. Brókers extranjeros requieren declaración manual y **Modelo 720** (>50.000 €).

</div>

</div>

<div class="columns columns-3">

<div class="span-2">

<p class="eyebrow"><span>Novedad por residencia: Cuenta Financia Europa</span> <span>Similar a ISA (UK) o PEA (Francia)</span></p>

- **Diferimiento:** compras, vendes y rotas acciones/ETFs europeos dentro sin tributar hasta retirar.
- **Exención a 5 años:** **100% exento** en los primeros 10.000 € de ganancia (cupo vitalicio) y **20% exento** en el exceso (dividendos sí tributan cada año).
- **Condiciones:** acciones UE/EEE o fondos/ETFs con **≥ 70% europeo** (fuera S&P 500 y MSCI World). Tope **150.000 €** (1 cuenta/persona). Crea también el *SIALP Financia Europa* (10.000 €/año 100% exento a 5 años).

</div>

<div>

Ejemplo: 30.000 € a 6 años

Con **20.000 € de ganancia**:

<p class="eyebrow"><span>ETF S&P 500</span> <span>4.080 € IRPF</span></p>

<p class="eyebrow"><span>Financia Europa</span> <span>1.560 € IRPF</span></p>

<p class="eyebrow"><span>Ahorro fiscal</span> <span>2.520 €</span></p>

</div>

</div>

<div class="debate">

Debate abierto (8 min)

¿Compensa renunciar al mercado de EE. UU. por ahorrarte esos impuestos, o conviene usarla solo para la pata europea de tu cartera?

</div>

<!--
Debate 6 · Impuestos · Min 49:00 – 57:00 (8 min)

**Objetivo**

Explicar en 8 minutos las reglas fiscales básicas en España y debatir el impacto real de la nueva Cuenta Financia Europa.

**Qué decir**

Quitémosle el miedo a Hacienda con tres reglas: pagas por tramos (desde el 19%) solo al vender o cobrar dividendos, los fondos españoles son traspasables sin tributar, y si usas brókers extranjeros te toca meterlo a mano en la Renta.

Además, donde resides importa: en España se convalidó en noviembre de 2026 (RDL 29/2026) la Cuenta Financia Europa, pendiente aún del reglamento de Hacienda y registro de la CNMV antes de febrero de 2027.

Te permite rotar acciones y ETFs europeos sin tributar y, pasados 5 años, deja exentos al 100% los primeros 10.000 € de ganancia y al 20% el resto (hasta 150.000 € aportados), pero exige invertir al menos un 70% en Europa (fuera S&P 500 y MSCI World).

En el ejemplo de 30.000 € a 6 años con 20.000 € de ganancia, te ahorras 2.520 € en impuestos frente a un ETF del S&P 500.

**Reparto de roles**

Moderador 2 resume la fiscalidad general y la Cuenta Financia Europa + SIALP. Moderador 3 lanza el debate: “¿y si EE. UU. rinde más que Europa en esos 6 años?”. Moderador 1 recuerda no elegir una inversión solo por motivos fiscales.

**Pregunta al equipo**

Viendo el ejemplo de los 2.520 € de ahorro fiscal, ¿la usaríais en 2027 para vuestra parte europea o preferís un fondo global sin restricciones geográficas?

**A vigilar**

Dejar 3 minutos finales para la diapositiva de cierre y preguntas abiertas.
-->

---
layout: default
title: 'Cierre, Partes 3-4 y QR'
class: compact
---

La serie continúa · Recursos

# Próximas sesiones y tus herramientas

Turno libre de preguntas

<div class="columns columns-2">

<div>

Parte 3

### Economía de Empresa

Cómo funciona un negocio por dentro: facturación, márgenes, caja y decisiones.

</div>

<div>

Parte 4

### Entiende tu Nómina

Bruto vs. neto, IRPF, Seguridad Social, pagas y retribución flexible sin misterio.

</div>

</div>

<div class="columns columns-2">

<div class="resource">

<img class="qr" src="/qr/radiografia.svg" alt="Código QR: radiografia" />

<div>

Creada por Cristian y Raúl

### Radiografía Financiera

Evalúa en minutos tus ratios de ahorro, deuda y colchón de emergencia.

[salud.thechillfinance.es ↗](https://salud.thechillfinance.es/)

</div>

</div>

<div class="resource">

<img class="qr" src="/qr/patrimonio.svg" alt="Código QR: patrimonio" />

<div>

App inspirada en la herramienta anterior

### Gestión de Patrimonio y Radiografía

Centraliza tu foto financiera y haz seguimiento ordenado de tu patrimonio.

[finanzas-personales-sepia-six.vercel.app ↗](https://finanzas-personales-sepia-six.vercel.app/)

</div>

</div>

</div>

<!--
Cierre y Q&A · Min 57:00 – 60:00 (3 min)

**Objetivo**

Anunciar las Partes 3 y 4, dejar proyectados los QR y responder las últimas preguntas antes de cerrar en el minuto 60.

**Qué decir**

Para cerrar: seguimos con la Parte 3 (Economía de Empresa) y la Parte 4 (Entiende tu Nómina). Decidnos qué dudas queréis ver en cada una.

Tenéis en pantalla los QR de la Radiografía Financiera (por Cristian y Raúl) y la app de Gestión de Patrimonio inspirada en ella. ¡Muchas gracias y abrimos preguntas finales!

**Reparto de roles**

Moderador 1 anuncia Partes 3 y 4; Moderadores 2 y 3 señalan los QR y responden las últimas dudas en ping-pong.

**Pregunta al equipo**

¿Qué duda concreta queréis que resolvamos en la sesión de Nóminas o Economía de Empresa, y qué pregunta os queda de hoy?

**A vigilar**

Dejar esta pantalla proyectada al acabar para que la gente escanee los QR al salir.
-->
