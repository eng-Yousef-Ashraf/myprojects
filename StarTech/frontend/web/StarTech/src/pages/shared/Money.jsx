// Seller "Earnings" and admin "Commissions": the same sales seen from two sides.
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import { splitSale, useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import StatGrid from '../../components/common/StatGrid';
import DataTable from '../../components/common/DataTable';
import StatusChip from '../../components/common/StatusChip';
import { formatDate, formatPrice } from '../../utils/format';

export default function Money({ role }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { orders, commission } = useStore();
  const price = (v) => formatPrice(v, lang);
  const rows = orders.filter((o) => o.status !== 'cancelled' && (role === 'admin' || o.seller === CURRENT_SELLER));
  const total = rows.reduce((s, o) => s + o.total, 0);
  const fees = rows.reduce((s, o) => s + splitSale(o.total, commission).fee, 0);
  const pendingPayout = rows
    .filter((o) => o.status !== 'delivered')
    .reduce((s, o) => s + splitSale(o.total, commission).net, 0);

  return (
    <>
      <PageHeader
        title={t(role === 'admin' ? 'nav.commissions' : 'nav.earnings')}
        subtitle={t(role === 'admin' ? 'money.rule' : 'money.earningsSubtitle', { rate: commission })}
      />
      <StatGrid
        items={role === 'admin'
          ? [
              [t('money.sales'), price(total)],
              [t('money.commission'), price(fees)],
              [t('money.sellerGets'), price(total - fees)],
            ]
          : [
              [t('seller.salesMonth'), price(total), t('seller.ordersCount', { count: rows.length })],
              [t('money.commissionRate', { rate: commission }), price(fees), t('money.commissionHint')],
              [t('money.yourEarnings'), price(total - fees), t('money.afterCommission')],
              [t('money.nextPayout'), price(pendingPayout), formatDate('2027-01-03', lang)],
            ]}
      />
      <DataTable
        rows={rows}
        columns={role === 'admin'
          ? [
              { label: t('order.id'), render: (o) => <Box component="span" sx={{ fontWeight: 700 }}>#{o.id}</Box> },
              { label: t('order.seller'), render: (o) => o.seller },
              { label: t('money.sale'), render: (o) => price(o.total) },
              { label: t('money.commission'), render: (o) => price(splitSale(o.total, commission).fee) },
              { label: t('money.sellerGets'), render: (o) => price(splitSale(o.total, commission).net) },
              { label: t('common.status'), render: (o) => <StatusChip status={o.status} /> },
            ]
          : [
              { label: t('order.id'), render: (o) => <Box component="span" sx={{ fontWeight: 700 }}>#{o.id}</Box> },
              { label: t('device.name'), render: (o) => <Box component="span" sx={{ color: 'text.secondary' }}>{o.device}</Box> },
              { label: t('money.sale'), render: (o) => <Box component="span" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{price(o.total)}</Box> },
              { label: t('money.commission'), render: (o) => <Box component="span" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{price(splitSale(o.total, commission).fee)}</Box> },
              { label: t('money.youGet'), render: (o) => <Box component="span" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{price(splitSale(o.total, commission).net)}</Box> },
              {
                label: t('money.payout'),
                render: (o) => (
                  <Box component="span" sx={{ color: 'text.secondary' }}>
                    {t(o.status === 'delivered' ? 'status.paid' : 'status.pending')}
                  </Box>
                ),
              },
            ]}
      />
    </>
  );
}
