import { useMemo } from 'react';

import { TIMEFRAMES } from '@/constants';
import { useChartStore } from '@/store/chartStore';
import { useUIStore } from '@/store/uiStore';
import ReactECharts from 'echarts-for-react';
import { useShallow } from 'zustand/react/shallow';

import { Modal } from '@/components/ui/Modal';
import styles from './styles.module.scss';

export const PriceChartModal = () => {
  const isChartOpen = useUIStore((state) => state.isChartOpen);
  const closeChart = useUIStore((state) => state.closeChart);

  const { data, coinId, timeframe, setTimeframe, loadChart, loading, error } =
    useChartStore(
      useShallow((state) => ({
        data: state.data,
        coinId: state.coinId,
        timeframe: state.timeframe,
        setTimeframe: state.setTimeframe,
        loadChart: state.loadChart,
        loading: state.loading,
        error: state.error,
      }))
    );

  const safeData = data ?? [];

  const option = useMemo(() => {
    return {
      animation: false,
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const p = params[0];
          const date = new Date(p.value[0]);
          return `
            <div>
              <div><b>$${p.value[1].toFixed(2)}</b></div>
              <div style="opacity:0.7">${date.toLocaleString()}</div>
            </div>
          `;
        },
      },
      xAxis: {
        type: 'time',
        axisLabel: {
          formatter: (value: number) => new Date(value).toLocaleDateString(),
          hideOverlap: true,
        },
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          formatter: (value: number) => `$${value.toFixed(2)}`,
        },
      },
      grid: {
        left: 50,
        right: 20,
        top: 20,
        bottom: 30,
      },
      series: [
        {
          type: 'line',
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 2, color: '#4f46e5' },
          data: safeData.map((d) => [d.timestamp, d.price]),
        },
      ],
    };
  }, [safeData]);

  if (!coinId) return null;

  const onTimeframeChange = (value: number) => {
    if (value === timeframe) return;
    setTimeframe(value);
    loadChart(coinId, value);
  };

  return (
    <Modal open={isChartOpen} onClose={closeChart}>
      <div className={styles.priceChartModal}>
        <div className={styles.header}>
          <div className={styles.timeframes}>
            {Object.values(TIMEFRAMES).map((item) => (
              <button
                key={item}
                onClick={() => onTimeframeChange(item)}
                className={`${styles.timeframeButton} ${
                  item === timeframe ? styles.active : ''
                }`}
              >
                {item}D
              </button>
            ))}
          </div>

          <button className={styles.closeButton} onClick={closeChart}>
            &times;
          </button>
        </div>

        <div className={styles.chartWrapper}>
          <ReactECharts option={option} className={styles.chart} />
          {loading && <div className={styles.overlay}>Loading...</div>}
          {error && <div className={styles.overlay}>{error}</div>}
        </div>
      </div>
    </Modal>
  );
};
