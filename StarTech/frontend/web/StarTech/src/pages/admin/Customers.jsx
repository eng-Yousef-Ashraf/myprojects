import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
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
import PageHeader from '../../components/common/PageHeader';
import { formatDate, formatPrice } from '../../utils/format';

const PAGE_SIZE = 5;
const getInitials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

function StatCard({ label, value, badge }) {
  return (
    <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{label}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>{value}</Typography>
        <Chip label={badge} size="small" sx={{ bgcolor: 'soft.success', color: 'success.main', height: 22, fontSize: '0.6875rem', fontWeight: 600 }} />
      </Box>
    </Card>
  );
}

// Read only: built from the orders.
export default function Customers() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const isRtl = i18n.dir(lang) === 'rtl';
  const { orders } = useStore();

  const [query, setQuery] = useState('');
  const [city, setCity] = useState('all');
  const [sort, setSort] = useState('orders');
  const [page, setPage] = useState(1);
  const [cityAnchor, setCityAnchor] = useState(null);
  const [sortAnchor, setSortAnchor] = useState(null);

  const allCustomers = useMemo(() => {
    const grouped = orders.reduce((all, o) => {
      const prev = all[o.customer] || {
        name: o.customer,
        email: `${o.customer.toLowerCase().replace(/\s+/g, '.')}@email.com`,
        city: o.city,
        count: 0,
        spent: 0,
        lastDate: o.date,
      };
      all[o.customer] = {
        ...prev,
        count: prev.count + 1,
        spent: prev.spent + o.total,
        lastDate: (o.date || '') > (prev.lastDate || '') ? o.date : prev.lastDate,
      };
      return all;
    }, {});
    return Object.values(grouped);
  }, [orders]);

  const cities = useMemo(() => ['all', ...Array.from(new Set(allCustomers.map((c) => c.city)))], [allCustomers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCustomers
      .filter((c) => city === 'all' || c.city === city)
      .filter((c) => !q || `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(q))
      .sort((a, b) => (sort === 'spent' ? b.spent - a.spent : b.count - a.count));
  }, [allCustomers, city, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const paged = filtered.slice(start, start + PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = Math.min(start + PAGE_SIZE, filtered.length);
  const returningPct = allCustomers.length
    ? Math.round((allCustomers.filter((c) => c.count > 1).length / allCustomers.length) * 100)
    : 0;

  const exportCsv = () => {
    const lines = ['Customer,Email,City,Orders,Spent', ...filtered.map((c) => `"${c.name}","${c.email}","${c.city}",${c.count},${c.spent}`)];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'customers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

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
        title={t('nav.customers')}
        subtitle={t('admin.customersSubtitle')}
        actions={(
          <Button
            variant="outlined"
            color="ink"
            size="small"
            onClick={exportCsv}
            sx={{ bgcolor: 'background.paper', borderColor: 'divider', borderRadius: 1, px: 4 }}
          >
            {t('common.export')}
          </Button>
        )}
      />

      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
        <StatCard label={t('admin.totalCustomers')} value={allCustomers.length} badge="+6.2%" />
        <StatCard label={t('admin.newThisMonth')} value={allCustomers.length} badge="+14%" />
        <StatCard label={t('admin.returning')} value={`${returningPct}%`} badge="+3%" />
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder={t('admin.searchCustomers')}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          sx={{ width: { xs: '100%', sm: 290 } }}
        />

        <Button endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />} onClick={(e) => setCityAnchor(e.currentTarget)} sx={filterBtnSx}>
          {t('order.city')}
        </Button>
        <Menu anchorEl={cityAnchor} open={Boolean(cityAnchor)} onClose={() => setCityAnchor(null)}>
          {cities.map((c) => (
            <MenuItem key={c} selected={city === c} onClick={() => { setCity(c); setPage(1); setCityAnchor(null); }}>
              {c === 'all' ? t('common.all') : c}
            </MenuItem>
          ))}
        </Menu>

        <Button endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />} onClick={(e) => setSortAnchor(e.currentTarget)} sx={filterBtnSx}>
          {t('admin.ordersSort')}
        </Button>
        <Menu anchorEl={sortAnchor} open={Boolean(sortAnchor)} onClose={() => setSortAnchor(null)}>
          <MenuItem selected={sort === 'orders'} onClick={() => { setSort('orders'); setSortAnchor(null); }}>{t('admin.mostOrders')}</MenuItem>
          <MenuItem selected={sort === 'spent'} onClick={() => { setSort('spent'); setSortAnchor(null); }}>{t('admin.highestSpent')}</MenuItem>
        </Menu>
      </Box>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t('order.customer')}</TableCell>
                <TableCell>{t('nav.orders')}</TableCell>
                <TableCell>{t('admin.spent')}</TableCell>
                <TableCell>{t('admin.lastOrder')}</TableCell>
                <TableCell>{t('order.city')}</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>
            <TableBody>
              {paged.map((c) => (
                <TableRow key={c.name} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Avatar sx={{ width: 34, height: 34, bgcolor: 'soft.primary', color: 'primary.main', fontSize: '0.75rem', fontWeight: 700 }}>
                        {getInitials(c.name)}
                      </Avatar>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>{c.name}</Typography>
                        <Typography variant="caption" noWrap sx={{ color: 'text.secondary', display: 'block' }}>{c.email}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>{c.count}</TableCell>
                  <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{formatPrice(c.spent, lang)}</TableCell>
                  <TableCell sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{formatDate(c.lastDate, lang)}</TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>{c.city}</TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Link component={RouterLink} to="/admin/orders" underline="hover" sx={{ color: 'primary.main', fontSize: '0.8125rem', fontWeight: 600 }}>
                      {t('common.view')} {isRtl ? '←' : '→'}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
              {paged.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 10, color: 'text.secondary' }}>
                    {t('common.noResults')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, px: 4, py: 3, borderTop: 1, borderColor: 'divider' }}>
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
