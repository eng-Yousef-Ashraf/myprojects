import Box from '@mui/material/Box';
import Switch from '@mui/material/Switch';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import { formatDate } from '../../utils/format';

export default function Sellers() {
  const { t, i18n } = useTranslation();
  const { sellers, devices, toggleSeller } = useStore();
  const count = (name, status) => devices.filter((d) => d.seller === name && d.status === status).length;

  return (
    <>
      <PageHeader title={t('nav.sellers')} />
      <DataTable rowKey="name" rows={sellers} columns={[
        { label: t('auth.storeName'), render: (s) => s.name },
        { label: t('auth.email'), render: (s) => <Box component="span" dir="ltr">{s.email}</Box> },
        { label: t('admin.live'), render: (s) => count(s.name, 'approved') },
        { label: t('status.pending'), render: (s) => count(s.name, 'pending') },
        { label: t('common.date'), render: (s) => formatDate(s.joined, i18n.resolvedLanguage) },
        {
          label: t('admin.active'),
          render: (s) => <Switch checked={s.active} onChange={(e) => toggleSeller(s.name, e.target.checked)} slotProps={{ input: { 'aria-label': s.name } }} />,
        },
      ]} />
    </>
  );
}
