import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import InputAdornment from '@mui/material/InputAdornment';
import Snackbar from '@mui/material/Snackbar';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import StatusChip from '../../components/common/StatusChip';
import { formatDate } from '../../utils/format';
import { readSetting, saveSetting } from '../../utils/storage';

const PREFS_KEY = 'startech-notif-prefs';
const ADMIN_PREFS_KEY = 'startech-admin-prefs';
const DEFAULT_PREFS = { orders: true, devices: true, discounts: true, payouts: false };
const DEFAULT_ADMIN_PREFS = {
  allowSignups: true,
  newSubAlerts: true,
  reviewEdits: false,
  showSellerName: true,
  twoFactor: true,
  sessionTimeout: false,
};

function loadJson(key, fallback) {
  try {
    return { ...fallback, ...(JSON.parse(readSetting(key)) || {}) };
  } catch {
    return fallback;
  }
}

const getInitials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

function FieldBlock({ label, children }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

function ToggleRow({ title, hint, checked, onChange, first }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 4,
        py: 3.5,
        borderTop: first ? 0 : 1,
        borderColor: 'divider',
      }}
    >
      <Box>
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{title}</Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>{hint}</Typography>
      </Box>
      <Switch checked={checked} onChange={onChange} />
    </Box>
  );
}

const ADMIN_TABS = [
  ['marketplace', 'admin.tabMarketplace'],
  ['commission', 'admin.tabCommission'],
  ['team', 'admin.tabTeam'],
  ['notifications', 'admin.tabNotifications'],
  ['security', 'admin.tabSecurity'],
];

const TEAM = [
  { name: 'StarTech Admin', email: 'admin@startech.com', role: 'Owner' },
  { name: 'Nour Hassan', email: 'nour@startech.com', role: 'Reviewer' },
];

export default function Settings({ role }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { commission, setCommission, sellers } = useStore();
  const me = sellers.find((s) => s.name === CURRENT_SELLER) || { name: CURRENT_SELLER, email: '', joined: '2026-03-04', active: true };

  const [adminTab, setAdminTab] = useState('marketplace');
  const [rate, setRate] = useState(commission);
  const [prefs, setPrefs] = useState(() => loadJson(PREFS_KEY, DEFAULT_PREFS));
  const [adminPrefs, setAdminPrefs] = useState(() => loadJson(ADMIN_PREFS_KEY, DEFAULT_ADMIN_PREFS));
  const [toast, setToast] = useState(false);

  const togglePref = (key) => {
    setPrefs((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      saveSetting(PREFS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const toggleAdminPref = (key) => {
    setAdminPrefs((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      saveSetting(ADMIN_PREFS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const notifRows = [
    ['orders', 'settings.orderUpdates', 'settings.orderUpdatesHint'],
    ['devices', 'settings.deviceApprovals', 'settings.deviceApprovalsHint'],
    ['discounts', 'settings.discountAlerts', 'settings.discountAlertsHint'],
    ['payouts', 'settings.payoutAlerts', 'settings.payoutAlertsHint'],
  ];

  // Admin: tabbed marketplace settings matching the admin design.
  if (role === 'admin') {
    return (
      <>
        <PageHeader title={t('nav.settings')} subtitle={t('admin.settingsSubtitle')} />

        <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', md: '210px minmax(0, 1fr)' }, alignItems: 'start' }}>
          <Card sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            {ADMIN_TABS.map(([key, labelKey]) => {
              const active = adminTab === key;
              return (
                <ButtonBase
                  key={key}
                  onClick={() => setAdminTab(key)}
                  sx={{
                    width: '100%',
                    justifyContent: 'flex-start',
                    px: 3,
                    py: 2.25,
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    fontWeight: active ? 600 : 500,
                    bgcolor: active ? 'soft.primary' : 'transparent',
                    color: active ? 'primary.main' : 'text.primary',
                    '&:hover': { bgcolor: active ? 'soft.primary' : 'surface.image' },
                  }}
                >
                  {t(labelKey)}
                </ButtonBase>
              );
            })}
          </Card>

          <Card sx={{ p: 6 }}>
            {adminTab === 'marketplace' && (
              <>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('admin.tabMarketplace')}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4, py: 3.5 }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{t('admin.commissionPerSale')}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>{t('admin.commissionPerSaleHint')}</Typography>
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{commission}%</Typography>
                </Box>
                <ToggleRow title={t('admin.allowSignups')} hint={t('admin.allowSignupsHint')} checked={adminPrefs.allowSignups} onChange={() => toggleAdminPref('allowSignups')} />
                <ToggleRow title={t('admin.newSubAlerts')} hint={t('admin.newSubAlertsHint')} checked={adminPrefs.newSubAlerts} onChange={() => toggleAdminPref('newSubAlerts')} />
                <ToggleRow title={t('admin.reviewEdits')} hint={t('admin.reviewEditsHint')} checked={adminPrefs.reviewEdits} onChange={() => toggleAdminPref('reviewEdits')} />
                <ToggleRow title={t('admin.showSellerName')} hint={t('admin.showSellerNameHint')} checked={adminPrefs.showSellerName} onChange={() => toggleAdminPref('showSellerName')} />
              </>
            )}

            {adminTab === 'commission' && (
              <Box
                component="form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setCommission(Number(rate));
                  setToast(true);
                }}
                sx={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: 420 }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('settings.marketplaceTitle')}</Typography>
                <FieldBlock label={t('money.rate')}>
                  <TextField
                    type="number"
                    required
                    value={rate}
                    slotProps={{ htmlInput: { min: 0, max: 100, step: 0.5 } }}
                    onChange={(e) => setRate(e.target.value)}
                  />
                </FieldBlock>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {t('money.rule', { rate: rate || 0 })}
                </Typography>
                <Box>
                  <Button type="submit" variant="contained" color="ink" sx={{ borderRadius: 1, px: 5 }}>
                    {t('settings.saveChanges')}
                  </Button>
                </Box>
              </Box>
            )}

            {adminTab === 'team' && (
              <>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('admin.tabTeam')}</Typography>
                {TEAM.map((member, idx) => (
                  <Box
                    key={member.email}
                    sx={{ display: 'flex', alignItems: 'center', gap: 3, py: 3, borderTop: idx === 0 ? 0 : 1, borderColor: 'divider' }}
                  >
                    <Avatar sx={{ width: 36, height: 36, bgcolor: 'soft.primary', color: 'primary.main', fontSize: '0.75rem', fontWeight: 700 }}>
                      {getInitials(member.name)}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{member.name}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{member.email}</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>{member.role}</Typography>
                  </Box>
                ))}
              </>
            )}

            {adminTab === 'notifications' && (
              <>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('settings.notifTitle')}</Typography>
                {notifRows.map(([key, titleKey, hintKey], idx) => (
                  <ToggleRow key={key} title={t(titleKey)} hint={t(hintKey)} checked={Boolean(prefs[key])} onChange={() => togglePref(key)} first={idx === 0} />
                ))}
              </>
            )}

            {adminTab === 'security' && (
              <>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('admin.tabSecurity')}</Typography>
                <ToggleRow title={t('admin.twoFactor')} hint={t('admin.twoFactorHint')} checked={adminPrefs.twoFactor} onChange={() => toggleAdminPref('twoFactor')} first />
                <ToggleRow title={t('admin.sessionTimeout')} hint={t('admin.sessionTimeoutHint')} checked={adminPrefs.sessionTimeout} onChange={() => toggleAdminPref('sessionTimeout')} />
              </>
            )}
          </Card>
        </Box>

        <Snackbar open={toast} autoHideDuration={2500} onClose={() => setToast(false)}>
          <Alert severity="success" onClose={() => setToast(false)}>{t('common.saved')}</Alert>
        </Snackbar>
      </>
    );
  }

  // Seller settings view
  const saveSeller = (e) => {
    e.preventDefault();
    saveSetting(PREFS_KEY, JSON.stringify(prefs));
    setToast(true);
  };

  return (
    <Box component="form" onSubmit={saveSeller} sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <PageHeader
        title={t('nav.settings')}
        subtitle={t('settings.sellerSubtitle')}
        actions={(
          <Button type="submit" variant="contained" color="ink" size="small" sx={{ borderRadius: 1, px: 4 }}>
            {t('settings.saveChanges')}
          </Button>
        )}
      />

      <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 310px' }, alignItems: 'start' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Card sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('settings.storeProfile')}</Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar sx={{ width: 44, height: 44, bgcolor: 'primary.main', color: 'primary.contrastText', fontSize: '0.875rem', fontWeight: 700 }}>
                {getInitials(me.name)}
              </Avatar>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{me.name}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>{t('seller.account')}</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'grid', gap: 3.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <FieldBlock label={t('auth.storeName')}>
                <TextField defaultValue={me.name} />
              </FieldBlock>
              <FieldBlock label={t('auth.phone')}>
                <TextField type="tel" defaultValue="+20 100 555 0142" />
              </FieldBlock>
            </Box>

            <FieldBlock label={t('auth.email')}>
              <TextField type="email" defaultValue={me.email} />
            </FieldBlock>

            <FieldBlock label={t('settings.storeLocation')}>
              <TextField
                defaultValue="City Stars Mall, Nasr City, Cairo"
                placeholder={t('settings.storeLocationHint')}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOnOutlined sx={{ fontSize: 18, color: 'text.secondary' }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </FieldBlock>
          </Card>

          <Card sx={{ p: 6 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>{t('settings.notifTitle')}</Typography>
            {notifRows.map(([key, titleKey, hintKey], idx) => (
              <ToggleRow key={key} title={t(titleKey)} hint={t(hintKey)} checked={Boolean(prefs[key])} onChange={() => togglePref(key)} first={idx === 0} />
            ))}
          </Card>
        </Box>

        <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('settings.accountCard')}</Typography>
          <Box><StatusChip status={me.active ? 'active' : 'expired'} /></Box>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {t('settings.memberSince', { date: formatDate(me.joined, lang) })}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {t('money.rule', { rate: commission })}
          </Typography>
        </Card>
      </Box>

      <Snackbar open={toast} autoHideDuration={2500} onClose={() => setToast(false)}>
        <Alert severity="info" onClose={() => setToast(false)}>{t('common.notConnected')}</Alert>
      </Snackbar>
    </Box>
  );
}
