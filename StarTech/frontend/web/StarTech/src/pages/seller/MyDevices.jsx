import { useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import FilterTabs from '../../components/common/FilterTabs';
import DataTable from '../../components/common/DataTable';
import StatusChip from '../../components/common/StatusChip';
import { formatPrice } from '../../utils/format';

const ACTION_KEYS = {
  pending: 'common.view',
  approved: 'common.edit',
  rejected: 'device.fix',
};

export default function MyDevices() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { devices } = useStore();
  const [tab, setTab] = useState('all');
  const mine = devices.filter((d) => d.seller === CURRENT_SELLER);
  const count = (s) => mine.filter((d) => d.status === s).length;

  return (
    <>
      <PageHeader
        title={t('nav.myDevices')}
        subtitle={t('seller.devicesSummary', {
          total: mine.length,
          approved: count('approved'),
          pending: count('pending'),
          rejected: count('rejected'),
        })}
      />
      <FilterTabs value={tab} onChange={setTab} items={mine} values={['approved', 'pending', 'rejected']} />
      <DataTable rows={mine.filter((d) => tab === 'all' || d.status === tab)} columns={[
        { label: t('device.name'), render: (d) => <Box component="span" sx={{ fontWeight: 600 }}>{d.name}</Box> },
        { label: t('device.condition'), render: (d) => <Box component="span" sx={{ color: 'text.secondary' }}>{t(`condition.${d.condition}`)}</Box> },
        { label: t('device.price'), render: (d) => <Box component="span" sx={{ color: 'text.secondary' }}>{formatPrice(d.price, lang)}</Box> },
        { label: t('device.stock'), render: (d) => <Box component="span" sx={{ color: 'text.secondary' }}>{d.stock}</Box> },
        { label: t('common.status'), render: (d) => <StatusChip status={d.status} /> },
        {
          label: t('common.action'),
          render: (d) => (
            <Link
              component={RouterLink}
              to={`/seller/devices/${d.id}`}
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.875rem', fontWeight: 500, '&:hover': { color: 'text.primary' } }}
            >
              {t(ACTION_KEYS[d.status] ?? 'common.view')}
            </Link>
          ),
        },
      ]} />
    </>
  );
}
