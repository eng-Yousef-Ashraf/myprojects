import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Switch from '@mui/material/Switch';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import FilterTabs from '../../components/common/FilterTabs';
import StatusChip from '../../components/common/StatusChip';
import { formatDate, formatPrice } from '../../utils/format';

function getDiscountStatus(d) {
  const today = new Date().toISOString().slice(0, 10);
  if (d.to && d.to < today) return 'expired';
  if (d.from && d.from > today) return 'scheduled';
  return 'active';
}

function DiscountStat({ label, value, badge }) {
  return (
    <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{label}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>{value}</Typography>
        <Chip
          label={badge}
          size="small"
          sx={{ bgcolor: 'soft.success', color: 'success.main', fontSize: '0.6875rem', fontWeight: 600, height: 22 }}
        />
      </Box>
    </Card>
  );
}

export default function Discounts() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { discounts, orders, toggleDiscount } = useStore();
  const [tab, setTab] = useState('all');

  const items = useMemo(
    () => discounts
      .filter((d) => d.seller === CURRENT_SELLER)
      .map((d) => ({ ...d, status: getDiscountStatus(d), active: d.active ?? true })),
    [discounts],
  );

  const count = (s) => items.filter((d) => d.status === s).length;
  const filtered = items.filter((d) => tab === 'all' || d.status === tab);
  const nextScheduled = items.filter((d) => d.status === 'scheduled').sort((a, b) => a.from.localeCompare(b.from))[0];
  const discountSales = orders.filter((o) => o.seller === CURRENT_SELLER).reduce((sum, o) => sum + o.total, 0);

  const formatApplies = (d) => {
    if (d.appliesTo === 'category') return t('discount.categoryPhones');
    if (d.appliesTo === 'products') {
      const n = d.products?.length || 1;
      return n === 1 ? t('discount.productCount') : t('discount.productsCount', { count: n });
    }
    return t('discount.wholeStore');
  };

  const formatValue = (d) => (d.type === 'fixed' ? formatPrice(d.amount || d.percent || 0, lang) : `${d.percent}%`);

  return (
    <>
      <PageHeader
        title={t('nav.discounts')}
        subtitle={t('discount.subtitle')}
        actions={(
          <Button
            component={RouterLink}
            to="/seller/discounts/new"
            variant="contained"
            color="ink"
            size="small"
            startIcon={<AddIcon sx={{ fontSize: 18 }} />}
            sx={{ borderRadius: 1, px: 4 }}
          >
            {t('discount.new')}
          </Button>
        )}
      />

      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))' }}>
        <DiscountStat label={t('discount.activeNow')} value={count('active')} badge={t('discount.activeHint')} />
        <DiscountStat
          label={t('status.scheduled')}
          value={count('scheduled')}
          badge={nextScheduled ? t('discount.scheduledHint', { date: formatDate(nextScheduled.from, lang) }) : '—'}
        />
        <DiscountStat label={t('status.expired')} value={count('expired')} badge={t('discount.expiredHint')} />
        <DiscountStat label={t('discount.salesFromDiscounts')} value={formatPrice(discountSales, lang)} badge="+18%" />
      </Box>

      <FilterTabs value={tab} onChange={setTab} items={items} values={['active', 'scheduled', 'expired']} />

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t('discount.name')}</TableCell>
                <TableCell>{t('discount.type')}</TableCell>
                <TableCell>{t('discount.value')}</TableCell>
                <TableCell>{t('discount.appliesTo')}</TableCell>
                <TableCell>{t('discount.dates')}</TableCell>
                <TableCell>{t('common.status')}</TableCell>
                <TableCell align="right">{t('discount.active')}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((d) => (
                <TableRow key={d.id} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{d.name}</TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>
                    {t(d.type === 'fixed' ? 'discount.fixed' : 'discount.percentage')}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{formatValue(d)}</TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>{formatApplies(d)}</TableCell>
                  <TableCell sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
                    {formatDate(d.from, lang)} – {formatDate(d.to, lang)}
                  </TableCell>
                  <TableCell><StatusChip status={d.status} /></TableCell>
                  <TableCell align="right">
                    <Switch
                      checked={d.status === 'expired' ? false : d.active}
                      disabled={d.status === 'expired'}
                      onChange={(e) => toggleDiscount(d.id, e.target.checked)}
                    />
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 10, color: 'text.secondary' }}>
                    {t('common.noResults')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ px: 4, py: 3, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {t('common.showing', { from: filtered.length ? 1 : 0, to: filtered.length, total: filtered.length })}
          </Typography>
        </Box>
      </Card>
    </>
  );
}
