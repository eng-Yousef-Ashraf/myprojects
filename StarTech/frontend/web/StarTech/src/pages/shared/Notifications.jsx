// Built from the data, so it updates when something happens.
import { useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import CheckCircleOutlineRounded from '@mui/icons-material/CheckCircleOutlineRounded';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined';
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import { formatDate } from '../../utils/format';
import { readSetting, saveSetting } from '../../utils/storage';

const READ_KEY = 'startech-read-notifications';

function loadRead() {
  try {
    return JSON.parse(readSetting(READ_KEY)) || [];
  } catch {
    return [];
  }
}

const TONE_ICON = {
  approved: { Icon: CheckCircleOutlineRounded, bg: 'soft.success', color: 'success.main' },
  rejected: { Icon: ErrorOutlineRounded, bg: 'soft.error', color: 'error.main' },
  pending: { Icon: Inventory2Outlined, bg: 'soft.warning', color: 'condition.used.fg' },
  order: { Icon: ReceiptLongOutlined, bg: 'soft.primary', color: 'primary.main' },
};

export default function Notifications({ role }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const isRtl = i18n.dir(lang) === 'rtl';
  const { devices, orders } = useStore();
  const [tab, setTab] = useState('all');
  const [readIds, setReadIds] = useState(loadRead);

  const items = useMemo(() => {
    const mine = (x) => role === 'admin' || x.seller === CURRENT_SELLER;
    return [
      ...devices
        .filter(mine)
        .filter((d) => (role === 'admin' ? d.status === 'pending' : d.status !== 'pending'))
        .map((d) => ({
          key: `d${d.id}`,
          kind: 'device',
          tone: d.status,
          title: t(role === 'admin' ? 'notify.toReview' : `notify.${d.status}`),
          text: `${d.name} · ${d.seller}`,
          date: d.date,
          to: role === 'admin' ? `/admin/approvals/${d.id}` : `/seller/devices/${d.id}`,
        })),
      ...orders.filter(mine).map((o) => ({
        key: o.id,
        kind: 'order',
        tone: 'order',
        title: t('notify.order', { id: o.id }),
        text: `${o.device} · ${o.customer}`,
        date: o.date,
        to: `/${role}/orders/${o.id}`,
      })),
    ].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [devices, orders, role, t]);

  const markRead = (key) => {
    setReadIds((prev) => {
      if (prev.includes(key)) return prev;
      const next = [...prev, key];
      saveSetting(READ_KEY, JSON.stringify(next));
      return next;
    });
  };

  const markAllRead = () => {
    const next = Array.from(new Set([...readIds, ...items.map((n) => n.key)]));
    setReadIds(next);
    saveSetting(READ_KEY, JSON.stringify(next));
  };

  const isUnread = (n) => !readIds.includes(n.key);
  const unreadCount = items.filter(isUnread).length;
  const deviceCount = items.filter((n) => n.kind === 'device').length;
  const orderCount = items.filter((n) => n.kind === 'order').length;

  const filtered = items.filter((n) => {
    if (tab === 'unread') return isUnread(n);
    if (tab === 'device') return n.kind === 'device';
    if (tab === 'order') return n.kind === 'order';
    return true;
  });

  const tabs = [
    ['all', `${t('common.all')} · ${items.length}`],
    ['unread', `${t('notify.tabUnread')} · ${unreadCount}`],
    ['device', `${t('notify.tabDevices')} · ${deviceCount}`],
    ['order', `${t('notify.tabOrders')} · ${orderCount}`],
  ];

  return (
    <>
      <PageHeader
        title={t('nav.notifications')}
        subtitle={t('notify.summary', { unread: unreadCount, total: items.length })}
        actions={(
          <Button
            variant="outlined"
            color="ink"
            size="small"
            disabled={unreadCount === 0}
            onClick={markAllRead}
            sx={{ bgcolor: 'background.paper', borderColor: 'divider', borderRadius: 1, px: 4 }}
          >
            {t('notify.markAllRead')}
          </Button>
        )}
      />

      <Tabs
        value={tab}
        onChange={(e, v) => setTab(v)}
        variant="scrollable"
        scrollButtons={false}
        sx={{ minHeight: 'auto' }}
        slotProps={{
          indicator: { sx: { display: 'none' } },
          list: { sx: { gap: 6 } },
        }}
      >
        {tabs.map(([key, label]) => (
          <Tab
            key={key}
            value={key}
            disableRipple
            label={label}
            sx={{
              minHeight: 'auto',
              minWidth: 'auto',
              px: 0,
              py: 1,
              fontSize: '0.875rem',
              fontWeight: tab === key ? 600 : 500,
              color: 'text.secondary',
              '&:hover': { color: 'text.primary' },
              '&.Mui-selected': { color: 'primary.main' },
            }}
          />
        ))}
      </Tabs>

      <Card>
        {filtered.map((n, idx) => {
          const unread = isUnread(n);
          const { Icon, bg, color } = TONE_ICON[n.tone] || TONE_ICON.order;
          return (
            <Box
              key={n.key}
              sx={(theme) => ({
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 3.5,
                px: 5,
                py: 4,
                borderTop: idx === 0 ? 0 : 1,
                borderColor: 'divider',
                bgcolor: unread
                  ? theme.palette.mode === 'dark' ? 'rgba(107, 124, 255, 0.08)' : 'rgba(43, 68, 255, 0.035)'
                  : 'transparent',
              })}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  flexShrink: 0,
                  bgcolor: bg,
                  color,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon sx={{ fontSize: 19 }} />
              </Box>

              <Box sx={{ flex: 1, minWidth: 180 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: unread ? 700 : 600 }}>
                    {n.title}
                  </Typography>
                  {unread && (
                    <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: 'primary.main', flexShrink: 0 }} />
                  )}
                </Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                  {n.text}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, ms: 'auto' }}>
                {n.date && (
                  <Typography variant="caption" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
                    {formatDate(n.date, lang)}
                  </Typography>
                )}
                <Link
                  component={RouterLink}
                  to={n.to}
                  underline="hover"
                  onClick={() => markRead(n.key)}
                  sx={{ color: 'primary.main', fontSize: '0.8125rem', fontWeight: 600, whiteSpace: 'nowrap' }}
                >
                  {t('common.view')} {isRtl ? '←' : '→'}
                </Link>
              </Box>
            </Box>
          );
        })}

        {filtered.length === 0 && (
          <Typography variant="body2" sx={{ py: 12, textAlign: 'center', color: 'text.secondary' }}>
            {t('notify.empty')}
          </Typography>
        )}

        <Box sx={{ px: 5, py: 3, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {t('common.showing', { from: filtered.length ? 1 : 0, to: filtered.length, total: filtered.length })}
          </Typography>
        </Box>
      </Card>
    </>
  );
}
