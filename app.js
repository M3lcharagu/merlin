document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // Initialize TradingView Lightweight Chart
  const chartElement = document.getElementById('tv-chart');
  const chart = LightweightCharts.createChart(chartElement, {
    width: chartElement.clientWidth,
    height: 320,
    layout: {
      background: { color: '#FAFAFA' },
      textColor: '#0F172A',
    },
    grid: {
      vertLines: { color: '#E5E7EB' },
      horzLines: { color: '#E5E7EB' },
    },
    crosshair: {
      mode: LightweightCharts.CrosshairMode.Normal,
    },
    timeScale: {
      borderColor: '#E5E7EB',
      timeVisible: true,
      secondsVisible: false,
    },
  });

  const candlestickSeries = chart.addCandlestickSeries({
    upColor: '#10B981',
    downColor: '#EF4444',
    borderVisible: false,
    wickUpColor: '#10B981',
    wickDownColor: '#EF4444',
  });

  // Sample 15-Minute Candlestick Data
  const sampleCandles = [
    { time: 1672531200, open: 2020.0, high: 2022.5, low: 2019.0, close: 2021.5 },
    { time: 1672532100, open: 2021.5, high: 2025.0, low: 2021.0, close: 2024.0 },
    { time: 1672533000, open: 2024.0, high: 2029.0, low: 2023.5, close: 2028.5 },
    { time: 1672533900, open: 2028.5, high: 2031.0, low: 2027.0, close: 2029.0 },
    { time: 1672534800, open: 2029.0, high: 2034.5, low: 2028.0, close: 2033.0 },
  ];

  candlestickSeries.setData(sampleCandles);

  // Add Price Target Lines
  const entryLine = candlestickSeries.createPriceLine({
    price: 2028.10,
    color: '#10B981',
    lineWidth: 2,
    lineStyle: LightweightCharts.LineStyle.Solid,
    axisLabelVisible: true,
    title: 'BUY LIMIT ENTRY (FVG 50%)',
  });

  const stopLossLine = candlestickSeries.createPriceLine({
    price: 2024.00,
    color: '#EF4444',
    lineWidth: 2,
    lineStyle: LightweightCharts.LineStyle.Dashed,
    axisLabelVisible: true,
    title: 'STOP LOSS (SL)',
  });

  const takeProfitLine = candlestickSeries.createPriceLine({
    price: 2036.30,
    color: '#0284C7',
    lineWidth: 2,
    lineStyle: LightweightCharts.LineStyle.Dashed,
    axisLabelVisible: true,
    title: 'TAKE PROFIT (TP 1:2)',
  });

  // Handle Window Resize for Responsive Charting
  window.addEventListener('resize', () => {
    chart.applyOptions({ width: chartElement.clientWidth });
  });

  // Simulate Command Run Action
  const submitBtn = document.getElementById('submit-btn');
  const inputField = document.getElementById('command-input');

  submitBtn.addEventListener('click', () => {
    const query = inputField.value.trim();
    if (!query) return;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>ANALYZING...</span>`;

    // Simulated API execution response delay
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>RUN ANALYSIS</span><i data-lucide="send" class="w-4 h-4"></i>`;
      lucide.createIcons();
      alert('Analysis updated successfully based on live market & news data stream!');
    }, 1200);
  });
});
