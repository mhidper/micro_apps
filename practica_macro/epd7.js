/* EPD 7 · Bloque VI · Economía Abierta: Balanza de Pagos y Paridad Descubierta (Sesión 15) */
(function () {
  'use strict';
  var fmt = MP.fmt, fr = MP.fr, eq = MP.eq, C = MP.COL;

  function num(id, texto, sol, o) {
    var q = { id: id, tipo: 'num', texto: texto, sol: sol, dec: 2, unidad: '' };
    for (var k in o) q[k] = o[k];
    return q;
  }
  function opc(R, id, texto, correcta, incorrectas, o) {
    var todas = [{ t: correcta, ok: true }].concat(incorrectas.map(function (t) { return { t: t.t || t, ok: false, msg: t.msg }; }));
    var b = R.barajar(todas);
    var q = { id: id, tipo: 'opc', texto: texto, opciones: b.map(function (x) { return x.t; }), correcta: 0, erroresOpc: {} };
    b.forEach(function (x, i) { if (x.ok) q.correcta = i; else if (x.msg) q.erroresOpc[i] = x.msg; });
    for (var k in o) q[k] = o[k];
    return q;
  }
  function sep(html) { return { tipo: 'sep', html: html }; }
  function e0(x) { return fmt(x, 0); }
  function e2(x) { return fmt(x, 2); }
  function e4(x) { return fmt(x, 4); }
  function s0(x) { return (x > 0 ? '+' : '') + fmt(x, 0); }
  function s2(x) { return (x > 0 ? '+' : '') + fmt(x, 2); }
  function pu(x) { return fmt(x * 100, 2) + '%'; }

  /* =====================================================================
     GUÍA INTERACTIVA DE SUBBALANZAS DE LA BALANZA DE PAGOS
     (Se muestra abierta en la portada de EPD 7 y desplegable dentro de cada
     ejercicio de Balanza de Pagos para que el alumno no confunda partidas.)
     ===================================================================== */
  function guiaSubbalanzasHTML(abierta, esAyuda) {
    return '<details class="guia-bp' + (esAyuda ? ' ayuda' : '') + '"' + (abierta ? ' open' : '') + '>' +
      '<summary><span>📘 Guía rápida: ¿qué va en cada subbalanza de la Balanza de Pagos?</span><span class="guia-chev"></span></summary>' +
      '<div class="guia-cuerpo">' +
        '<p class="guia-regla"><b>Regla contable fundamental (convención Sesión 15 / Blanchard):</b> ' +
        '<b>(CC + CK) + CF ≡ 0</b> (con Errores y Omisiones = 0). En <b>CC</b> y <b>CK</b>, signo <span class="bp-pos">(+)</span> = ingreso del exterior y <span class="bp-neg">(−)</span> = pago al exterior. ' +
        'En <b>CF</b>, signo <span class="bp-pos">(+)</span> = <b>entrada neta de capital</b> (financiación recibida del exterior) y <span class="bp-neg">(−)</span> = <b>salida neta de capital</b> (préstamo al exterior).</p>' +
        '<div class="guia-grid">' +
          '<div class="guia-card">' +
            '<h3>1. Cuenta Corriente (CC) · Economía real</h3>' +
            '<ul>' +
              '<li><b>Bienes (Mercancías):</b> compraventa física de productos (automóviles, aceite, vino, gas, petróleo, maquinaria).</li>' +
              '<li><b>Servicios:</b> intangibles y <b>turismo/viajes</b> (un turista extranjero en España es exportación de servicios <span class="bp-pos">+</span>; transporte, ingeniería, software, licencias cloud).</li>' +
              '<li><b>Rentas primarias:</b> remuneración del capital y del trabajo (<b>intereses</b> de la deuda exterior, <b>dividendos</b> de filiales, salarios transfronterizos).</li>' +
              '<li><b>Rentas secundarias:</b> transferencias <b>corrientes</b> sin contrapartida (<b>remesas</b> de trabajadores, ayudas humanitarias, aportación corriente al presupuesto de la UE).</li>' +
            '</ul>' +
            '<div class="guia-ojo"><b>¡Ojo!</b> Los <b>intereses y dividendos</b> van a <i>Rentas primarias</i> (CC), nunca a la Cuenta Financiera. Lo que va a CF es la compra/venta del bono o de la empresa.</div>' +
          '</div>' +
          '<div class="guia-card cf">' +
            '<h3>3. Cuenta Financiera (CF) · Flujos de capital</h3>' +
            '<ul>' +
              '<li><b>Inversión directa (IED):</b> compra o ampliación de fábricas/empresas buscando <b>control y gestión duradera (≥ 10% del capital)</b>.</li>' +
              '<li><b>Inversión de cartera:</b> compraventa de títulos negociables sin ánimo de control: <b>bonos del Estado, cédulas hipotecarias, obligaciones y acciones (&lt; 10%)</b>.</li>' +
              '<li><b>Otra inversión:</b> <b>préstamos interbancarios</b>, créditos comerciales, depósitos bancarios en el extranjero y saldos TARGET2.</li>' +
              '<li><b>Reservas:</b> variación de divisas extranjeras (dólares, oro, DEG) en poder del Banco Central.</li>' +
            '</ul>' +
            '<div class="guia-ojo"><b>¡Ojo!</b> Si <b>CC + CK &lt; 0</b> (necesidad de financiación), el país <b>importa capital (CF &gt; 0)</b>. Si <b>CC + CK &gt; 0</b> (capacidad), <b>exporta capital (CF &lt; 0)</b>.</div>' +
          '</div>' +
          '<div class="guia-card ck full">' +
            '<h3>2. Cuenta de Capital (CK) · Transferencias de capital y activos no producidos</h3>' +
            '<ul>' +
              '<li><b>Transferencias de capital sin contrapartida destinadas a inversión:</b> fondos estructurales y de cohesión de la UE (<b>FEDER</b>, fondos <b>Next Generation EU</b> para infraestructuras o digitalización) y condonaciones de deuda.</li>' +
              '<li><b>Activos no producidos no financieros:</b> compraventa de patentes, marcas registradas, derechos de autor o permisos de emisión de CO₂.</li>' +
            '</ul>' +
            '<div class="guia-ojo"><b>Trampa frecuente:</b> <i>Cuenta de Capital (CK)</i> ≠ <i>Cuenta Financiera (CF)</i>. Los fondos europeos NextGen son transferencias a fondo perdido (<b>CK</b>), no préstamos ni compra de bonos (<b>CF</b>).</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</details>';
  }

  MP.registrarEPD({
    id: 'epd7', num: 7,
    titulo: 'Economía abierta: Balanza de Pagos y Paridad Descubierta (UIP)',
    sesiones: 'Sesión 15',
    resumen: 'Clasificación rigurosa de partidas en cada subbalanza, cierre por partida doble, transformación exterior de España (2007 vs. 2026) y arbitraje cambiario (UIP).',
    guiaHtml: guiaSubbalanzasHTML(true, false)
  });

  /* Helper SVG para gráfico de barras con valores positivos y negativos */
  function svgBarrasSigno(o) {
    var W = o.w || 540, H = o.h || 340;
    var m = { l: 58, r: 16, t: 28, b: 64 };
    var pw = W - m.l - m.r, ph = H - m.t - m.b;
    var vals = [0];
    o.items.forEach(function (it) {
      if (it.v2 !== undefined) { vals.push(it.v1, it.v2); }
      else vals.push(it.v);
    });
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
    var span = Math.max(20, mx - mn);
    var yMin = mn < 0 ? mn - span * 0.16 : 0;
    var yMax = mx > 0 ? mx + span * 0.16 : 0;
    function Y(v) { return m.t + (1 - (v - yMin) / (yMax - yMin)) * ph; }
    var y0 = Y(0);
    var s = '<svg class="graf" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + MP.esc(o.titulo || 'Gráfico') + '" xmlns="http://www.w3.org/2000/svg">';
    // Rejilla horizontal simple
    var nT = 5, step = (yMax - yMin) / nT;
    var pot = Math.pow(10, Math.floor(Math.log10(step)));
    var norm = step / pot;
    var nice = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * pot;
    for (var t = Math.ceil(yMin / nice) * nice; t <= yMax + 1e-9; t += nice) {
      var yt = Y(t);
      s += '<line x1="' + m.l + '" y1="' + yt.toFixed(1) + '" x2="' + (m.l + pw) + '" y2="' + yt.toFixed(1) + '" stroke="' + (Math.abs(t) < 1e-6 ? C.axis : C.grid) + '" stroke-width="' + (Math.abs(t) < 1e-6 ? 1.5 : 1) + '"/>';
      s += '<text x="' + (m.l - 8) + '" y="' + (yt + 4).toFixed(1) + '" text-anchor="end" class="g-tick">' + MP.esc(fmt(t, 0)) + '</text>';
    }
    var n = o.items.length;
    var doble = o.items[0] && o.items[0].v2 !== undefined;
    var bw = doble ? Math.min(28, pw / n * 0.34) : Math.min(48, pw / n * 0.52);
    o.items.forEach(function (it, i) {
      var cx = m.l + pw * (i + 0.5) / n;
      function dibujaBarra(xCenter, val, col) {
        var top = val >= 0 ? Y(val) : y0;
        var h = Math.max(1.5, Math.abs(Y(val) - y0));
        s += '<rect x="' + (xCenter - bw / 2).toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + col + '" rx="3"/>';
        var ty = val >= 0 ? (top - 5) : (top + h + 13);
        s += '<text x="' + xCenter.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" style="font-size:11.5px;font-weight:700;fill:' + C.navy + '">' + MP.esc(s0(val)) + '</text>';
      }
      if (doble) {
        dibujaBarra(cx - bw * 0.56, it.v1, o.col1 || C.crimson);
        dibujaBarra(cx + bw * 0.56, it.v2, o.col2 || C.cobalt);
      } else {
        dibujaBarra(cx, it.v, it.color || (it.v >= 0 ? C.teal : C.crimson));
      }
      var lns = String(it.etq).split('\n');
      lns.forEach(function (ln, li) {
        s += '<text x="' + cx.toFixed(1) + '" y="' + (m.t + ph + 18 + li * 14).toFixed(1) + '" text-anchor="middle" style="font-size:12px;font-weight:600;fill:' + C.navy + '">' + MP.esc(ln) + '</text>';
      });
    });
    s += '<line x1="' + m.l + '" y1="' + m.t + '" x2="' + m.l + '" y2="' + (m.t + ph) + '" stroke="' + C.axis + '" stroke-width="1.3"/>';
    if (o.ylab) s += '<text x="' + m.l + '" y="16" class="g-lab" style="font-size:12.5px">' + MP.esc(o.ylab) + '</text>';
    s += '</svg>';
    if (o.leyenda) s += MP.leyenda(o.leyenda);
    return s;
  }

  /* =====================================================================
     EJERCICIO 1 · CLASIFICACIÓN DE PARTIDAS EN LA BALANZA DE PAGOS
     Banco de 24 operaciones reales cubriendo las 8 subbalanzas y sus trampas
     ===================================================================== */
  var BANCO_BP = [
    // --- BIENES ---
    {
      cat: 'bienes',
      texto: 'Una bodega de La Rioja exporta vino a restaurantes de Nueva York por importe de 120.000 €.',
      correcta: 'Cuenta Corriente · Bienes (signo +)',
      malas: [
        { t: 'Cuenta Corriente · Servicios (signo +)', msg: 'El vino es una mercancía física que cruza la frontera, por lo que va en Bienes, no en Servicios.' },
        { t: 'Cuenta Corriente · Rentas primarias (signo +)', msg: 'Las rentas primarias recogen salarios, intereses y dividendos, no ventas de mercancías.' },
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: 'No se está comprando ni ampliando ninguna empresa, sino vendiendo un producto físico (Bienes).' }
      ],
      pista: 'Pregúntese si lo que cruza la frontera es un producto físico (mercancía), un intangible o un activo financiero.',
      explica: 'La venta al exterior de una mercancía física (vino) es una exportación de <b>Bienes</b> dentro de la <b>Cuenta Corriente</b>, con signo <b>positivo (+)</b> porque genera ingresos de divisas.'
    },
    {
      cat: 'bienes',
      texto: 'Una eléctrica española importa gas natural licuado de Argelia y Estados Unidos por valor de 45 M€.',
      correcta: 'Cuenta Corriente · Bienes (signo −)',
      malas: [
        { t: 'Cuenta Corriente · Servicios (signo −)', msg: 'La energía (petróleo, gas) es un bien físico comerciable; se registra en la Balanza de Bienes (Mercancías).' },
        { t: 'Cuenta de Capital (signo −)', msg: 'La Cuenta de Capital recoge transferencias de capital (como fondos UE) y activos no producidos, no compras de materias primas.' },
        { t: 'Cuenta Financiera · Otra inversión (signo −)', msg: 'La compra de gas es una transacción real de mercancías (CC · Bienes), no un préstamo ni depósito financiero.' }
      ],
      pista: 'Las importaciones energéticas (gas, crudo) son compras de mercancías físicas.',
      explica: 'El gas natural licuado es una mercancía física importada: se registra en <b>Cuenta Corriente · Bienes</b> con signo <b>negativo (−)</b> (salida de divisas por pago al exterior).'
    },
    {
      cat: 'bienes',
      texto: 'Una planta automovilística situada en Vigo vende vehículos fabricados en España a concesionarios alemanes por 80 M€.',
      correcta: 'Cuenta Corriente · Bienes (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: 'Aunque la fábrica pertenezca a una multinacional, la venta de coches fabricados en España al exterior es una exportación de Bienes.' },
        { t: 'Cuenta Corriente · Servicios (signo +)', msg: 'Los automóviles son mercancías tangibles (Bienes), no servicios.' },
        { t: 'Cuenta de Capital (signo +)', msg: 'Los vehículos vendidos al exterior son bienes producidos, no activos no producidos ni transferencias de capital.' }
      ],
      pista: 'Fíjese en la operación concreta: se venden vehículos fabricados en España a compradores residentes en Alemania.',
      explica: 'Es una exportación de mercancías: <b>Cuenta Corriente · Bienes</b> con signo <b>positivo (+)</b>. La propiedad de la fábrica no cambia que el flujo sea una venta de bienes.'
    },
    // --- SERVICIOS ---
    {
      cat: 'servicios',
      texto: 'Un grupo de turistas alemanes gasta 18.000 € en hoteles, restaurantes y museos durante sus vacaciones en Sevilla.',
      correcta: 'Cuenta Corriente · Servicios (signo +)',
      malas: [
        { t: 'Cuenta Corriente · Bienes (signo +)', msg: 'El turismo y los viajes se contabilizan siempre en Servicios (turismo), aunque incluyan consumo en restaurantes.' },
        { t: 'Cuenta Corriente · Rentas secundarias (signo +)', msg: 'Las rentas secundarias son transferencias sin contrapartida; aquí los turistas pagan a cambio de alojamiento y ocio.' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo +)', msg: 'No hay compraventa de bonos ni acciones; es un ingreso real por prestación de servicios turísticos.' }
      ],
      pista: 'El gasto de visitantes no residentes dentro del país equivale a exportar servicios turísticos.',
      explica: 'El turismo receptivo se anota en <b>Cuenta Corriente · Servicios</b> con signo <b>positivo (+)</b>: es uno de los grandes motores del superávit exterior español.'
    },
    {
      cat: 'servicios',
      texto: 'Una pyme andaluza paga 6.000 € por licencias anuales de software en la nube (cloud) a una tecnológica estadounidense.',
      correcta: 'Cuenta Corriente · Servicios (signo −)',
      malas: [
        { t: 'Cuenta Corriente · Bienes (signo −)', msg: 'El software en la nube y los servicios informáticos son intangibles: pertenecen a la balanza de Servicios.' },
        { t: 'Cuenta de Capital (signo −)', msg: 'Solo la compra definitiva de una patente o marca registrada va a CK; pagar suscripciones/licencias de uso anual es un Servicio.' },
        { t: 'Cuenta Corriente · Rentas primarias (signo −)', msg: 'No es una retribución de capital (intereses/dividendos) ni un salario, sino la compra de un servicio tecnológico.' }
      ],
      pista: 'Pagar por uso de software, consultoría, transporte o seguros al extranjero es importar un servicio.',
      explica: 'Las suscripciones tecnológicas y servicios informáticos comprados a no residentes van en <b>Cuenta Corriente · Servicios</b> con signo <b>negativo (−)</b>.'
    },
    {
      cat: 'servicios',
      texto: 'Una firma española de ingeniería factura 12 M€ por diseñar y supervisar una línea ferroviaria en Colombia.',
      correcta: 'Cuenta Corriente · Servicios (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: 'La empresa española no está comprando una participación empresarial en Colombia, sino cobrando honorarios por prestar un servicio técnico.' },
        { t: 'Cuenta de Capital (signo +)', msg: 'La Cuenta de Capital solo registra transferencias de capital sin contrapartida o compra de patentes; aquí hay prestación de un servicio remunerado.' },
        { t: 'Cuenta Corriente · Rentas primarias (signo +)', msg: 'Los honorarios de ingeniería son prestación de servicios no turísticos, no dividendos ni intereses.' }
      ],
      pista: 'Los servicios no turísticos (ingeniería, consultoría, arquitectura, telecomunicaciones) prestados al exterior generan ingresos en Servicios.',
      explica: 'Es una exportación de servicios no turísticos: <b>Cuenta Corriente · Servicios</b> con signo <b>positivo (+)</b>.'
    },
    // --- RENTAS PRIMARIAS ---
    {
      cat: 'rentas_prim',
      texto: 'El Tesoro español paga 40 M€ en concepto de intereses anuales de Bonos del Estado en manos de fondos japoneses.',
      correcta: 'Cuenta Corriente · Rentas primarias (signo −)',
      malas: [
        { t: 'Cuenta Financiera · Inversión de cartera (signo −)', msg: '¡Trampa clásica! La compra/venta del bono va a Inversión de cartera (CF), pero los INTERESES que paga el bono cada año van a Rentas primarias (CC).' },
        { t: 'Cuenta Corriente · Rentas secundarias (signo −)', msg: 'Los intereses tienen contrapartida económica (remuneran el capital prestado), por lo que son Rentas primarias, no secundarias.' },
        { t: 'Cuenta Financiera · Otra inversión (signo −)', msg: 'Los pagos de intereses son rentas del capital (CC · Rentas primarias), no amortización del principal del préstamo.' }
      ],
      pista: 'Distinga entre el principal financiero (compra del bono → CF) y el rendimiento periódico que genera (intereses → CC).',
      explica: 'Los intereses de la deuda pública pagados a tenedores extranjeros remuneran el factor capital: van en <b>Cuenta Corriente · Rentas primarias</b> con signo <b>negativo (−)</b>.'
    },
    {
      cat: 'rentas_prim',
      texto: 'Un banco español repatría 25 M€ en dividendos generados por su filial comercial en Brasil.',
      correcta: 'Cuenta Corriente · Rentas primarias (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: '¡Cuidado! Abrir o ampliar la filial fue IED (CF), pero los DIVIDENDOS que genera esa filial son rentas del capital (CC · Rentas primarias).' },
        { t: 'Cuenta Corriente · Rentas secundarias (signo +)', msg: 'Los dividendos remuneran el capital invertido (Rentas primarias), no son transferencias gratuitas sin contrapartida.' },
        { t: 'Cuenta Corriente · Servicios (signo +)', msg: 'Los dividendos son rentas de la inversión, no cobros por servicios financieros.' }
      ],
      pista: 'Los dividendos e intereses siempre son retribución del capital invertido.',
      explica: 'Los dividendos cobrados del exterior por residentes españoles se anotan en <b>Cuenta Corriente · Rentas primarias</b> con signo <b>positivo (+)</b>.'
    },
    {
      cat: 'rentas_prim',
      texto: 'Un ingeniero residente en Sevilla cobra 4.500 € de salario mensual por trabajar como técnico fronterizo para una empresa situada en Gibraltar.',
      correcta: 'Cuenta Corriente · Rentas primarias (signo +)',
      malas: [
        { t: 'Cuenta Corriente · Rentas secundarias (signo +)', msg: 'Un salario remunera el factor trabajo (con contrapartida laboral), por tanto es Renta primaria, no una remesa ni transferencia.' },
        { t: 'Cuenta Corriente · Servicios (signo +)', msg: 'Las remuneraciones de asalariados transfronterizos se contabilizan específicamente en Rentas primarias (rentas del trabajo).' },
        { t: 'Cuenta de Capital (signo +)', msg: 'Los salarios son ingresos corrientes por trabajo, no transferencias de capital.' }
      ],
      pista: 'Las Rentas primarias incluyen la remuneración de los dos factores productivos: trabajo (salarios fronterizos) y capital (intereses y dividendos).',
      explica: 'Las rentas del trabajo cobradas por residentes procedentes de empleadores no residentes van a <b>Cuenta Corriente · Rentas primarias</b> con signo <b>positivo (+)</b>.'
    },
    // --- RENTAS SECUNDARIAS ---
    {
      cat: 'rentas_sec',
      texto: 'Un trabajador residente en Madrid envía una remesa de 400 € a su familia en Ecuador para gastos cotidianos.',
      correcta: 'Cuenta Corriente · Rentas secundarias (signo −)',
      malas: [
        { t: 'Cuenta Corriente · Rentas primarias (signo −)', msg: 'Las remesas familiares no remuneran trabajo ni capital del destinatario: son transferencias sin contrapartida (Rentas secundarias).' },
        { t: 'Cuenta Financiera · Otra inversión (signo −)', msg: 'No es un préstamo que vaya a devolverse ni un depósito a nombre del remitente, sino una transferencia corriente sin contrapartida.' },
        { t: 'Cuenta de Capital (signo −)', msg: 'Las remesas destinadas al consumo/gastos cotidianos son transferencias corrientes (Rentas secundarias), no de capital.' }
      ],
      pista: 'Es un envío de dinero al exterior para consumo familiar sin recibir ningún bien, servicio ni título financiero a cambio.',
      explica: 'Las remesas de emigrantes/inmigrantes son transferencias corrientes sin contrapartida: <b>Cuenta Corriente · Rentas secundarias</b> con signo <b>negativo (−)</b>.'
    },
    {
      cat: 'rentas_sec',
      texto: 'El Gobierno español transfiere 30 M€ de ayuda humanitaria de emergencia (alimentos y medicinas sin reembolso) a un país afectado por un seísmo.',
      correcta: 'Cuenta Corriente · Rentas secundarias (signo −)',
      malas: [
        { t: 'Cuenta Corriente · Bienes (signo −)', msg: 'La contrapartida contable de una donación corriente sin reembolso (ayuda humanitaria) se anota en Rentas secundarias.' },
        { t: 'Cuenta Financiera · Otra inversión (signo −)', msg: 'Como la ayuda es sin reembolso, no genera ningún derecho de cobro ni deuda; por tanto no es un activo financiero.' },
        { t: 'Cuenta de Capital (signo −)', msg: 'La ayuda humanitaria para consumo inmediato (alimentos/medicinas) es una transferencia corriente (Rentas secundarias), no inversión en infraestructuras.' }
      ],
      pista: 'Transferencia gratuita sin reembolso destinada a consumo o emergencia inmediata.',
      explica: 'La cooperación y ayuda humanitaria corriente sin contrapartida se registra en <b>Cuenta Corriente · Rentas secundarias</b> con signo <b>negativo (−)</b>.'
    },
    {
      cat: 'rentas_sec',
      texto: 'España realiza su aportación anual ordinaria de 1.200 M€ al presupuesto corriente de funcionamiento de la Unión Europea.',
      correcta: 'Cuenta Corriente · Rentas secundarias (signo −)',
      malas: [
        { t: 'Cuenta de Capital (signo −)', msg: '¡Ojo! Los fondos UE recibidos para infraestructuras (FEDER/NextGen) van a CK, pero las cuotas ordinarias al presupuesto corriente de la UE van a Rentas secundarias (CC).' },
        { t: 'Cuenta Corriente · Rentas primarias (signo −)', msg: 'No remunera trabajo ni capital; es una transferencia pública corriente (Rentas secundarias).' },
        { t: 'Cuenta Financiera · Reservas (signo −)', msg: 'No es una compra/venta de divisas por el Banco Central, sino una transferencia corriente del sector público.' }
      ],
      pista: 'Distinga entre transferencias corrientes (presupuesto ordinario → CC · Rentas secundarias) y transferencias de capital para inversión (FEDER/NextGen → CK).',
      explica: 'Las cuotas ordinarias al presupuesto corriente comunitario son transferencias corrientes sin contrapartida directa: <b>Cuenta Corriente · Rentas secundarias</b> con signo <b>negativo (−)</b>.'
    },
    // --- CUENTA DE CAPITAL ---
    {
      cat: 'ck',
      texto: 'La Unión Europea transfiere a España 1.500 M€ a fondo perdido de los fondos Next Generation EU para modernizar la red ferroviaria.',
      correcta: 'Cuenta de Capital (CK) (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Otra inversión (signo +)', msg: '¡Trampa habitual! Como son fondos A FONDO PERDIDO (subvención, no préstamo), no generan deuda exterior: van a la Cuenta de Capital (CK), no a la CF.' },
        { t: 'Cuenta Corriente · Rentas secundarias (signo +)', msg: 'Al ser transferencias destinadas específicamente a financiar inversión en capital fijo (infraestructuras), van a Cuenta de Capital (CK).' },
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: 'La UE no está comprando acciones ni tomando el control de una empresa española; es una transferencia de capital (CK).' }
      ],
      pista: '¿Genera deuda que haya que devolver? No (es a fondo perdido). ¿Es para consumo corriente o para inversión en infraestructuras?',
      explica: 'Los fondos estructurales (FEDER, Cohesión) y las subvenciones <i>Next Generation EU</i> para inversión se anotan en la <b>Cuenta de Capital (CK)</b> con signo <b>positivo (+)</b>.'
    },
    {
      cat: 'ck',
      texto: 'Una empresa farmacéutica suiza compra a un laboratorio español la titularidad definitiva de una patente por 8 M€.',
      correcta: 'Cuenta de Capital (CK) (signo +)',
      malas: [
        { t: 'Cuenta Corriente · Servicios (signo +)', msg: 'El alquiler/licencia de uso anual va en Servicios, pero la compra definitiva de la propiedad de una patente (activo no producido) va a la Cuenta de Capital (CK).' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo +)', msg: 'Una patente es un activo no financiero no producido (CK), no un título financiero negociable (bono/acción).' },
        { t: 'Cuenta Corriente · Bienes (signo +)', msg: 'Una patente no es una mercancía física producida, sino un activo intangible no producido (CK).' }
      ],
      pista: 'La Cuenta de Capital incluye, además de las transferencias de capital (fondos UE), la compraventa definitiva de activos no producidos (patentes, marcas, derechos de CO₂).',
      explica: 'La venta definitiva de una patente o marca registrada al exterior entra en la <b>Cuenta de Capital (CK)</b> con signo <b>positivo (+)</b>.'
    },
    {
      cat: 'ck',
      texto: 'España recibe 400 M€ de fondos FEDER de la Unión Europea para construir plantas de energía solar en Andalucía.',
      correcta: 'Cuenta de Capital (CK) (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: 'Los fondos FEDER son transferencias públicas europeas a fondo perdido para inversión (CK), no inversión empresarial privada (IED).' },
        { t: 'Cuenta Corriente · Rentas primarias (signo +)', msg: 'No son dividendos ni intereses; son transferencias de capital sin contrapartida (CK).' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo +)', msg: 'No hay emisión de bonos ni compra de acciones; van a la Cuenta de Capital (CK).' }
      ],
      pista: 'Fondos estructurales europeos (FEDER, Fondo de Cohesión) = ejemplo canónico de Cuenta de Capital.',
      explica: 'Las transferencias de fondos estructurales europeos (FEDER) para infraestructuras se registran en <b>Cuenta de Capital (CK)</b> con signo <b>positivo (+)</b>.'
    },
    // --- CUENTA FINANCIERA: IED ---
    {
      cat: 'ied',
      texto: 'Un fabricante alemán de baterías invierte 300 M€ para construir una nueva factoría de su propiedad (100% del capital) en Extremadura.',
      correcta: 'Cuenta Financiera · Inversión directa (IED) (signo +)',
      malas: [
        { t: 'Cuenta de Capital (signo +)', msg: '¡No confunda inversión empresarial con Cuenta de Capital! Crear una fábrica extranjera en España es un flujo financiero de propiedad empresarial: CF · Inversión directa (IED).' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo +)', msg: 'Al poseer el 100% (≥ 10%) con vocación de control y gestión duradera, es Inversión directa (IED), no de cartera.' },
        { t: 'Cuenta Corriente · Bienes (signo +)', msg: 'Es una inversión de capital extranjero en activos productivos en España (CF · IED), no una venta de mercancías.' }
      ],
      pista: 'Participación ≥ 10% o creación de fábrica/filial con ánimo de control y permanencia.',
      explica: 'La construcción de una planta por una multinacional extranjera es una entrada neta de capital en <b>Cuenta Financiera · Inversión directa (IED)</b> con signo <b>positivo (+)</b>.'
    },
    {
      cat: 'ied',
      texto: 'Una empresa energética española compra el 60% del capital de una distribuidora eléctrica en Chile por 500 M€.',
      correcta: 'Cuenta Financiera · Inversión directa (IED) (signo −)',
      malas: [
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: 'La subbalanza es correcta (IED), pero revise el signo: es dinero que SALE de España para comprar un activo en el exterior (salida neta de capital: signo −).' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo −)', msg: 'Comprar el 60% del capital (≥ 10%) otorga control empresarial: es Inversión directa (IED), no de cartera.' },
        { t: 'Cuenta Corriente · Rentas primarias (signo −)', msg: 'La compra de la empresa es CF · IED; a Rentas primarias irán los dividendos que cobre en años futuros.' }
      ],
      pista: 'Es una adquisición del 60% (≥ 10%) de una empresa extranjera: sale capital español al exterior.',
      explica: 'Al adquirir control (60% ≥ 10%) de una empresa en el extranjero, se produce una salida neta de capital español: <b>Cuenta Financiera · Inversión directa (IED)</b> con signo <b>negativo (−)</b>.'
    },
    // --- CUENTA FINANCIERA: CARTERA ---
    {
      cat: 'cartera',
      texto: 'Un fondo de pensiones neerlandés adquiere 200 M€ en Bonos del Estado español a 10 años.',
      correcta: 'Cuenta Financiera · Inversión de cartera (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Inversión directa (signo +)', msg: 'Comprar deuda pública (bonos) no otorga control empresarial; los bonos y obligaciones siempre van en Inversión de cartera.' },
        { t: 'Cuenta Corriente · Rentas primarias (signo +)', msg: 'La compra del bono es un flujo financiero (CF · Inversión de cartera). Solo los intereses futuros irán a Rentas primarias.' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo −)', msg: 'Revise el signo (convención Sesión 15): entra capital extranjero para financiar al Tesoro español → entrada neta de capital (+).' }
      ],
      pista: 'Bonos soberanos comprados por inversores extranjeros = entrada de capital vía títulos negociables.',
      explica: 'La compra de Bonos del Estado español por no residentes supone una entrada de capital financiero: <b>Cuenta Financiera · Inversión de cartera</b> con signo <b>positivo (+)</b>.'
    },
    {
      cat: 'cartera',
      texto: 'Un fondo de inversión español compra el 0,5% de las acciones de una tecnológica cotizada en el Nasdaq (EE. UU.) por 15 M€.',
      correcta: 'Cuenta Financiera · Inversión de cartera (signo −)',
      malas: [
        { t: 'Cuenta Financiera · Inversión directa (signo −)', msg: 'Al comprar solo el 0,5% (< 10%) sin ánimo de control ni gestión, es Inversión de cartera, no Inversión directa.' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo +)', msg: 'Es capital español que sale hacia EE. UU. para adquirir activos financieros exteriores: salida neta de capital (−).' },
        { t: 'Cuenta Financiera · Otra inversión (signo −)', msg: 'Las acciones cotizadas (< 10%) y los bonos pertenecen a Inversión de cartera, no a Otra inversión.' }
      ],
      pista: 'Participación minoritaria (< 10%) en acciones cotizadas extranjeras → salida de capital financiero.',
      explica: 'Las compras de acciones extranjeras por debajo del 10% (sin control empresarial) van en <b>Cuenta Financiera · Inversión de cartera</b> con signo <b>negativo (−)</b>.'
    },
    {
      cat: 'cartera',
      texto: 'Inversores institucionales franceses compran 150 M€ en cédulas hipotecarias emitidas por bancos españoles.',
      correcta: 'Cuenta Financiera · Inversión de cartera (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Otra inversión (signo +)', msg: 'Las cédulas hipotecarias son valores de renta fija negociables (títulos), por lo que van en Inversión de cartera; en Otra inversión van préstamos y depósitos no negociables.' },
        { t: 'Cuenta de Capital (signo +)', msg: 'Son títulos financieros que generan obligación de reembolso (CF · Cartera), no subvenciones ni activos no producidos.' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo −)', msg: 'Entra financiación extranjera en España (aumentan nuestros pasivos exteriores): signo positivo (+).' }
      ],
      pista: 'Las cédulas hipotecarias son bonos/títulos negociables vendidos a inversores extranjeros (muy típicos en la España de 2007).',
      explica: 'La colocación de bonos y cédulas hipotecarias españolas entre inversores extranjeros es una entrada de capital en <b>Cuenta Financiera · Inversión de cartera</b> con signo <b>positivo (+)</b>.'
    },
    // --- CUENTA FINANCIERA: OTRA INVERSIÓN Y RESERVAS ---
    {
      cat: 'otra',
      texto: 'Un banco español recibe un préstamo interbancario de 90 M€ concedido por un banco de Fráncfort.',
      correcta: 'Cuenta Financiera · Otra inversión (signo +)',
      malas: [
        { t: 'Cuenta Financiera · Inversión de cartera (signo +)', msg: 'Los préstamos bancarios directos y depósitos no son valores negociables: se anotan en Otra inversión.' },
        { t: 'Cuenta Financiera · Otra inversión (signo −)', msg: 'El banco español está recibiendo financiación del exterior (aumenta nuestro pasivo exterior): entrada neta de capital (+).' },
        { t: 'Cuenta Corriente · Rentas primarias (signo +)', msg: 'El principal del préstamo va a CF · Otra inversión; solo los intereses periódicos irán a Rentas primarias.' }
      ],
      pista: 'Préstamos bancarios, créditos comerciales y depósitos transfronterizos tienen una rúbrica específica en la CF.',
      explica: 'Los préstamos interbancarios recibidos del extranjero se anotan en <b>Cuenta Financiera · Otra inversión</b> con signo <b>positivo (+)</b> (entrada de capital).'
    },
    {
      cat: 'otra',
      texto: 'Una familia española abre un depósito bancario de 50.000 € en una entidad financiera de Luxemburgo.',
      correcta: 'Cuenta Financiera · Otra inversión (signo −)',
      malas: [
        { t: 'Cuenta Financiera · Inversión de cartera (signo −)', msg: 'Los depósitos bancarios y cuentas en el extranjero no son valores negociables: se registran en Otra inversión.' },
        { t: 'Cuenta Financiera · Otra inversión (signo +)', msg: 'Al depositar dinero en un banco extranjero aumenta nuestro activo exterior: es una salida de capital (−).' },
        { t: 'Cuenta Corriente · Rentas secundarias (signo −)', msg: 'El titular conserva la propiedad del dinero (es un activo financiero exterior), no es una donación ni remesa sin contrapartida.' }
      ],
      pista: 'Depósitos y préstamos bancarios → Otra inversión. ¿Entra o sale capital de España?',
      explica: 'Un depósito abierto en el extranjero es un aumento de activos financieros exteriores (salida de capital): <b>Cuenta Financiera · Otra inversión</b> con signo <b>negativo (−)</b>.'
    },
    {
      cat: 'reservas',
      texto: 'El banco central del país interviene en el mercado de divisas y adquiere 200 M€ en dólares estadounidenses para engrosar sus reservas internacionales.',
      correcta: 'Cuenta Financiera · Variación de reservas (signo −)',
      malas: [
        { t: 'Cuenta Financiera · Variación de reservas (signo +)', msg: '¡Cuidado con el signo! Al comprar divisas extranjeras, el país adquiere activos frente al exterior (como prestar al resto del mundo): en la convención CF = VNP − VNA, aumentar reservas lleva signo negativo (−).' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo −)', msg: 'Las compras de divisas oficiales realizadas por la autoridad monetaria tienen su propia subbalanza: Variación de reservas.' },
        { t: 'Cuenta de Capital (signo −)', msg: 'Las reservas de divisas del banco central forman parte de la Cuenta Financiera, no de la Cuenta de Capital.' }
      ],
      pista: 'Cuando el banco central compra divisas extranjeras, está acumulando activos exteriores (equivalente a una salida de capital en CF = VNP − VNA).',
      explica: 'Las operaciones en divisas del banco central se registran en <b>Cuenta Financiera · Variación de reservas</b>. Al aumentar los activos de reserva, el signo en la convención de clase (CF = VNP − VNA) es <b>negativo (−)</b>.'
    },
    {
      cat: 'otra',
      texto: 'Un banco español amortiza (devuelve) al vencimiento un préstamo interbancario de 60 M€ que mantenía con un banco francés.',
      correcta: 'Cuenta Financiera · Otra inversión (signo −)',
      malas: [
        { t: 'Cuenta Financiera · Otra inversión (signo +)', msg: 'Recibir el préstamo fue entrada de capital (+), pero devolverlo supone reducir pasivos exteriores: salida neta de capital (−).' },
        { t: 'Cuenta Corriente · Rentas primarias (signo −)', msg: 'Devolver el principal de un préstamo reduce un pasivo financiero (CF · Otra inversión); en Rentas primarias solo van los intereses.' },
        { t: 'Cuenta Financiera · Inversión de cartera (signo −)', msg: 'Un préstamo interbancario no es un título negociable: pertenece a Otra inversión.' }
      ],
      pista: 'Devolver un préstamo exterior implica salida de capital financiero (se reduce nuestro pasivo frente al extranjero).',
      explica: 'La amortización del principal de un préstamo exterior reduce los pasivos frente al resto del mundo: <b>Cuenta Financiera · Otra inversión</b> con signo <b>negativo (−)</b>.'
    }
  ];

  MP.registrar('epd7', {
    id: 'bp-clasificar-operaciones', icono: '🧭', sesion: 'S15',
    titulo: 'Clasificación de partidas en la Balanza de Pagos',
    resumen: 'Entrena dónde colocar cada operación económica (Bienes, Servicios, Rentas, CK, IED, Cartera, Otra inversión y Reservas) y su signo exacto sin caer en las trampas de examen.',
    generar: function (R) {
      // Seleccionar 6 operaciones variadas garantizando que haya de CC, CK y CF
      var grupos = [
        BANCO_BP.filter(function (x) { return x.cat === 'bienes' || x.cat === 'servicios'; }),
        BANCO_BP.filter(function (x) { return x.cat === 'rentas_prim'; }),
        BANCO_BP.filter(function (x) { return x.cat === 'rentas_sec'; }),
        BANCO_BP.filter(function (x) { return x.cat === 'ck'; }),
        BANCO_BP.filter(function (x) { return x.cat === 'ied' || x.cat === 'cartera'; }),
        BANCO_BP.filter(function (x) { return x.cat === 'otra' || x.cat === 'reservas'; })
      ];
      var elegidas = R.barajar(grupos.map(function (g) { return R.elegir(g); }));

      var enun = '<p>Indique en qué <b>subbalanza exacta</b> y con qué <b>signo</b> debe anotarse cada una de las siguientes 6 operaciones internacionales de la economía española (siguiendo la convención de clase: en CC y CK, <b>+ ingreso / − pago</b>; en CF, <b>+ entrada neta de capital / − salida neta de capital</b>).</p>' +
        guiaSubbalanzasHTML(false, true);

      var preg = elegidas.map(function (op, idx) {
        return opc(R, 'q' + (idx + 1), '<b>Operación ' + (idx + 1) + ':</b> ' + op.texto, op.correcta, op.malas, {
          pista: op.pista,
          explica: '<p>' + op.explica + '</p>'
        });
      });

      return { enunciado: enun, preguntas: preg };
    }
  });

  /* =====================================================================
     EJERCICIO 2 · BALANZA DE PAGOS COMPLETA: SALDOS Y PARTIDA DOBLE
     8 partidas desordenadas (A–H), alternando países en déficit o superávit
     ===================================================================== */
  MP.registrar('epd7', {
    id: 'bp-construccion-saldos', icono: '⚖️', sesion: 'S15',
    titulo: 'Balanza de Pagos completa: saldos y partida doble',
    resumen: 'Clasifica 8 partidas desordenadas, calcula CC, % PIB, capacidad/necesidad de financiación y deduce la partida financiera incógnita por partida doble.',
    generar: function (R) {
      var esSuperavit = R.prob(0.5);
      var pib = R.elegir([1000, 1200, 1400, 1500, 1600, 1800]);
      var bienes, servicios, rPrim, rSec, ck, ied, cartera;
      if (esSuperavit) {
        bienes = -R.paso(25, 65, 5);
        servicios = R.paso(75, 130, 5);
        rPrim = -R.paso(8, 22, 2);
        rSec = -R.paso(2, 10, 2);
        ck = R.paso(6, 20, 2);
        ied = -R.paso(5, 25, 5);
        cartera = -R.paso(10, 40, 5);
      } else {
        bienes = -R.paso(60, 110, 5);
        servicios = R.paso(15, 45, 5);
        rPrim = -R.paso(16, 36, 2);
        rSec = -R.paso(4, 12, 2);
        ck = R.paso(4, 12, 2);
        ied = R.elegir([-30, -20, -10, 10, 15]);
        cartera = R.paso(35, 85, 5);
      }
      var balCom = bienes + servicios;
      var cc = bienes + servicios + rPrim + rSec;
      if (esSuperavit && cc <= 15) return null;
      if (!esSuperavit && cc >= -25) return null;
      var capFin = cc + ck;
      if (esSuperavit && capFin <= 20) return null;
      if (!esSuperavit && capFin >= -20) return null;
      var cf = -capFin;
      var otra = cf - ied - cartera;
      if (otra === 0) return null;
      var ccPct = (cc / pib) * 100;
      var capPct = (capFin / pib) * 100;

      // 7 partidas conocidas desordenadas + H (incógnita)
      var partidas = R.barajar([
        { nombre: 'Comercio de mercancías (exportaciones de bienes menos importaciones energéticas y manufactureras)', sub: 'CC · Bienes', v: bienes },
        { nombre: 'Turismo extranjero y servicios de ingeniería, transporte y consultoría (saldo neto)', sub: 'CC · Servicios', v: servicios },
        { nombre: 'Intereses de la deuda exterior y dividendos transfronterizos (saldo neto)', sub: 'CC · Rentas primarias', v: rPrim },
        { nombre: 'Remesas de trabajadores y transferencias corrientes netas sin contrapartida', sub: 'CC · Rentas secundarias', v: rSec },
        { nombre: 'Fondos europeos de inversión a fondo perdido (FEDER / Next Generation EU)', sub: 'Cuenta de Capital (CK)', v: ck },
        { nombre: 'Inversión directa extranjera (IED) neta en fábricas y filiales (≥ 10% del capital)', sub: 'CF · Inversión directa', v: ied },
        { nombre: 'Inversión de cartera neta (bonos soberanos, cédulas hipotecarias y acciones < 10%)', sub: 'CF · Inversión de cartera', v: cartera }
      ]);
      var letras = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
      var filasHtml = partidas.map(function (pt, idx) {
        var cls = pt.v >= 0 ? 'bp-pos' : 'bp-neg';
        return '<tr><td><b>' + letras[idx] + '</b></td><td>' + pt.nombre + '</td><td class="' + cls + '">' + s0(pt.v) + '</td></tr>';
      }).join('') +
        '<tr><td><b>H</b></td><td>Otra inversión y reservas (préstamos interbancarios exteriores, depósitos y variación de reservas)</td><td class="bp-inc">¿?</td></tr>';

      var pais = R.elegir(['Iberia', 'Mediterránea', 'Atlántida', 'Lusitania']);
      var enun = '<p>La economía de <b>' + pais + '</b> (con un <b>PIB = ' + e0(pib) + ' Mm€</b>) presenta las siguientes 8 partidas agregadas de su Balanza de Pagos, expresadas en <b>miles de millones de euros (Mm€)</b> y mostradas <b>sin clasificar</b>:</p>' +
        '<div class="tabla-scroll"><table class="tabla bp"><thead><tr><th>Cód.</th><th>Descripción de la partida agregada</th><th>Saldo (Mm€)</th></tr></thead><tbody>' +
        filasHtml + '</tbody></table></div>' +
        '<p class="nota-datos"><b>Convención de signos (Sesión 15):</b> en CC y CK, (+) = ingreso neto y (−) = pago neto; en CF, (+) = entrada neta de capital y (−) = salida neta de capital. Suponga Errores y Omisiones = 0, de modo que <b>(CC + CK) + CF ≡ 0</b>.</p>' +
        guiaSubbalanzasHTML(false, true);

      var tablaSol = '<div class="tabla-scroll"><table class="tabla bp"><thead><tr><th>Subbalanza</th><th>Partida</th><th>Mm€</th></tr></thead><tbody>' +
        '<tr class="subtot"><td>1. Cuenta Corriente (CC)</td><td>Bienes + Serv. + R. Prim. + R. Sec.</td><td>' + s0(cc) + ' (' + s2(ccPct) + '% PIB)</td></tr>' +
        '<tr><td>• Bienes</td><td>Mercancías</td><td>' + s0(bienes) + '</td></tr>' +
        '<tr><td>• Servicios</td><td>Turismo y otros</td><td>' + s0(servicios) + '</td></tr>' +
        '<tr><td>• Rentas primarias</td><td>Intereses y dividendos</td><td>' + s0(rPrim) + '</td></tr>' +
        '<tr><td>• Rentas secundarias</td><td>Remesas y transf. corrientes</td><td>' + s0(rSec) + '</td></tr>' +
        '<tr class="subtot"><td>2. Cuenta de Capital (CK)</td><td>Fondos europeos inversión</td><td>' + s0(ck) + '</td></tr>' +
        '<tr class="dest"><td>Capacidad (+) / Necesidad (−)</td><td>CC + CK</td><td>' + s0(capFin) + ' (' + s2(capPct) + '% PIB)</td></tr>' +
        '<tr class="subtot"><td>3. Cuenta Financiera (CF)</td><td>CF = −(CC + CK)</td><td>' + s0(cf) + '</td></tr>' +
        '<tr><td>• Inversión directa (IED)</td><td>Fábricas / filiales</td><td>' + s0(ied) + '</td></tr>' +
        '<tr><td>• Inversión de cartera</td><td>Bonos y acciones</td><td>' + s0(cartera) + '</td></tr>' +
        '<tr class="okrow"><td>• Otra inversión y reservas (H)</td><td>Cierre contable</td><td>' + s0(otra) + '</td></tr>' +
        '</tbody></table></div>';

      var preg = [
        num('a', 'Saldo de la <b>Balanza Comercial de bienes y servicios</b> (X − IM), en Mm€:', balCom, {
          dec: 0, unidad: 'Mm€',
          errores: [
            { v: cc, msg: 'Has sumado también las Rentas primarias y secundarias (eso es toda la CC). La Balanza Comercial solo suma Bienes + Servicios.' },
            { v: bienes, msg: 'Solo has tomado Bienes (mercancías). Incluye también los Servicios (turismo y servicios no turísticos).' }
          ],
          pista: 'Localice únicamente las dos partidas de comercio real: Mercancías (Bienes) y Turismo/servicios.',
          explica: eq('Balanza Comercial = Bienes + Servicios = (' + s0(bienes) + ') + (' + s0(servicios) + ') = <b>' + s0(balCom) + ' Mm€</b>')
        }),
        num('b', 'Saldo total de la <b>Cuenta Corriente (CC)</b>, en Mm€:', cc, {
          dec: 0, unidad: 'Mm€',
          errores: [
            { v: capFin, msg: '¡Cuidado! Has incluido los fondos europeos de inversión (CK). La Cuenta de Capital se suma DESPUÉS de la Cuenta Corriente.' },
            { v: cc - rSec, msg: 'Falta incluir las Rentas secundarias (remesas y transferencias corrientes).' },
            { v: cc - rPrim, msg: 'Falta incluir las Rentas primarias (intereses y dividendos).' },
            { v: balCom, msg: 'Has calculado solo Bienes + Servicios; la Cuenta Corriente incluye además Rentas primarias y Rentas secundarias.' }
          ],
          pista: 'CC = Bienes + Servicios + Rentas primarias (intereses/dividendos) + Rentas secundarias (remesas). NO incluya fondos UE de inversión (CK) ni partidas financieras (IED, Cartera).',
          explica: eq('CC = (' + s0(bienes) + ') + (' + s0(servicios) + ') + (' + s0(rPrim) + ') + (' + s0(rSec) + ') = <b>' + s0(cc) + ' Mm€</b>') +
            '<p>Recuerde: los fondos europeos de inversión van en Cuenta de Capital (CK) y la IED/Cartera van en la Cuenta Financiera (CF).</p>'
        }),
        num('c', 'Saldo de la Cuenta Corriente en <b>porcentaje del PIB</b> (%):', ccPct, {
          dec: 2, unidad: '%',
          errores: [
            { v: capPct, msg: 'Has dividido (CC + CK) entre el PIB; aquí se pide únicamente CC / PIB.' }
          ],
          pista: 'Divida el saldo de la Cuenta Corriente entre el PIB (' + e0(pib) + ' Mm€) y multiplique por 100.',
          explica: eq('CC / PIB = ' + fr(s0(cc), e0(pib)) + ' × 100 = <b>' + s2(ccPct) + '%</b>')
        }),
        num('d', '<b>Capacidad (+) o Necesidad (−) de Financiación</b> de la economía (CC + CK), en Mm€:', capFin, {
          dec: 0, unidad: 'Mm€',
          errores: [
            { v: cc - ck, msg: 'La Cuenta de Capital (fondos europeos recibidos) suma con su signo (+' + e0(ck) + '), no se resta.' },
            { v: cc, msg: 'Falta sumar la Cuenta de Capital (CK = +' + e0(ck) + ' Mm€ de fondos europeos).' }
          ],
          pista: 'Sume a la Cuenta Corriente la Cuenta de Capital (fondos europeos de inversión = +' + e0(ck) + ' Mm€).',
          explica: eq('Capacidad/Necesidad = CC + CK = (' + s0(cc) + ') + (' + s0(ck) + ') = <b>' + s0(capFin) + ' Mm€</b> (' + s2(capPct) + '% del PIB)')
        }),
        num('e', 'Saldo total de la <b>Cuenta Financiera (CF)</b> que exige la partida doble, en Mm€:', cf, {
          dec: 0, unidad: 'Mm€',
          errores: [
            { v: capFin, msg: '¡Revisa el signo! Por partida doble (CC + CK) + CF ≡ 0, el saldo de CF tiene el SIGNO OPUESTO a (CC + CK).' },
            { v: -cc, msg: 'Has tomado −CC olvidando la Cuenta de Capital (CK). El cierre completo es CF = −(CC + CK).' }
          ],
          pista: 'Aplique la identidad (CC + CK) + CF ≡ 0 ⇒ CF = −(CC + CK).',
          explica: eq('CF = −(CC + CK) = −(' + s0(capFin) + ') = <b>' + s0(cf) + ' Mm€</b>') +
            '<p>' + (cf > 0 ? 'Al ser CF &gt; 0, el país recibe una <b>entrada neta de capitales</b> para financiar su déficit.' : 'Al ser CF &lt; 0, el país registra una <b>salida neta de capitales</b> (presta al exterior o amortiza deuda).') + '</p>'
        }),
        num('f', 'Importe exacto de la partida <b>(H) Otra inversión y reservas</b>, en Mm€:', otra, {
          dec: 0, unidad: 'Mm€',
          errores: [
            { v: capFin - ied - cartera, msg: 'Has igualado las partidas financieras a (CC + CK) en lugar de a CF = −(CC + CK).' },
            { v: cf + ied + cartera, msg: 'Al despejar H de CF = IED + Cartera + H, debes RESTAR IED y Cartera (teniendo cuidado con sus signos).' }
          ],
          pista: 'Despeje H en la suma de la Cuenta Financiera: CF = IED + Cartera + H.',
          explica: eq(s0(cf) + ' = (' + s0(ied) + ') + (' + s0(cartera) + ') + H &nbsp;⟹&nbsp; H = ' + s0(cf) + ' − (' + s0(ied + cartera) + ') = <b>' + s0(otra) + ' Mm€</b>') + tablaSol
        }),
        opc(R, 'g', '¿Qué diagnóstico macroeconómico se deduce sobre el ahorro nacional (S), la inversión interior (I) y la financiación exterior de ' + pais + '?',
          esSuperavit
            ? 'El ahorro nacional supera a la inversión interior (S > I), generando capacidad de financiación: el país es prestamista neto frente al resto del mundo (exporta capital).'
            : 'El ahorro nacional es insuficiente para financiar la inversión interior (S < I), generando necesidad de financiación: el país es prestatario neto y debe importar capital exterior.',
          esSuperavit ? [
            { t: 'El ahorro nacional es inferior a la inversión (S < I) y el país necesita endeudarse con el exterior.', msg: 'Como CC = ' + s0(cc) + ' > 0 y S − I ≡ CC, el ahorro nacional supera a la inversión interior (S > I).' },
            { t: 'Al ser CF negativa, el país está perdiendo riqueza y entrando en recesión.', msg: '¡Error típico! CF < 0 significa salida neta de capitales porque el país tiene superávit y presta/invierte su exceso de ahorro fuera.' },
            { t: 'Como la balanza de mercancías es negativa, el país tiene necesariamente necesidad de financiación.', msg: 'No: el fuerte superávit de Servicios (+' + e0(servicios) + ') y la Cuenta de Capital compensan con creces el déficit de Bienes.' }
          ] : [
            { t: 'El ahorro nacional supera a la inversión interior (S > I) y el país exporta capital al resto del mundo.', msg: 'Al contrario: CC = ' + s0(cc) + ' < 0 implica S − I < 0 (el ahorro interior no basta para cubrir toda la inversión).' },
            { t: 'Al ser CF positiva (+' + e0(cf) + '), el país tiene capacidad de financiación y presta dinero al extranjero.', msg: '¡Trampa de signo! En nuestra convención, CF > 0 significa ENTRADA de capital exterior (endeudamiento / venta de activos al exterior para cubrir el déficit).' },
            { t: 'Los fondos europeos (CK) eliminan por completo la necesidad de financiación exterior.', msg: 'CK (+' + e0(ck) + ') reduce la necesidad de financiación, pero CC + CK sigue siendo claramente negativo (' + s0(capFin) + ' Mm€).' }
          ],
          {
            pista: 'Recuerde la identidad macroeconómica S − I ≡ CC y el significado del signo de (CC + CK) y CF.',
            explica: '<p>Dado que <b>S − I ≡ CC = ' + s0(cc) + ' Mm€</b> y <b>CC + CK = ' + s0(capFin) + ' Mm€</b>, la economía presenta ' +
              (esSuperavit ? '<b>capacidad de financiación</b> (ahorra más de lo que invierte y exporta capital: CF = ' + s0(cf) + ').' : '<b>necesidad de financiación</b> (invierte más de lo que ahorra e importa capital: CF = ' + s0(cf) + ').') + '</p>'
          })
      ];

      return {
        enunciado: enun,
        preguntas: preg,
        grafico: {
          titulo: 'Estructura de la Balanza de Pagos de ' + pais + ' (Mm€)',
          nota: 'Observe la simetría perfecta de partida doble entre Capacidad/Necesidad de financiación (CC + CK) y Cuenta Financiera (CF).',
          render: function () {
            return svgBarrasSigno({
              titulo: 'Balanza de Pagos de ' + pais,
              ylab: 'Miles de millones de € (Mm€)',
              items: [
                { etq: 'Bienes', v: bienes, color: C.crimson },
                { etq: 'Servicios', v: servicios, color: C.cobalt },
                { etq: 'Rentas\n(1ª + 2ª)', v: rPrim + rSec, color: C.slate },
                { etq: 'Cuenta\nCorr. (CC)', v: cc, color: cc >= 0 ? C.teal : C.crimson },
                { etq: 'CC + CK', v: capFin, color: C.gold },
                { etq: 'Cuenta\nFin. (CF)', v: cf, color: C.navy }
              ]
            });
          }
        }
      };
    }
  });

  /* =====================================================================
     EJERCICIO 3 · ESPAÑA 2007 vs. 2026: DE DEUDORA A ACREEDORA
     (Inspirado directamente en el Ejercicio 1 de la EPD 7)
     ===================================================================== */
  MP.registrar('epd7', {
    id: 'bp-espana-2007-2026', icono: '🇪🇸', sesion: 'S15',
    titulo: 'España 2007 vs. 2026: el giro estructural exterior',
    resumen: 'Compara los datos estilizados de España antes de la crisis de 2008 y en 2026: mide el cambio en % del PIB y el vuelco de la Cuenta Financiera.',
    generar: function (R) {
      // Pequeñas perturbaciones realistas en torno a los datos oficiales de España (2007 y 2026)
      var pib07 = 1080, pib26 = 1650;
      var b07 = -R.elegir([90, 93, 96]);
      var s07 = R.elegir([27, 29, 31]);
      var rp07 = -R.elegir([28, 30, 32]);
      var rs07 = -R.elegir([4, 6, 8]);
      var ck07 = R.elegir([4, 5, 6]);
      var ied07 = -R.elegir([30, 35, 40]);
      var cart07 = R.elegir([80, 85, 90]);

      var b26 = -R.elegir([44, 48, 52]);
      var s26 = R.elegir([112, 116, 120]);
      var rp26 = -R.elegir([12, 14, 16]);
      var rs26 = -R.elegir([3, 4, 5]);
      var ck26 = R.elegir([14, 16, 18]);
      var ied26 = -R.elegir([8, 10, 12]);
      var cart26 = -R.elegir([26, 30, 34]);

      var cc07 = b07 + s07 + rp07 + rs07;
      var cap07 = cc07 + ck07;
      var cf07 = -cap07;
      var otra07 = cf07 - ied07 - cart07;

      var cc26 = b26 + s26 + rp26 + rs26;
      var cap26 = cc26 + ck26;
      var cf26 = -cap26;
      var otra26 = cf26 - ied26 - cart26;

      if (otra07 <= 10 || otra26 >= -5) return null;

      var cc07_pct = (cc07 / pib07) * 100;
      var cc26_pct = (cc26 / pib26) * 100;
      var mejora_pp = cc26_pct - cc07_pct;

      var ops = R.barajar([
        { d: 'Fondos europeos de inversión sin contrapartida (FEDER en 2007; Next Generation EU en 2026)', v07: ck07, v26: ck26 },
        { d: 'Turismo extranjero y servicios no turísticos (ingeniería, consultoría, transporte)', v07: s07, v26: s26 },
        { d: 'Inversión de cartera neta (bonos del Estado, cédulas hipotecarias y acciones < 10%)', v07: cart07, v26: cart26 },
        { d: 'Comercio de mercancías (exportaciones de bienes menos importaciones)', v07: b07, v26: b26 },
        { d: 'Remesas de trabajadores y aportación neta corriente al presupuesto de la UE', v07: rs07, v26: rs26 },
        { d: 'Inversión directa extranjera (IED) neta en fábricas y filiales (≥ 10%)', v07: ied07, v26: ied26 },
        { d: 'Intereses de la deuda exterior y dividendos (saldo neto)', v07: rp07, v26: rp26 }
      ]);
      var ltrs = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
      var filas = ops.map(function (o, i) {
        return '<tr><td><b>' + ltrs[i] + '</b></td><td>' + o.d + '</td><td class="' + (o.v07 >= 0 ? 'bp-pos' : 'bp-neg') + '">' + s0(o.v07) + '</td><td class="' + (o.v26 >= 0 ? 'bp-pos' : 'bp-neg') + '">' + s0(o.v26) + '</td></tr>';
      }).join('') +
        '<tr><td><b>H</b></td><td>Otra inversión y reservas (préstamos interbancarios exteriores, depósitos y reservas)</td><td class="bp-inc">¿?</td><td class="bp-inc">¿?</td></tr>';

      var enun = '<p>Compare la posición exterior de <b>España en 2007</b> (plena burbuja inmobiliaria, PIB = <b>' + e0(pib07) + ' Mm€</b>) frente a la <b>estimación de 2026</b> (PIB = <b>' + e0(pib26) + ' Mm€</b>) a partir de estas 8 partidas estilizadas (en Mm€) presentadas <b>sin ordenar</b>:</p>' +
        '<div class="tabla-scroll"><table class="tabla bp"><thead><tr><th>Cód.</th><th>Operación agregada</th><th>2007</th><th>2026</th></tr></thead><tbody>' +
        filas + '</tbody></table></div>' +
        '<p class="nota-datos">Convención de clase: <b>(CC + CK) + CF ≡ 0</b> (Errores y Omisiones = 0). En CF, (+) = entrada neta de capital y (−) = salida neta de capital.</p>' +
        guiaSubbalanzasHTML(false, true);

      var preg = [
        num('a', 'Saldo de la <b>Cuenta Corriente en 2007</b> (CC<sub>2007</sub>), en Mm€:', cc07, {
          dec: 0, unidad: 'Mm€',
          errores: [{ v: cap07, msg: 'Los fondos FEDER (+' + e0(ck07) + ') pertenecen a la Cuenta de Capital (CK), no a la Cuenta Corriente.' }],
          pista: 'Sume únicamente Bienes + Servicios + Rentas primarias + Rentas secundarias de 2007.',
          explica: eq('CC<sub>2007</sub> = (' + s0(b07) + ') + (' + s0(s07) + ') + (' + s0(rp07) + ') + (' + s0(rs07) + ') = <b>' + s0(cc07) + ' Mm€</b> (' + s2(cc07_pct) + '% del PIB)')
        }),
        num('b', 'Saldo de la <b>Cuenta Corriente en 2026</b> (CC<sub>2026</sub>), en Mm€:', cc26, {
          dec: 0, unidad: 'Mm€',
          errores: [{ v: cap26, msg: 'Los fondos Next Generation EU (+' + e0(ck26) + ') van en la Cuenta de Capital (CK), fuera de la Cuenta Corriente.' }],
          pista: 'Sume Bienes + Servicios + Rentas primarias + Rentas secundarias de 2026.',
          explica: eq('CC<sub>2026</sub> = (' + s0(b26) + ') + (' + s0(s26) + ') + (' + s0(rp26) + ') + (' + s0(rs26) + ') = <b>' + s0(cc26) + ' Mm€</b> (' + s2(cc26_pct) + '% del PIB)')
        }),
        num('c', 'Mejora total de la Cuenta Corriente entre 2007 y 2026, en <b>puntos porcentuales del PIB</b> (pp):', mejora_pp, {
          dec: 2, unidad: 'pp',
          pista: 'Calcule CC/PIB (%) en 2026 y réstele CC/PIB (%) en 2007 (cuidado con el signo negativo de 2007).',
          explica: eq('Δ(CC/PIB) = (' + s2(cc26_pct) + '%) − (' + s2(cc07_pct) + '%) = <b>+' + e2(mejora_pp) + ' pp</b>')
        }),
        sep('<p><b>Cierre financiero por partida doble:</b> deduzca la partida (H) Otra inversión y reservas en ambos años.</p>'),
        num('d', 'Importe de <b>(H) Otra inversión y reservas en 2007</b>, en Mm€:', otra07, {
          dec: 0, unidad: 'Mm€',
          errores: [
            { v: cap07 - ied07 - cart07, msg: 'Has igualado a CC+CK en lugar de a CF = −(CC+CK) = ' + s0(cf07) + ' Mm€.' },
            { v: -cc07 - ied07 - cart07, msg: 'Has olvidado sumar CK (+' + e0(ck07) + ') antes de hallar CF = −(CC + CK).' }
          ],
          pista: '1) Halle CC + CK en 2007. 2) Cambie el signo para obtener CF. 3) Despeje H en CF = IED + Cartera + H.',
          explica: eq('CC + CK = ' + s0(cc07) + ' + ' + e0(ck07) + ' = ' + s0(cap07) + ' &nbsp;⟹&nbsp; CF<sub>2007</sub> = ' + s0(cf07)) +
            eq(s0(cf07) + ' = (' + s0(ied07) + ') + (' + s0(cart07) + ') + H<sub>2007</sub> &nbsp;⟹&nbsp; <b>H<sub>2007</sub> = ' + s0(otra07) + ' Mm€</b>') +
            '<p>En 2007 la banca española dependía de fuertes préstamos interbancarios europeos (+' + e0(otra07) + ' Mm€) además de emitir cédulas y bonos (+' + e0(cart07) + ' Mm€).</p>'
        }),
        num('e', 'Importe de <b>(H) Otra inversión y reservas en 2026</b>, en Mm€:', otra26, {
          dec: 0, unidad: 'Mm€',
          errores: [
            { v: cap26 - ied26 - cart26, msg: 'Recuerde que CF = −(CC + CK) = ' + s0(cf26) + ' Mm€.' },
            { v: -cc26 - ied26 - cart26, msg: 'Falta incluir los fondos NextGen (CK = +' + e0(ck26) + ') en la capacidad de financiación.' }
          ],
          pista: 'Repita el proceso para 2026: CC + CK → CF = −(CC + CK) → despeje H.',
          explica: eq('CC + CK = ' + s0(cc26) + ' + ' + e0(ck26) + ' = ' + s0(cap26) + ' &nbsp;⟹&nbsp; CF<sub>2026</sub> = ' + s0(cf26)) +
            eq(s0(cf26) + ' = (' + s0(ied26) + ') + (' + s0(cart26) + ') + H<sub>2026</sub> &nbsp;⟹&nbsp; <b>H<sub>2026</sub> = ' + s0(otra26) + ' Mm€</b>') +
            '<p>En 2026 España exporta ahorro neto, reduciendo deuda exterior y mejorando su Posición de Inversión Internacional Neta (PIIN).</p>'
        })
      ];

      return {
        enunciado: enun,
        preguntas: preg,
        grafico: {
          titulo: 'España 2007 frente a 2026: giro de la Balanza de Pagos (Mm€)',
          nota: 'El vuelco en Servicios (+' + e0(s26 - s07) + ' Mm€), el menor déficit de mercancías y los fondos NextGen (+' + e0(ck26) + ' Mm€) transforman una necesidad de financiación masiva en capacidad de financiación.',
          render: function () {
            return svgBarrasSigno({
              titulo: 'España 2007 vs 2026',
              ylab: 'Miles de millones de € (Mm€)',
              col1: C.crimson,
              col2: C.cobalt,
              items: [
                { etq: 'Bienes', v1: b07, v2: b26 },
                { etq: 'Servicios', v1: s07, v2: s26 },
                { etq: 'Cuenta\nCorr. (CC)', v1: cc07, v2: cc26 },
                { etq: 'CC + CK', v1: cap07, v2: cap26 },
                { etq: 'Cuenta\nFin. (CF)', v1: cf07, v2: cf26 }
              ],
              leyenda: [
                { color: C.crimson, etiqueta: 'España 2007 (Burbuja)' },
                { color: C.cobalt, etiqueta: 'España 2026 (Estimación)' }
              ]
            });
          }
        }
      };
    }
  });

  /* =====================================================================
     EJERCICIO 4 · PARIDAD DESCUBIERTA DE TIPOS DE INTERÉS (UIP)
     ===================================================================== */
  MP.registrar('epd7', {
    id: 'uip-tipo-cambio', icono: '💱', sesion: 'S15',
    titulo: 'Paridad Descubierta de Tipos de Interés (UIP) y tipo de cambio',
    resumen: 'Arbitraje con 1.000 € entre bonos europeos y estadounidenses, tipo de cambio de equilibrio E*, aproximación lineal, choque de la Fed y coste del petróleo en euros.',
    generar: function (R) {
      var cap = R.elegir([1000, 2000, 5000]);
      var i0 = R.elegir([0.020, 0.0225, 0.025, 0.0275, 0.030]);
      var diff0 = R.elegir([0.010, 0.0125, 0.015, 0.0175, 0.020]);
      var is0 = MP.redondear(i0 + diff0, 4);
      var Ee = R.elegir([1.10, 1.12, 1.14, 1.15, 1.16]);
      var diFed = R.elegir([0.0075, 0.010, 0.0125, 0.015]);
      var is1 = MP.redondear(is0 + diFed, 4);
      var brentUsd = R.elegir([75, 80, 85, 90, 95]);

      var eurA = cap * (1 + i0);
      var eurB_igual = cap * (1 + is0);
      var E0 = ((1 + i0) / (1 + is0)) * Ee;
      var apprPct = ((Ee - E0) / E0) * 100;
      var E1 = ((1 + i0) / (1 + is1)) * Ee;
      var depPct = ((E1 - E0) / E0) * 100;
      var brent0 = brentUsd / E0;
      var brent1 = brentUsd / E1;
      var iDef = (1 + is1) * (E0 / Ee) - 1;

      var enun = '<p>Un gestor europeo dispone hoy (año <i>t</i>) de <b>' + e0(cap) + ' €</b> y compara dos bonos soberanos sin riesgo a 1 año (convención Blanchard: <b>E<sub>t</sub> = dólares por 1 euro, $/€</b>):</p>' +
        '<div class="datos">' +
        'Bono europeo (BCE): <b>i<sub>t</sub> = ' + pu(i0) + '</b><br>' +
        'Bono estadounidense (Fed): <b>i<sub>t</sub><sup>*</sup> = ' + pu(is0) + '</b><br>' +
        'Tipo de cambio esperado dentro de 1 año: <b>E<sub>t+1</sub><sup>e</sup> = ' + e4(Ee) + ' $/€</b>' +
        '</div>';

      var preg = [
        num('a', 'Si hoy el euro cotizase a E<sub>t</sub> = ' + e4(Ee) + ' $/€ (igual al esperado), ¿cuántos <b>euros</b> obtendría en <i>t</i>+1 invirtiendo los ' + e0(cap) + ' € en el <b>bono estadounidense</b>?', eurB_igual, {
          dec: 2, unidad: '€',
          errores: [
            { v: eurA, msg: 'Eso es lo que rinde el bono europeo (' + e2(eurA) + ' €), no el estadounidense.' },
            { v: cap * Ee * (1 + is0), msg: 'Has dejado el resultado en dólares. Falta dividir entre E_{t+1}^e = ' + e4(Ee) + ' para volver a euros.' }
          ],
          pista: '1) Pase a dólares multiplicando por E_t. 2) Multiplique por (1 + i*). 3) Vuelva a euros dividiendo por E_{t+1}^e.',
          explica: eq(e0(cap) + ' × ' + e4(Ee) + ' × (1 + ' + fmt(is0, 4) + ') / ' + e4(Ee) + ' = <b>' + e2(eurB_igual) + ' €</b>') +
            '<p>Frente a los <b>' + e2(eurA) + ' €</b> del bono europeo, el capital huiría al dólar depreciando el euro hoy (↓ E<sub>t</sub>).</p>'
        }),
        num('b', 'Tipo de cambio al contado de equilibrio hoy según la <b>UIP exacta (E<sub>t</sub><sup>*</sup>)</b>, en $/€ (4 decimales):', E0, {
          dec: 4, tol: 0.0005, unidad: '$/€',
          errores: [
            { v: ((1 + is0) / (1 + i0)) * Ee, msg: 'Has invertido el cociente de tipos: al pagar menos el euro (i < i*), el euro hoy debe cotizar POR DEBAJO de E^e.' }
          ],
          pista: 'Aplique la condición de no arbitraje: E_t* = [(1 + i_t) / (1 + i_t*)] · E_{t+1}^e.',
          explica: eq('E<sub>t</sub><sup>*</sup> = ' + fr('1 + ' + fmt(i0, 4), '1 + ' + fmt(is0, 4)) + ' × ' + e4(Ee) + ' = <b>' + e4(E0) + ' $/€</b>') +
            '<p>Con este tipo de cambio, la apreciación esperada del euro hasta ' + e4(Ee) + ' (+' + e2(apprPct) + '%) compensa exactamente el menor tipo de interés europeo (−' + e2(diff0 * 100) + ' pp).</p>'
        }),
        sep('<p><b>Choque monetario de la Fed:</b> la Reserva Federal sube su tipo de interés hasta <b>i<sub>t</sub><sup>*′</sup> = ' + pu(is1) + '</b>, mientras el BCE mantiene <b>i<sub>t</sub> = ' + pu(i0) + '</b> y <b>E<sub>t+1</sub><sup>e</sup> = ' + e4(Ee) + ' $/€</b> no cambia.</p>'),
        num('c', 'Nuevo tipo de cambio de equilibrio tras la subida de la Fed (E<sub>t</sub>′), en $/€ (4 decimales):', E1, {
          dec: 4, tol: 0.0005, unidad: '$/€',
          errores: [
            { v: ((1 + is1) / (1 + i0)) * Ee, msg: 'Si sube el tipo en EE. UU., el euro se deprecia (E baja), no se aprecia.' }
          ],
          pista: 'Sustituya i*′ = ' + pu(is1) + ' en la ecuación de la UIP.',
          explica: eq('E<sub>t</sub>′ = ' + fr('1 + ' + fmt(i0, 4), '1 + ' + fmt(is1, 4)) + ' × ' + e4(Ee) + ' = <b>' + e4(E1) + ' $/€</b>') +
            '<p>El euro se deprecia un <b>' + e2(depPct) + '%</b> respecto a E<sub>t</sub><sup>*</sup>.</p>'
        }),
        num('d', 'Si el barril de petróleo Brent cotiza a <b>' + e0(brentUsd) + ' $</b>, ¿cuánto cuesta en <b>euros</b> después de la subida de la Fed?', brent1, {
          dec: 2, unidad: '€',
          errores: [
            { v: brent0, msg: 'Ese es el precio ANTES de la subida de la Fed (' + e2(brent0) + ' €). Use el nuevo tipo E_t′ = ' + e4(E1) + '.' },
            { v: brentUsd * E1, msg: 'Como E está en dólares por euro ($/€), para pasar de dólares a euros hay que DIVIDIR entre E, no multiplicar.' }
          ],
          pista: 'Precio en euros = (Precio en dólares) / E_t′.',
          explica: eq('Antes: ' + fr(e0(brentUsd) + ' $', e4(E0)) + ' = ' + e2(brent0) + ' € &nbsp;&nbsp;|&nbsp;&nbsp; Después: ' + fr(e0(brentUsd) + ' $', e4(E1)) + ' = <b>' + e2(brent1) + ' €</b> (+' + e2(brent1 - brent0) + ' €)')
        }),
        num('e', '¿A qué tipo de interés (i<sub>t</sub>′) en % debería subir tipos el BCE si quisiera evitar por completo la depreciación y mantener el euro en E<sub>t</sub><sup>*</sup> = ' + e4(E0) + '?', iDef * 100, {
          dec: 2, tol: 0.03, unidad: '%',
          errores: [
            { v: is1 * 100, msg: 'No hace falta igualar a la Fed: basta con restaurar el diferencial inicial para mantener E_t*.' }
          ],
          pista: 'Imponiendo E_t = E_t* con i*′ = ' + pu(is1) + ', despeje i_t′ de 1 + i_t′ = (1 + i*′) · (E_t* / E^e).',
          explica: eq('1 + i<sub>t</sub>′ = (1 + ' + fmt(is1, 4) + ') × ' + fr(e4(E0), e4(Ee)) + ' = ' + e4(1 + iDef) + ' &nbsp;⟹&nbsp; <b>i<sub>t</sub>′ = ' + pu(iDef) + '</b>') +
            '<p>En la aproximación lineal, el BCE debe subir prácticamente lo mismo que la Fed (+' + e2(diFed * 100) + ' pp).</p>'
        })
      ];

      return {
        enunciado: enun,
        preguntas: preg,
        grafico: {
          titulo: 'Curva UIP en el plano (E, i): choque de la Fed y defensa del BCE',
          nota: 'La subida de i* desplaza la curva UIP a la izquierda (A → B: depreciación del euro). Si el BCE sube tipos hasta i′, el equilibrio se mueve sobre la nueva UIP hasta C.',
          render: function () {
            var iLo = Math.max(0.5, i0 * 100 - 1.2);
            var iHi = iDef * 100 + 1.4;
            function fE(iPct, iStar) { return ((1 + iPct / 100) / (1 + iStar)) * Ee; }
            var xVals = [fE(iLo, is1), fE(iHi, is0), E0, E1];
            return MP.grafico({
              titulo: 'Curva UIP (E frente a i)',
              x: MP.rango(xVals, 0.14),
              y: [iLo, iHi],
              xlab: 'Tipo de cambio nominal, E ($/€)',
              ylab: 'Tipo de interés europeo, i (%)',
              fmtX: function (t) { return fmt(t, 3); },
              fmtY: function (t) { return fmt(t, 1) + '%'; },
              lineas: [
                { pts: [[fE(iLo, is0), iLo], [fE(iHi, is0), iHi]], color: C.cobalt, etiqueta: 'UIP₀ (i* = ' + pu(is0) + ')' },
                { pts: [[fE(iLo, is1), iLo], [fE(iHi, is1), iHi]], color: C.crimson, etiqueta: 'UIP₁ (i*′ = ' + pu(is1) + ')', etqEn: 'inicio' }
              ],
              flechas: [
                { de: [E0, i0 * 100], a: [E1, i0 * 100], color: C.crimson },
                { de: [E1, i0 * 100], a: [E0, iDef * 100], color: C.teal, dash: '5 4' }
              ],
              puntos: [
                { x: E0, y: i0 * 100, color: C.gold, etiqueta: 'A (' + fmt(E0, 3) + ')' },
                { x: E1, y: i0 * 100, color: C.crimson, etiqueta: 'B (' + fmt(E1, 3) + ')' },
                { x: E0, y: iDef * 100, color: C.teal, etiqueta: 'C (' + pu(iDef) + ')' }
              ]
            });
          }
        }
      };
    }
  });
})();
