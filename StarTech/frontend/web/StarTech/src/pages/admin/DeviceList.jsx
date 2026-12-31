// "Approvals" (mode="approvals") and live "Products" (mode="listings").
import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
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
import MoreHorizRounded from '@mui/icons-material/MoreHorizRounded';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import PageHeader from '../../components/common/PageHeader';
import FilterTabs from '../../components/common/FilterTabs';
import DeviceThumb from '../../components/common/DeviceThumb';
import ConditionChip from '../../components/common/ConditionChip';
import StatusChip from '../../components/common/StatusChip';
import { formatPrice } from '../../utils/format';

const PAGE_SIZE = 6;
const makeSku = (d) => `ST-${String(d.id).padStart(3, '0')}-${d.condition.slice(0, 2).toUpperCase()}`;

function getListingStatus(d) {
  if (d.stock === 0) return 'out_of_stock';
  if (d.status === 'approved') return 'active';
  if (d.status === 'rejected') return 'draft';
  return 'unpublished';
}

export default function DeviceList({ mode }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const isRtl = i18n.dir(lang) === 'rtl';
  const { devices, sellers } = useStore();
  const approvals = mode === 'approvals';

  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [condition, setCondition] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);

  const [condAnchor, setCondAnchor] = useState(null);
  const [statAnchor, setStatAnchor] = useState(null);
  const [sortAnchor, setSortAnchor] = useState(null);

  const items = useMemo(
    () => devices.map((d) => ({
      ...d,
      sku: d.sku || makeSku(d),
      displayStatus: approvals ? d.status : getListingStatus(d),
    })),
    [devices, approvals],
  );

  const tabItems = useMemo(
    () => items.map((d) => ({ ...d, status: d.displayStatus })),
    [items],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((d) => tab === 'all' || d.displayStatus === tab)
      .filter((d) => condition === 'all' || d.condition === condition)
      .filter((d) => statusFilter === 'all' || d.displayStatus === statusFilter)
      .filter((d) => !q || `${d.name} ${d.seller} ${d.sku}`.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sort === 'priceLow') return a.price - b.price;
        if (sort === 'priceHigh') return b.price - a.price;
        return (b.date || '').localeCompare(a.date || '');
      });
  }, [items, tab, condition, statusFilter, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const paged = filtered.slice(start, start + PAGE_SIZE);
  const from = filtered.length === 0 ? 0 : start + 1;
  const to = Math.min(start + PAGE_SIZE, filtered.length);

  const allChecked = paged.length > 0 && paged.every((d) => selected.includes(d.id));
  const toggleAll = () => {
    setSelected(allChecked ? selected.filter((id) => !paged.some((d) => d.id === id)) : Array.from(new Set([...selected, ...paged.map((d) => d.id)])));
  };
  const toggleOne = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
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

  const activeTabs = approvals ? ['pending', 'approved', 'rejected'] : ['active', 'unpublished', 'out_of_stock'];

  return (
    <>
      <PageHeader
        title={t(approvals ? 'nav.approvals' : 'nav.products')}
        subtitle={approvals
          ? t('admin.approvalsSubtitle')
          : t('admin.productsSubtitle', {
              total: devices.filter((d) => d.status === 'approved').length,
              sellers: sellers.filter((s) => s.active).length,
            })}
      />

      <FilterTabs
        value={tab}
        onChange={(v) => { setTab(v); setPage(1); }}
        items={tabItems}
        values={activeTabs}
      />

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder={t('admin.searchProducts')}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          sx={{ width: { xs: '100%', sm: 290 } }}
        />

        <Button endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />} onClick={(e) => setCondAnchor(e.currentTarget)} sx={filterBtnSx}>
          {t('device.condition')}
        </Button>
        <Menu anchorEl={condAnchor} open={Boolean(condAnchor)} onClose={() => setCondAnchor(null)}>
          {['all', 'new', 'used', 'refurbished'].map((c) => (
            <MenuItem key={c} selected={condition === c} onClick={() => { setCondition(c); setPage(1); setCondAnchor(null); }}>
              {c === 'all' ? t('common.all') : t(`condition.${c}`)}
            </MenuItem>
          ))}
        </Menu>

        <Button endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />} onClick={(e) => setStatAnchor(e.currentTarget)} sx={filterBtnSx}>
          {t('common.status')}
        </Button>
        <Menu anchorEl={statAnchor} open={Boolean(statAnchor)} onClose={() => setStatAnchor(null)}>
          {['all', ...activeTabs].map((s) => (
            <MenuItem key={s} selected={statusFilter === s} onClick={() => { setStatusFilter(s); setPage(1); setStatAnchor(null); }}>
              {s === 'all' ? t('common.all') : t(`status.${s}`)}
            </MenuItem>
          ))}
        </Menu>

        <Button endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />} onClick={(e) => setSortAnchor(e.currentTarget)} sx={filterBtnSx}>
          {t('admin.sort')}
        </Button>
        <Menu anchorEl={sortAnchor} open={Boolean(sortAnchor)} onClose={() => setSortAnchor(null)}>
          <MenuItem selected={sort === 'newest'} onClick={() => { setSort('newest'); setSortAnchor(null); }}>{t('order.newest')}</MenuItem>
          <MenuItem selected={sort === 'priceLow'} onClick={() => { setSort('priceLow'); setSortAnchor(null); }}>{t('admin.priceLow')}</MenuItem>
          <MenuItem selected={sort === 'priceHigh'} onClick={() => { setSort('priceHigh'); setSortAnchor(null); }}>{t('admin.priceHigh')}</MenuItem>
        </Menu>
      </Box>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox size="small" checked={allChecked} onChange={toggleAll} />
                </TableCell>
                <TableCell>{t('admin.product')}</TableCell>
                <TableCell>{t('device.condition')}</TableCell>
                <TableCell>{t('device.price')}</TableCell>
                <TableCell>{t('device.stock')}</TableCell>
                <TableCell>{t('common.status')}</TableCell>
                <TableCell align="right" />
              </TableRow>
            </TableHead>
            <TableBody>
              {paged.map((d) => {
                const detailTo = approvals ? `/admin/approvals/${d.id}` : `/admin/listings/${d.id}`;
                return (
                  <TableRow key={d.id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox size="small" checked={selected.includes(d.id)} onChange={() => toggleOne(d.id)} />
                    </TableCell>
                    <TableCell>
                      <Box
                        component={RouterLink}
                        to={detailTo}
                        sx={{ display: 'flex', alignItems: 'center', gap: 3, textDecoration: 'none', color: 'inherit' }}
                      >
                        <DeviceThumb size={40} sx={{ borderRadius: '8px' }} />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>{d.name}</Typography>
                          <Typography variant="caption" noWrap sx={{ color: 'text.secondary', display: 'block' }}>
                            {d.seller} · SKU {d.sku}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell><ConditionChip condition={d.condition} /></TableCell>
                    <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{formatPrice(d.price, lang)}</TableCell>
                    <TableCell>
                      {d.stock === 0 ? (
                        <Chip size="small" label="0" sx={{ bgcolor: 'soft.error', color: 'error.main', height: 22, fontWeight: 700 }} />
                      ) : d.stock <= 3 ? (
                        <Chip
                          size="small"
                          label={t('admin.lowStockBadge', { count: d.stock })}
                          sx={(theme) => ({ bgcolor: 'soft.warning', color: theme.palette.condition.used.fg, height: 22, fontWeight: 600 })}
                        />
                      ) : (
                        d.stock
                      )}
                    </TableCell>
                    <TableCell><StatusChip status={d.displayStatus} /></TableCell>
                    <TableCell align="right">
                      <IconButton component={RouterLink} to={detailTo} size="small" aria-label={t('common.view')}>
                        <MoreHorizRounded sx={{ fontSize: 18, color: 'text.secondary' }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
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
