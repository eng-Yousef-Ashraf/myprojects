import { Link as RouterLink } from 'react-router';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { splitSale, useStore } from '../../store/StoreProvider';
import PageHeader from '../../components/common/PageHeader';
import BarChart from '../../components/common/BarChart';
import StatusChip from '../../components/common/StatusChip';
import { formatPrice } from '../../utils/format';

function MetricCard({ label, value, badge, tone = 'success' }) {
  return (
    <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{label}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>{value}</Typography>
        <Chip
          label={badge}
          size="small"
          sx={(theme) => ({
            height: 22,
            fontSize: '0.6875rem',
            fontWeight: 600,
            bgcolor: `soft.${tone}`,
            color: tone === 'warning' ? theme.palette.condition.used.fg : theme.palette[tone].main,
          })}
        />
      </Box>
    </Card>
  );
}

export default function AdminDashboard() {
  const { t, i18n } = useTranslation();
  const price = (v) => formatPrice(v, i18n.resolvedLanguage);
  const { devices, orders, commission } = useStore();
  const pending = devices.filter((d) => d.status === 'pending').length;
  const approved = devices.filter((d) => d.status === 'approved');
  const lowStock = approved.filter((d) => d.stock > 0 && d.stock <= 5).length;
  const earned = orders.reduce((s, o) => s + splitSale(o.total, commission).fee, 0);

  return (
    <>
      <PageHeader title={t('admin.greeting')} subtitle={t('admin.greetingSubtitle')} />

      {pending > 0 && (
        <Alert
          severity="warning"
          icon={false}
          action={(
            <Button component={RouterLink} to="/admin/approvals" variant="contained" color="ink" size="small" sx={{ borderRadius: 1, px: 4 }}>
              {t('admin.reviewNow')}
            </Button>
          )}
          sx={{ borderRadius: '10px', alignItems: 'center', py: 2, px: 4, fontWeight: 600 }}
        >
          {t('admin.waiting', { total: pending })}
        </Alert>
      )}

      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))' }}>
        <MetricCard label={t('admin.commission30')} value={price(earned)} badge="+12.4%" />
        <MetricCard label={t('nav.orders')} value={orders.length} badge="+8.1%" />
        <MetricCard
          label={t('admin.activeListings')}
          value={approved.length}
          badge={t('admin.lowStock', { count: lowStock })}
          tone="warning"
        />
        <MetricCard label={t('admin.avgRating')} value="4.9" badge="+0.1" />
      </Box>

      <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.85fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
        {/* Sample weekly history. Connect to real totals later. */}
        <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('admin.commissionOverview')}</Typography>
            <Chip label={t('admin.last12Weeks')} size="small" sx={{ bgcolor: 'surface.image', color: 'text.secondary', fontWeight: 500 }} />
          </Box>
          <BarChart values={[2100, 2600, 2400, 3100, 2900, 3800, 3400, 4100, 3600, 4500, 3900, Math.max(earned, 4800)]} height={220} format={price} />
        </Card>

        <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('admin.recentOrders')}</Typography>
          {orders.slice(0, 4).map((o, idx) => (
            <Box
              key={o.id}
              component={RouterLink}
              to={`/admin/orders/${o.id}`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 3,
                py: 3,
                borderTop: idx === 0 ? 0 : 1,
                borderColor: 'divider',
                textDecoration: 'none',
                color: 'inherit',
                '&:hover .order-id': { color: 'primary.main' },
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography className="order-id" variant="subtitle2" sx={{ fontWeight: 700 }}>
                  #{o.id}
                </Typography>
                <Typography variant="caption" noWrap sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                  {o.device} · {o.customer}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1, flexShrink: 0 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {price(o.total)}
                </Typography>
                <StatusChip status={o.status} />
              </Box>
            </Box>
          ))}
        </Card>
      </Box>
    </>
  );
}
