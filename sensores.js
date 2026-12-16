// Contenido de los sensores de la Figura 1 (compartido por ar.html e index.html).
// x, y: centro del círculo del sensor en la imagen del marcador (0–1000 × 0–633 px).
export const SENSORES = [
  {
    id: 1, x: 125, y: 90, titulo: 'Sensor de presión',
    texto: 'Integrado en el cabezal SSE Laguna. Registra el perfil de extrusión de cada printlet: la presión de flujo estable refleja la reología de la tinta y cualquier desviación sirve como alerta en tiempo real.',
    graficas: [
      { src: 'img/sensores/presion_perfil.jpg', pie: 'Perfil de extrusión (presión frente al tiempo) con sus fases.' },
      { src: 'img/sensores/presion_lote.jpg', pie: 'Presión aplicada en cada printlet de un lote frente a los límites μ ± σ y μ ± 2σ.' },
    ],
  },
  {
    id: 2, x: 85, y: 310, titulo: 'Temperatura / humedad',
    texto: 'Registra la temperatura del extrusor y de la sala y la humedad relativa durante todo el lote. En el lote mostrado se mantuvieron estables: unos 40 °C en el extrusor, 23 °C en la sala y 65 % de humedad relativa.',
    graficas: [{ src: 'img/sensores/temp_humedad.jpg', pie: 'Temperatura del extrusor, temperatura de la sala y humedad relativa por printlet.' }],
  },
  {
    id: 3, x: 125, y: 540, titulo: 'Balanza integrada',
    texto: 'Pesa cada printlet justo después de imprimirlo y lo compara con el peso objetivo (± 7,5 %). Los 24 printlets del lote quedaron dentro de los límites.',
    graficas: [{ src: 'img/sensores/balanza_peso.jpg', pie: 'Peso de cada printlet frente al peso objetivo ± 7,5 %.' }],
  },
  {
    id: 4, x: 880, y: 95, titulo: 'Cámara superior',
    texto: 'Vista cenital de la placa de impresión: mide las dimensiones de cada printlet y detecta defectos de impresión.',
    graficas: [],
  },
  {
    id: 5, x: 900, y: 315, titulo: 'miniRaman', destacado: true,
    texto: 'Espectrómetro Raman portátil (Lightnovo) montado junto al cabezal. Barre cada printlet punto a punto (40 × 40) y genera un datacube con el contenido y la distribución espacial del API, sin destruir la muestra.',
    graficas: [
      { src: 'img/sensores/raman_banda.jpg', pie: 'Mapa Raman de la banda de 1152 cm⁻¹.' },
      { src: 'img/sensores/raman_pc1.jpg', pie: 'Mapa de puntuaciones PC1 (80,0 % de la varianza): distribución homogénea.' },
    ],
  },
  {
    id: 6, x: 880, y: 540, titulo: 'Cámara lateral',
    texto: 'Vista lateral de la placa: mide las dimensiones de cada printlet y detecta defectos de impresión.',
    graficas: [],
  },
];
