/* Gráficos históricos con ECharts (carga local, sin CDN) */
(function () {
  if (!window.echarts || !window.NUCLEAR_HISTORY) {
    var els = document.querySelectorAll('.chart');
    for (var i = 0; i < els.length; i++) {
      els[i].classList.add('chart-fallback');
      els[i].textContent = 'No se pudo cargar el gráfico interactivo. Los datos están disponibles en las tablas de la página.';
    }
    return;
  }

  var H = window.NUCLEAR_HISTORY;
  var years = H.years;
  var S = H.series;
  var nf = new Intl.NumberFormat('es-ES');
  var charts = [];

  var AXIS = '#93a4c3';
  var LINE = '#1e2d4a';
  var SPLIT = '#15213a';

  function base(extra) {
    var o = {
      textStyle: { fontFamily: 'Segoe UI, system-ui, sans-serif', color: AXIS },
      animationDuration: 700,
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#0c1322',
        borderColor: '#1e2d4a',
        borderWidth: 1,
        textStyle: { color: '#e8eef9', fontSize: 12.5 },
        axisPointer: { lineStyle: { color: '#3d4f70' } },
        valueFormatter: function (v) { return (v == null) ? '—' : nf.format(v) + ' ojivas'; }
      },
      grid: { left: 14, right: 22, top: 46, bottom: 18, containLabel: true }
    };
    for (var k in extra) o[k] = extra[k];
    return o;
  }

  function xAxis() {
    return {
      type: 'category', boundaryGap: false, data: years,
      axisLine: { lineStyle: { color: LINE } },
      axisTick: { show: false },
      axisLabel: { color: AXIS, fontSize: 11, hideOverlap: true },
      axisPointer: { label: { backgroundColor: '#1e2d4a' } }
    };
  }

  function yAxis(opts) {
    var a = {
      type: 'value',
      splitLine: { lineStyle: { color: SPLIT } },
      axisLabel: { color: AXIS, fontSize: 11, formatter: function (v) { return nf.format(v); } }
    };
    for (var k in (opts || {})) a[k] = opts[k];
    return a;
  }

  function mount(id, option) {
    var el = document.getElementById(id);
    if (!el) return null;
    var chart = echarts.init(el, null, { renderer: 'canvas' });
    chart.setOption(option);
    charts.push(chart);
    return chart;
  }

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { charts.forEach(function (c) { c.resize(); }); }, 120);
  });

  /* ------------------------------------------------------------------
     1. Evolución del arsenal mundial (inventario total)
     ------------------------------------------------------------------ */
  mount('chart-mundo', base({
    legend: { show: false },
    grid: { left: 14, right: 26, top: 54, bottom: 34, containLabel: true },
    xAxis: xAxis(),
    yAxis: yAxis({ name: 'ojivas', nameTextStyle: { color: '#6b7d9c', padding: [0, 0, 0, 0] } }),
    series: [{
      name: 'Inventario mundial',
      type: 'line',
      smooth: 0.25,
      symbol: 'none',
      data: S['Mundo (inventario total)'],
      lineStyle: { width: 2.6, color: '#ffb020' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(255,176,32,.42)' },
          { offset: 1, color: 'rgba(255,176,32,.02)' }
        ])
      },
      markPoint: {
        symbol: 'circle', symbolSize: 9,
        itemStyle: { color: '#ff5d6c', borderColor: '#070b14', borderWidth: 2 },
        label: {
          show: true, position: 'top', distance: 8, color: '#fff', fontSize: 11.5, fontWeight: 700,
          backgroundColor: 'rgba(7,11,20,.85)', borderColor: '#ff5d6c', borderWidth: 1, borderRadius: 6, padding: [4, 8],
          formatter: function (p) { return 'Máximo ' + p.name + ': ' + nf.format(p.value); }
        },
        data: [{ type: 'max', name: '1986' }]
      },
      markLine: {
        symbol: 'none', silent: true,
        lineStyle: { color: '#4cc9f0', type: 'dashed', width: 1.2 },
        label: { color: '#4cc9f0', fontSize: 11, formatter: '2026: 12.187' },
        data: [{ yAxis: 12187 }]
      }
    }]
  }));

  /* ------------------------------------------------------------------
     2. Arsenal militar por país (1945-2026)
     ------------------------------------------------------------------ */
  var PAISES = [
    ['Estados Unidos', '#ffb020'],
    ['Rusia', '#ff5d6c'],
    ['China', '#4cc9f0'],
    ['Francia', '#9b8cff'],
    ['Reino Unido', '#35d07f'],
    ['India', '#f4a261'],
    ['Pakistán', '#2a9d8f'],
    ['Israel', '#e9c46a'],
    ['Corea del Norte', '#e76f51']
  ];

  mount('chart-paises', base({
    legend: {
      type: 'scroll', top: 0, left: 0, right: 0, icon: 'roundRect', itemWidth: 14, itemHeight: 8,
      textStyle: { color: AXIS, fontSize: 11.5 }, pageTextStyle: { color: AXIS }, pageIconColor: '#ffb020', pageIconInactiveColor: '#3a4a68'
    },
    grid: { left: 14, right: 24, top: 46, bottom: 62, containLabel: true },
    xAxis: xAxis(),
    yAxis: yAxis(),
    dataZoom: [
      { type: 'inside', start: 0, end: 100 },
      { type: 'slider', height: 16, bottom: 8, borderColor: LINE, backgroundColor: '#0c1322', fillerColor: 'rgba(255,176,32,.18)', handleStyle: { color: '#ffb020' }, textStyle: { color: AXIS, fontSize: 10 }, dataBackground: { lineStyle: { color: '#3a4a68' }, areaStyle: { color: '#15213a' } } }
    ],
    series: PAISES.map(function (p) {
      return {
        name: p[0], type: 'line', smooth: 0.2, symbol: 'none', showSymbol: false,
        data: S[p[0]], lineStyle: { width: 2.2, color: p[1] }, itemStyle: { color: p[1] },
        emphasis: { focus: 'series' }
      };
    })
  }));

  /* ------------------------------------------------------------------
     3. EE. UU. frente a Rusia (URSS)
     ------------------------------------------------------------------ */
  mount('chart-duelo', base({
    legend: { top: 0, left: 0, icon: 'roundRect', itemWidth: 14, itemHeight: 8, textStyle: { color: AXIS, fontSize: 11.5 } },
    grid: { left: 14, right: 24, top: 46, bottom: 28, containLabel: true },
    xAxis: xAxis(),
    yAxis: yAxis(),
    series: [
      {
        name: 'Estados Unidos', type: 'line', smooth: 0.2, symbol: 'none', data: S['Estados Unidos'],
        lineStyle: { width: 2.4, color: '#ffb020' }, itemStyle: { color: '#ffb020' },
        markPoint: { symbol: 'circle', symbolSize: 8, itemStyle: { color: '#ffb020' }, data: [{ type: 'max', name: 'EE. UU.' }], label: { show: false } }
      },
      {
        name: 'Rusia (URSS)', type: 'line', smooth: 0.2, symbol: 'none', data: S['Rusia'],
        lineStyle: { width: 2.4, color: '#ff5d6c' }, itemStyle: { color: '#ff5d6c' },
        markPoint: { symbol: 'circle', symbolSize: 8, itemStyle: { color: '#ff5d6c' }, data: [{ type: 'max', name: 'Rusia' }], label: { show: false } }
      }
    ]
  }));

  /* ------------------------------------------------------------------
     4. EE. UU.: evolución histórica del arsenal militar
     ------------------------------------------------------------------ */
  mount('chart-eeuu', base({
    legend: { show: false },
    grid: { left: 14, right: 26, top: 54, bottom: 34, containLabel: true },
    xAxis: xAxis(),
    yAxis: yAxis(),
    series: [{
      name: 'Arsenal militar de EE. UU.',
      type: 'line', smooth: 0.22, symbol: 'none', data: S['Estados Unidos'],
      lineStyle: { width: 2.8, color: '#ffb020' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(255,176,32,.45)' },
          { offset: 1, color: 'rgba(255,176,32,.02)' }
        ])
      },
      markPoint: {
        symbol: 'circle', symbolSize: 9,
        itemStyle: { color: '#ff5d6c', borderColor: '#070b14', borderWidth: 2 },
        label: {
          show: true, position: 'top', distance: 8, color: '#fff', fontSize: 11.5, fontWeight: 700,
          backgroundColor: 'rgba(7,11,20,.85)', borderColor: '#ff5d6c', borderWidth: 1, borderRadius: 6, padding: [4, 8],
          formatter: function (p) { return 'Máximo ' + p.name + ': ' + nf.format(p.value); }
        },
        data: [{ type: 'max', name: '1967' }]
      },
      markLine: {
        symbol: 'none', silent: true,
        lineStyle: { color: '#4cc9f0', type: 'dashed', width: 1.2 },
        label: { color: '#4cc9f0', fontSize: 11, formatter: '2026: 3.700' },
        data: [{ yAxis: 3700 }]
      }
    }]
  }));

  /* ------------------------------------------------------------------
     5. EE. UU.: composición del inventario en 2026 (dona)
     ------------------------------------------------------------------ */
  mount('chart-eeuu-composicion', base({
    tooltip: {
      trigger: 'item',
      backgroundColor: '#0c1322', borderColor: '#1e2d4a', borderWidth: 1,
      textStyle: { color: '#e8eef9', fontSize: 12.5 },
      formatter: function (p) { return p.marker + ' ' + p.name + '<br><b>' + nf.format(p.value) + ' ojivas</b> · ' + p.percent.toFixed(1) + ' %'; }
    },
    legend: { bottom: 0, left: 'center', icon: 'circle', itemWidth: 10, itemHeight: 10, textStyle: { color: AXIS, fontSize: 11.5 } },
    series: [{
      name: 'Inventario EE. UU. 2026',
      type: 'pie',
      radius: ['46%', '70%'],
      center: ['50%', '44%'],
      avoidLabelOverlap: true,
      itemStyle: { borderColor: '#0e1729', borderWidth: 2 },
      label: { color: '#e8eef9', fontSize: 11, formatter: '{c}' },
      labelLine: { lineStyle: { color: '#3a4a68' } },
      data: [
        { value: 1670, name: 'Desplegadas estratégicas', itemStyle: { color: '#ffb020' } },
        { value: 100, name: 'Desplegadas no estratégicas (Europa)', itemStyle: { color: '#ffd166' } },
        { value: 1930, name: 'Reserva', itemStyle: { color: '#4cc9f0' } },
        { value: 1342, name: 'Retiradas pendientes de desmantelar', itemStyle: { color: '#9b8cff' } }
      ]
    }]
  }));

  /* ------------------------------------------------------------------
     6. EE. UU.: cuota del arsenal mundial (1945-2026)
     ------------------------------------------------------------------ */
  mount('chart-eeuu-cuota', base({
    legend: { show: false },
    grid: { left: 14, right: 26, top: 30, bottom: 30, containLabel: true },
    tooltip: {
      trigger: 'axis', backgroundColor: '#0c1322', borderColor: '#1e2d4a', borderWidth: 1,
      textStyle: { color: '#e8eef9', fontSize: 12.5 },
      valueFormatter: function (v) { return (v == null) ? '—' : v.toFixed(1) + ' %'; }
    },
    xAxis: xAxis(),
    yAxis: yAxis({ max: 100, axisLabel: { color: AXIS, fontSize: 11, formatter: '{value} %' } }),
    series: [{
      name: 'Cuota de EE. UU. en el arsenal militar mundial',
      type: 'line', smooth: 0.25, symbol: 'none',
      data: years.map(function (y, i) {
        var w = 0;
        PAISES.forEach(function (p) { w += (S[p[0]][i] || 0); });
        var u = S['Estados Unidos'][i];
        return (w && u != null) ? Math.round((u / w) * 1000) / 10 : null;
      }),
      lineStyle: { width: 2.4, color: '#4cc9f0' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(76,201,240,.35)' },
          { offset: 1, color: 'rgba(76,201,240,.02)' }
        ])
      }
    }]
  }));
})();
