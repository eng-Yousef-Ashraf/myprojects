// Sellers ship and print. Admin only watches.
import { Link as RouterLink, useParams } from 'react-router';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { splitSale, useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import DeviceThumb from '../../components/common/DeviceThumb';
import ConditionChip from '../../components/common/ConditionChip';
import { formatDate, formatPrice } from '../../utils/format';

const getInitials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

function Row({ label, value, bold }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3 }}>
      <Typography variant="body2" sx={{ color: bold ? 'text.primary' : 'text.secondary', fontWeight: bold ? 700 : 400, fontSize: '0.8125rem' }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: bold ? 700 : 600, fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
        {value}
      </Typography>
    </Box>
  );
}

const PROGRESS = { pending: 2, shipped: 3, delivered: 4, cancelled: 0 };

export default function OrderDetails({ role }) {
  const { orderId } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { orders, devices, commission, setOrderStatus } = useStore();
  const order = orders.find((o) => o.id === orderId && (role === 'admin' || o.seller === CURRENT_SELLER));

  if (!order) return <Alert severity="error">{t('common.noResults')}</Alert>;

  const { fee, net } = splitSale(order.total, commission);
  const price = (v) => formatPrice(v, lang);
  const matchedDevice = devices.find((d) => d.name === order.device);
  const customerOrders = orders.filter((o) => o.customer === order.customer).length;
  const activeCount = PROGRESS[order.status] ?? 1;
  const fulfilmentSteps = ['stepPlaced', 'stepConfirmed', 'stepShipped', 'stepDelivered'];

  return (
    <>
      <Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.5 }}>
          <Link component={RouterLink} to={`/${role}/orders`} underline="hover" sx={{ color: 'text.secondary' }}>
            {t('nav.orders')}
          </Link>
          {' › '}
          <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>#{order.id}</Box>
        </Typography>
        <PageHeader
          title={t('order.title', { id: order.id })}
          subtitle={t('order.placedMeta', {
            date: formatDate(order.date, lang),
            payment: t(order.payment === 'card' ? 'order.card' : 'order.cod'),
          })}
          actions={role === 'seller' && (
            <>
              <Button
                variant="outlined"
                color="ink"
                size="small"
                onClick={() => window.print()}
                sx={{ bgcolor: 'background.paper', borderColor: 'divider', borderRadius: 1 }}
              >
                {t('order.print')}
              </Button>
              {order.status === 'pending' && (
                <Button
                  variant="contained"
                  color="ink"
                  size="small"
                  onClick={() => setOrderStatus(order.id, 'shipped')}
                  sx={{ borderRadius: 1 }}
                >
                  {t('order.ship')}
                </Button>
              )}
            </>
          )}
        />
      </Box>

      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 310px' }, alignItems: 'start' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('order.items')}</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>
              <DeviceThumb size={68} sx={{ borderRadius: '8px' }} />
              <Box sx={{ flex: 1, minWidth: 160, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{order.device}</Typography>
                <Box><ConditionChip condition={matchedDevice?.condition || 'new'} /></Box>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {order.seller} · {t('order.qty', { count: 1 })}
                </Typography>
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                {price(order.total)}
              </Typography>
            </Box>
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('order.fulfilment')}</Typography>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
              {fulfilmentSteps.map((stepKey, idx) => {
                const active = idx < activeCount;
                return (
                  <Box key={stepKey} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ height: 4, borderRadius: 999, bgcolor: active ? 'primary.main' : 'divider' }} />
                    <Typography
                      variant="caption"
                      sx={{ fontWeight: active ? 600 : 500, color: active ? 'text.primary' : 'text.secondary' }}
                    >
                      {t(`order.${stepKey}`)}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Card>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('order.customer')}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar sx={{ width: 38, height: 38, bgcolor: 'soft.primary', color: 'primary.main', fontSize: '0.75rem', fontWeight: 700 }}>
                {getInitials(order.customer)}
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{order.customer}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {t('order.ordersCity', { count: customerOrders, city: order.city })}
                </Typography>
              </Box>
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
              {order.email || `${order.customer.toLowerCase().replace(/\s+/g, '.')}@email.com`}
              <br />
              {order.phone || '+20 101 555 0198'}
            </Typography>
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('order.deliveryAddress')}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              {order.address || '18 Nasr St, Apt 5'}
              <br />
              {order.city}
              <br />
              {t('order.standardDelivery')}
            </Typography>
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('order.payment')}</Typography>
            <Row label={t('order.subtotal')} value={price(order.total)} />
            <Row label={t('order.delivery')} value={t('order.free')} />
            <Row label={t('order.total')} value={price(order.total)} bold />
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('money.split')}</Typography>
            <Row label={t('money.saleTotal')} value={price(order.total)} />
            <Row label={t('money.starTechCommission', { rate: commission })} value={price(fee)} />
            <Row label={t('money.paidToSeller')} value={price(net)} />
          </Card>
        </Box>
      </Box>
    </>
  );
}
