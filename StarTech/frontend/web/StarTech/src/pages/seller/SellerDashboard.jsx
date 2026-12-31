import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import StatGrid from '../../components/common/StatGrid';
import DataTable from '../../components/common/DataTable';
import StatusChip from '../../components/common/StatusChip';
import { formatDate, formatPrice } from '../../utils/format';

export default function SellerDashboard() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { devices, orders } = useStore();
  const mine = devices.filter((d) => d.seller === CURRENT_SELLER);
  const myOrders = orders.filter((o) => o.seller === CURRENT_SELLER);
  const sales = myOrders.reduce((sum, o) => sum + o.total, 0);
  const count = (s) => mine.filter((d) => d.status === s).length;

  return (
    <>
      <PageHeader
        title={t('seller.welcome', { name: CURRENT_SELLER })}
        subtitle={t('seller.subtitle')}
      />
      <StatGrid items={[
        [t('seller.liveDevices'), count('approved'), t('seller.liveHint')],
        [t('seller.pendingApproval'), count('pending'), t('seller.pendingHint')],
        [t('status.rejected'), count('rejected'), t('seller.rejectedHint')],
        [t('seller.salesMonth'), formatPrice(sales, lang), t('seller.ordersCount', { count: myOrders.length })],
      ]} />
      <Typography variant="h5" component="h2">{t('seller.recent')}</Typography>
      <DataTable rows={mine.slice(0, 5)} columns={[
        { label: t('device.name'), render: (d) => <Box component="span" sx={{ fontWeight: 600 }}>{d.name}</Box> },
        { label: t('device.condition'), render: (d) => <Box component="span" sx={{ color: 'text.secondary' }}>{t(`condition.${d.condition}`)}</Box> },
        { label: t('device.price'), render: (d) => <Box component="span" sx={{ color: 'text.secondary' }}>{formatPrice(d.price, lang)}</Box> },
        { label: t('seller.submitted'), render: (d) => <Box component="span" sx={{ color: 'text.secondary' }}>{formatDate(d.date, lang)}</Box> },
        { label: t('common.status'), render: (d) => <StatusChip status={d.status} /> },
      ]} />
    </>
  );
}
