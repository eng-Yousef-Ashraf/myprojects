import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import FilterTabs from '../../components/common/FilterTabs';
import StatusChip from '../../components/common/StatusChip';
import { formatDate, formatPrice } from '../../utils/format';

const PAGE_SIZE = 6;

function exportCsv(rows) {
  const header = ['Order', 'Customer', 'Device', 'Date', 'Total', 'Status'];
  const lines = rows.map((o) => [o.id, o.customer, o.device, o.date, o.total, o.status].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','));
  const blob = new Blob([[header.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'orders.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export default function Orders({ role }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const isRtl = i18n.dir(lang) === 'rtl';
  const { orders } = useStore();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('newest');
  const [payment, setPayment] = useState('all');
  const [page, setPage] = useState(1);
  const [dateAnchor, setDateAnchor] = useState(null);
  const [payAnchor, setPayAnchor] = useState(null);

  const list = orders.filter((o) => role === 'admin' || o.seller === CURRENT_SELLER);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list
      .filter((o) => tab === 'all' || o.status === tab)
      .filter((o) => payment === 'all' || (o.payment || 'cod') === payment)
      .filter((o) => !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.device.toLowerCase().includes(q))
      .sort((a, b) => (sort === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  }, [list, tab, payment, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const paged = filtered.slice(start, start + PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = Math.min(start + PAGE_SIZE, filtered.length);

  const filterBtnSx = (theme) => ({
    bgcolor: 'background.paper',
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: 1,
    px: 3,
    minHeight: 38,
    fontSize: '0.8125rem',
    fontWeight: 600,
    color: 'text.primary',
    whiteSpace: 'nowrap',
  });

  const pageBtnSx = (active) => (theme) => ({
    width: 28,
    height: 28,
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: active ? 700 : 500,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    bgcolor: active ? 'primary.main' : 'background.paper',
    color: active ? theme.palette.common.white : 'text.primary',
    border: active ? 'none' : `1px solid ${theme.palette.divider}`,
    '&.Mui-disabled': { opacity: 0.45 },
  });

  return (
    <>
      <PageHeader
        title={t('nav.orders')}
        subtitle={t('order.subtitle', { count: list.length })}
        actions={(
          <Button
            variant="outlined"
            color="ink"
            size="small"
            onClick={() => exportCsv(filtered)}
            sx={{ bgcolor: 'background.paper', borderColor: 'divider', borderRadius: 1, px: 4 }}
          >
            {t('common.export')}
          </Button>
        )}
      />

      <FilterTabs
        value={tab}
        onChange={(v) => { setTab(v); setPage(1); }}
        items={list}
        values={['pending', 'shipped', 'delivered', 'cancelled']}
      />

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder={t('order.searchPlaceholder')}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          sx={{ width: { xs: '100%', sm: 290 } }}
        />

        <Button
          endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />}
          onClick={(e) => setDateAnchor(e.currentTarget)}
          sx={filterBtnSx}
        >
          {t('order.dateFilter')}
        </Button>
        <Menu anchorEl={dateAnchor} open={Boolean(dateAnchor)} onClose={() => setDateAnchor(null)}>
          <MenuItem selected={sort === 'newest'} onClick={() => { setSort('newest'); setDateAnchor(null); }}>{t('order.newest')}</MenuItem>
          <MenuItem selected={sort === 'oldest'} onClick={() => { setSort('oldest'); setDateAnchor(null); }}>{t('order.oldest')}</MenuItem>
        </Menu>

        <Button
          endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />}
          onClick={(e) => setPayAnchor(e.currentTarget)}
          sx={filterBtnSx}
        >
          {t('order.paymentFilter')}
        </Button>
        <Menu anchorEl={payAnchor} open={Boolean(payAnchor)} onClose={() => setPayAnchor(null)}>
          <MenuItem selected={payment === 'all'} onClick={() => { setPayment('all'); setPage(1); setPayAnchor(null); }}>{t('common.all')}</MenuItem>
          <MenuItem selected={payment === 'cod'} onClick={() => { setPayment('cod'); setPage(1); setPayAnchor(null); }}>{t('order.cod')}</MenuItem>
          <MenuItem selected={payment === 'card'} onClick={() => { setPayment('card'); setPage(1); setPayAnchor(null); }}>{t('order.card')}</MenuItem>
        </Menu>
      </Box>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t('order.id')}</TableCell>
                <TableCell>{t('order.customer')}</TableCell>
                <TableCell>{t('device.name')}</TableCell>
                <TableCell>{t('common.date')}</TableCell>
                <TableCell>{t('order.total')}</TableCell>
                <TableCell>{t('common.status')}</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>
            <TableBody>
              {paged.map((o) => (
                <TableRow key={o.id} hover>
                  <TableCell sx={{ fontWeight: 700 }}>#{o.id}</TableCell>
                  <TableCell>{o.customer}</TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>{o.device}</TableCell>
                  <TableCell sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{formatDate(o.date, lang)}</TableCell>
                  <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{formatPrice(o.total, lang)}</TableCell>
                  <TableCell><StatusChip status={o.status} /></TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Link
                      component={RouterLink}
                      to={`/${role}/orders/${o.id}`}
                      underline="hover"
                      sx={{ color: 'primary.main', fontSize: '0.8125rem', fontWeight: 600 }}
                    >
                      {t('common.view')} {isRtl ? '←' : '→'}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
              {paged.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 10, color: 'text.secondary' }}>
                    {t('common.noResults')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            px: 4,
            py: 3,
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {t('common.showing', { from, to, total: filtered.length })}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <ButtonBase disabled={safePage <= 1} onClick={() => setPage((p) => p - 1)} sx={pageBtnSx(false)} aria-label="Previous">
              {isRtl ? <ChevronRightRounded sx={{ fontSize: 16 }} /> : <ChevronLeftRounded sx={{ fontSize: 16 }} />}
            </ButtonBase>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <ButtonBase key={p} onClick={() => setPage(p)} sx={pageBtnSx(p === safePage)}>
                {p}
              </ButtonBase>
            ))}
            <ButtonBase disabled={safePage >= totalPages} onClick={() => setPage((p) => p + 1)} sx={pageBtnSx(false)} aria-label="Next">
              {isRtl ? <ChevronLeftRounded sx={{ fontSize: 16 }} /> : <ChevronRightRounded sx={{ fontSize: 16 }} />}
            </ButtonBase>
          </Box>
        </Box>
      </Card>
    </>
  );
}
