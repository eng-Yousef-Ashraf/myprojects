import { Link as RouterLink, useParams } from 'react-router';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import PageHeader from '../../components/common/PageHeader';
import DeviceThumb from '../../components/common/DeviceThumb';
import ConditionChip from '../../components/common/ConditionChip';
import StatusChip from '../../components/common/StatusChip';
import { formatDate, formatPrice } from '../../utils/format';

function MiniStat({ label, value, badge }) {
  return (
    <Card sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{label}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
        <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>{value}</Typography>
        <Chip label={badge} size="small" sx={{ bgcolor: 'soft.success', color: 'success.main', height: 20, fontSize: '0.6875rem', fontWeight: 600 }} />
      </Box>
    </Card>
  );
}

function DetailRow({ label, value }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3, py: 2.5, borderTop: 1, borderColor: 'divider' }}>
      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>{label}</Typography>
      {typeof value === 'string' || typeof value === 'number'
        ? <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8125rem' }}>{value}</Typography>
        : value}
    </Box>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { devices, updateDevice } = useStore();
  const device = devices.find((d) => d.id === Number(id));

  if (!device) return <Alert severity="error">{t('common.noResults')}</Alert>;

  const sku = device.sku || `ST-${String(device.id).padStart(3, '0')}-${device.condition.slice(0, 2).toUpperCase()}`;
  const isLive = device.status === 'approved';
  const displayStatus = device.stock === 0 ? 'out_of_stock' : isLive ? 'active' : device.status === 'rejected' ? 'unpublished' : 'pending';

  return (
    <>
      <Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.5 }}>
          <Link component={RouterLink} to="/admin/listings" underline="hover" sx={{ color: 'text.secondary' }}>
            {t('nav.products')}
          </Link>
          {' › '}
          <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>{device.name}</Box>
        </Typography>
        <PageHeader
          title={device.name}
          subtitle={t('admin.publishedMeta', { sku, date: formatDate(device.date, lang) })}
          actions={(
            <Button
              variant="outlined"
              color="ink"
              size="small"
              onClick={() => updateDevice(device.id, { status: isLive ? 'rejected' : 'approved' })}
              sx={{ bgcolor: 'background.paper', borderColor: 'divider', borderRadius: 1, px: 4 }}
            >
              {t(isLive ? 'admin.unpublish' : 'admin.publish')}
            </Button>
          )}
        />
      </Box>

      <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: '280px minmax(0, 1fr)' }, alignItems: 'start' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Card sx={{ p: 4 }}>
            <DeviceThumb size={240} sx={{ width: '100%', height: 245, borderRadius: '10px', p: 3 }} />
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{t('admin.deviceInfo')}</Typography>
            <Box>
              <Chip
                label={t('admin.importedDb')}
                size="small"
                sx={{ bgcolor: 'soft.success', color: 'success.main', fontWeight: 600, fontSize: '0.6875rem' }}
              />
            </Box>
          </Card>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
            <MiniStat label={t('admin.views30d')} value="2,418" badge="+18%" />
            <MiniStat label={t('admin.addToCart')} value="186" badge="+9%" />
            <MiniStat label={t('admin.unitsSold')} value="34" badge="+12%" />
          </Box>

          <Card sx={{ p: 5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('admin.listingDetails')}</Typography>
            <DetailRow label={t('device.condition')} value={<ConditionChip condition={device.condition} />} />
            <DetailRow label={t('device.price')} value={formatPrice(device.price, lang)} />
            <DetailRow label={t('device.stock')} value={t('admin.units', { count: device.stock })} />
            <DetailRow label={t('addDevice.warrantyLabel')} value={t('addDevice.months', { count: 12 })} />
            <DetailRow label={t('common.status')} value={<StatusChip status={displayStatus} />} />
            <DetailRow label={t('admin.customerRating')} value="★ 4.9" />
          </Card>

          <Card sx={{ p: 5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('device.specifications')}</Typography>
            {(device.specs || []).map(([label, value]) => (
              <DetailRow key={label} label={label} value={value} />
            ))}
          </Card>
        </Box>
      </Box>
    </>
  );
}
