import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import { useTranslation } from 'react-i18next';
import { splitSale, useStore } from '../../store/StoreProvider';
import PageHeader from '../../components/common/PageHeader';
import BarChart from '../../components/common/BarChart';
import DeviceThumb from '../../components/common/DeviceThumb';
import { formatPrice } from '../../utils/format';

const MONTHS = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
const CONDITION_COLORS = { new: 'primary', used: 'warning', refurbished: 'success' };

function StatCard({ label, value, badge, negative }) {
  return (
    <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{label}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>{value}</Typography>
        <Chip
          label={badge}
          size="small"
          sx={{
            height: 22,
            fontSize: '0.6875rem',
            fontWeight: 600,
            bgcolor: negative ? 'soft.error' : 'soft.success',
            color: negative ? 'error.main' : 'success.main',
          }}
        />
      </Box>
    </Card>
  );
}

export default function Analytics() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const price = (v) => formatPrice(v, lang);
  const { orders, devices, commission } = useStore();
  const [range, setRange] = useState('last12Months');
  const [anchor, setAnchor] = useState(null);

  const total = orders.reduce((s, o) => s + o.total, 0);
  const earned = orders.reduce((s, o) => s + splitSale(o.total, commission).fee, 0);
  const avg = orders.length ? Math.round(total / orders.length) : 0;

  const conditionShares = ['new', 'used', 'refurbished'].map((c) => ({
    key: c,
    share: Math.round((devices.filter((d) => d.condition === c).length / (devices.length || 1)) * 100),
  }));

  const exportReport = () => {
    const lines = ['Metric,Value', `Commission,${earned}`, `Orders,${orders.length}`, `Avg Order,${avg}`, `Sales,${total}`];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analytics-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageHeader
        title={t('admin.analyticsTitle')}
        subtitle={t('admin.analyticsSubtitle')}
        actions={(
          <>
            <Button
              variant="outlined"
              color="ink"
              size="small"
              endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />}
              onClick={(e) => setAnchor(e.currentTarget)}
              sx={{ bgcolor: 'background.paper', borderColor: 'divider', borderRadius: 1 }}
            >
              {t(`admin.${range}`)}
            </Button>
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
              <MenuItem selected={range === 'last12Months'} onClick={() => { setRange('last12Months'); setAnchor(null); }}>{t('admin.last12Months')}</MenuItem>
              <MenuItem selected={range === 'last30Days'} onClick={() => { setRange('last30Days'); setAnchor(null); }}>{t('admin.last30Days')}</MenuItem>
            </Menu>
            <Button
              variant="outlined"
              color="ink"
              size="small"
              onClick={exportReport}
              sx={{ bgcolor: 'background.paper', borderColor: 'divider', borderRadius: 1 }}
            >
              {t('admin.exportReport')}
            </Button>
          </>
        )}
      />

      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))' }}>
        <StatCard label={t('admin.commissionEarned')} value={price(earned)} badge="+12.4%" />
        <StatCard label={t('nav.orders')} value={orders.length} badge="+8.1%" />
        <StatCard label={t('admin.avgOrderValue')} value={price(avg)} badge="+3.9%" />
        <StatCard label={t('admin.conversion')} value="3.4%" badge="-0.2%" negative />
      </Box>

      <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.85fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
        <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('admin.trend')}</Typography>
            <Chip label={t(`admin.${range}`)} size="small" sx={{ bgcolor: 'surface.image', color: 'text.secondary', fontWeight: 500 }} />
          </Box>
          <BarChart
            values={[2100, 2600, 2300, 3200, 2900, 3800, 3400, 4100, 3600, 4500, 3900, Math.max(earned, 4800)]}
            labels={MONTHS}
            height={230}
            format={price}
          />
        </Card>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('admin.byCondition')}</Typography>
            {conditionShares.map(({ key, share }) => (
              <Box key={key} sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{t(`condition.${key}`)}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{share}%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={share}
                  color={CONDITION_COLORS[key]}
                  aria-label={t(`condition.${key}`)}
                  sx={{ height: 6, borderRadius: 999, bgcolor: 'surface.image' }}
                />
              </Box>
            ))}
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('admin.topDevices')}</Typography>
            {devices.slice(0, 3).map((d, idx) => (
              <Box key={d.id} sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <DeviceThumb size={40} sx={{ borderRadius: '8px' }} />
                <Typography variant="subtitle2" noWrap sx={{ flex: 1, fontWeight: 600 }}>
                  {d.name}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
                  {t('admin.soldCount', { count: [34, 21, 17][idx] || 10 })}
                </Typography>
              </Box>
            ))}
          </Card>
        </Box>
      </Box>
    </>
  );
}
