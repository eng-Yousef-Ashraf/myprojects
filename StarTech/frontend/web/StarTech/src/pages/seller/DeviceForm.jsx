// Add a device (search → review → details → preview → sent) and fix / resubmit one.
import { useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CheckRounded from '@mui/icons-material/CheckRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { catalog, CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import DeviceThumb from '../../components/common/DeviceThumb';
import ConditionChip from '../../components/common/ConditionChip';
import { formatPrice } from '../../utils/format';
import { saveSetting } from '../../utils/storage';

const STEPS = ['search', 'review', 'details', 'preview', 'sent'];
const POPULAR = ['iPhone 17', 'Galaxy S25', 'Pixel 9', 'Redmi Note 14', 'Poco X7 Pro'];
const STORAGE_OPTIONS = ['128 GB', '256 GB', '512 GB', '1 TB'];
const WARRANTY_OPTIONS = ['6', '12', '24', '0'];
const COLOR_OPTIONS = ['Ultramarine', 'Black', 'White', 'Titanium', 'Desert'];

const empty = {
  name: '',
  specs: [],
  condition: 'new',
  price: 25000,
  stock: 5,
  storage: '256 GB',
  warranty: '12',
  color: 'Ultramarine',
  description: '',
  seller: CURRENT_SELLER,
};

function normalize(device) {
  return {
    ...empty,
    ...device,
    storage: device.storage || '256 GB',
    warranty: device.warranty || '12',
    color: device.color || 'Ultramarine',
  };
}

function formatAmount(value, lang) {
  const n = Number(value) || 0;
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { maximumFractionDigits: 0 }).format(n);
}

function shortSpecs(form) {
  const map = Object.fromEntries((form.specs || []).map(([k, v]) => [k, v]));
  const ram = map['RAM / Storage']?.split('/')[0]?.trim();
  const storage = form.storage?.replace(/\s+/g, '');
  const cam = map.Camera?.split('+')[0]?.trim();
  const chip = map.Chipset?.replace(/^Apple\s+/i, '');
  return [ram, storage, cam, chip].filter(Boolean).join(' · ');
}

function FlowStepper({ activeStep, allDone, onSelect }) {
  const { t } = useTranslation();
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: { xs: 'wrap', md: 'nowrap' },
        gap: { xs: 2, md: 0 },
        py: 1,
      }}
    >
      {STEPS.map((key, i) => {
        const done = allDone || i < activeStep;
        const active = !allDone && i === activeStep;
        const clickable = !allDone && i < activeStep;
        return (
          <Box key={key} sx={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? { md: 1 } : 'none', minWidth: 0 }}>
            <Box
              component={clickable ? ButtonBase : 'div'}
              onClick={clickable ? () => onSelect(i) : undefined}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 2,
                whiteSpace: 'nowrap',
                borderRadius: 999,
                cursor: clickable ? 'pointer' : 'default',
              }}
            >
              <Box
                sx={(theme) => ({
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  flexShrink: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  bgcolor: done ? 'success.main' : active ? 'primary.main' : 'background.paper',
                  color: done || active ? theme.palette.common.white : 'text.secondary',
                  border: done || active ? 'none' : `1px solid ${theme.palette.divider}`,
                })}
              >
                {done ? <CheckRounded sx={{ fontSize: 14 }} /> : i + 1}
              </Box>
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.8125rem',
                  fontWeight: active ? 600 : 500,
                  color: active ? 'text.primary' : 'text.secondary',
                }}
              >
                {t(`steps.${key}`)}
              </Typography>
            </Box>
            {i < STEPS.length - 1 && (
              <Box
                sx={{
                  display: { xs: 'none', md: 'block' },
                  flex: 1,
                  height: 1.5,
                  minWidth: 16,
                  mx: 3,
                  bgcolor: done ? 'success.main' : 'divider',
                }}
              />
            )}
          </Box>
        );
      })}
    </Box>
  );
}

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

export default function DeviceForm() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const currencyLabel = lang === 'ar' ? 'ج.م' : 'EGP';
  const { devices, addDevice, updateDevice } = useStore();
  // Sellers can only open their own devices.
  const existing = devices.find((d) => d.id === Number(id) && d.seller === CURRENT_SELLER);
  const [form, setForm] = useState(() => (existing ? normalize(existing) : empty));
  const [step, setStep] = useState(existing ? 2 : 0);
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [draftOpen, setDraftOpen] = useState(false);

  if (id && !existing) return <Alert severity="error">{t('common.noResults')}</Alert>;

  const isEdit = Boolean(existing);
  const isRejected = existing?.status === 'rejected';
  const warrantyLabel = form.warranty === '0'
    ? t('addDevice.noWarranty')
    : t('addDevice.months', { count: Number(form.warranty) });

  const results = catalog.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  const pickCatalog = (item) => {
    setForm((f) => ({
      ...f,
      name: item.name,
      specs: item.specs,
      description: f.description || `${item.name}, tested and ready to ship. Original box and cable included.`,
    }));
    setStep(1);
  };

  const pickPopular = (label) => {
    const match = catalog.find((c) => c.name.toLowerCase().includes(label.toLowerCase()));
    if (match) pickCatalog(match);
    else {
      setQuery(label);
      setSearched(true);
    }
  };

  const handleSaveDraft = () => {
    saveSetting('startech-device-draft', JSON.stringify(form));
    setDraftOpen(true);
  };

  const submit = () => {
    const device = {
      ...form,
      price: Number(form.price) || 0,
      stock: Number(form.stock) || 0,
    };
    if (existing) updateDevice(existing.id, { ...device, status: 'pending', reason: '' });
    else addDevice(device);
    setStep(4);
  };

  const resetForm = () => {
    setForm(empty);
    setQuery('');
    setSearched(false);
    setStep(0);
  };

  const showStepper = !isEdit;
  const specBullets = (form.specs || []).map(([k, v]) => {
    if (k === 'RAM / Storage') return `${v.split('/')[0]?.trim()} RAM · ${form.storage}`;
    return `${v}`;
  });

  const breadcrumb = (
    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
      <Link component={RouterLink} to="/seller/devices" underline="hover" sx={{ color: 'text.secondary' }}>
        {t('nav.products')}
      </Link>
      {' / '}
      {t('addDevice.breadcrumb')}
    </Typography>
  );

  return (
    <>
      {step === 0 && (
        <PageHeader title={t('addDevice.title')} subtitle={t('addDevice.subtitle')} />
      )}
      {step === 1 && (
        <Box>
          {breadcrumb}
          <PageHeader title={form.name} />
        </Box>
      )}
      {step === 2 && (
        <Box>
          {breadcrumb}
          <PageHeader title={t(isEdit ? (isRejected ? 'device.fix' : 'device.edit') : 'addDevice.detailsTitle')} />
        </Box>
      )}
      {step === 3 && (
        <PageHeader title={t('addDevice.previewTitle')} subtitle={t('addDevice.previewSubtitle')} />
      )}

      {showStepper && (
        <FlowStepper
          activeStep={step}
          allDone={step === 4}
          onSelect={(target) => setStep(target)}
        />
      )}

      {isRejected && step === 2 && (
        <Alert
          severity="error"
          icon={false}
          sx={(theme) => ({
            bgcolor: 'soft.error',
            border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255, 107, 112, 0.35)' : 'rgba(229, 72, 77, 0.3)'}`,
            borderRadius: '10px',
            py: 3,
            px: 4,
          })}
        >
          <Typography variant="subtitle2" sx={{ color: 'error.main', fontWeight: 700, mb: 0.5 }}>
            {t('addDevice.rejectedTitle')}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.primary' }}>
            {existing.reason}
          </Typography>
        </Alert>
      )}

      {/* Screen 1: Search device */}
      {step === 0 && (
        <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 290px' }, alignItems: 'start' }}>
          <Card sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('addDevice.searchHeading')}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>{t('addDevice.searchHint')}</Typography>
            </Box>

            <Box
              component="form"
              onSubmit={(e) => { e.preventDefault(); setSearched(true); }}
              sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3 }}
            >
              <TextField
                fullWidth
                placeholder={t('addDevice.searchPlaceholder')}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSearched(e.target.value.trim().length > 0); }}
                autoFocus
                sx={{
                  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'primary.main',
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                color="ink"
                sx={{ borderRadius: 1, whiteSpace: 'nowrap', minHeight: 46, px: 5, flexShrink: 0 }}
              >
                {t('addDevice.searchBtn')}
              </Button>
            </Box>

            <Box>
              <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
                {t('addDevice.popular')}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                {POPULAR.map((name) => (
                  <ButtonBase
                    key={name}
                    onClick={() => pickPopular(name)}
                    sx={(theme) => ({
                      px: 3,
                      py: 1.5,
                      borderRadius: 999,
                      border: `1px solid ${theme.palette.divider}`,
                      bgcolor: 'background.paper',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: 'text.primary',
                      '&:hover': { borderColor: 'ink.main' },
                    })}
                  >
                    {name}
                  </ButtonBase>
                ))}
              </Box>
            </Box>

            {searched && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
                {results.map((item) => (
                  <ButtonBase
                    key={item.name}
                    onClick={() => pickCatalog(item)}
                    sx={(theme) => ({
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-start',
                      gap: 3,
                      p: 2.5,
                      borderRadius: '8px',
                      border: `1px solid ${theme.palette.divider}`,
                      bgcolor: 'background.paper',
                      textAlign: 'start',
                      '&:hover': { borderColor: 'primary.main', bgcolor: 'soft.primary' },
                    })}
                  >
                    <DeviceThumb size={44} />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{item.name}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {item.specs.map(([, v]) => v).slice(0, 2).join(' · ')}
                      </Typography>
                    </Box>
                  </ButtonBase>
                ))}
                {results.length === 0 && (
                  <Typography variant="body2" sx={{ color: 'text.secondary', py: 2 }}>
                    {t('common.noResults')}
                  </Typography>
                )}
              </Box>
            )}
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('addDevice.howItWorks')}</Typography>
            {[
              ['searchTitle', 'searchText'],
              ['reviewTitle', 'reviewText'],
              ['priceTitle', 'priceText'],
              ['submitTitle', 'submitText'],
            ].map(([titleKey, textKey], idx) => (
              <Box key={titleKey} sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    flexShrink: 0,
                    bgcolor: 'soft.primary',
                    color: 'primary.main',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    mt: 0.25,
                  }}
                >
                  {idx + 1}
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                    {t(`addDevice.how.${titleKey}`)}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                    {t(`addDevice.how.${textKey}`)}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Card>
        </Box>
      )}

      {/* Intermediate Step 2: Review info */}
      {step === 1 && (
        <Card sx={{ p: 6, maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 5 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('addDevice.reviewHeading')}</Typography>
          <Box sx={{ display: 'grid', gap: 6, gridTemplateColumns: { xs: '1fr', sm: '200px minmax(0, 1fr)' }, alignItems: 'center' }}>
            <DeviceThumb size={200} sx={{ width: '100%', height: 220, borderRadius: '10px', p: 3 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Typography variant="h4">{form.name}</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {(form.specs || []).map(([label, value]) => (
                  <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, py: 1, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{label}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{value}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 3 }}>
            <Button variant="outlined" color="ink" onClick={() => setStep(0)}>{t('common.back')}</Button>
            <Button variant="contained" color="ink" onClick={() => setStep(2)}>{t('addDevice.continuePricing')}</Button>
          </Box>
        </Card>
      )}

      {/* Screen 2 & Screen 5: Marketplace details + Customer preview */}
      {step === 2 && (
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            if (isEdit) submit();
            else setStep(3);
          }}
          sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 340px' }, alignItems: 'start' }}
        >
          <Card sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('addDevice.marketplaceTitle')}</Typography>

            <Box>
              <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
                {t('device.condition')}
              </Typography>
              <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
                {['new', 'used', 'refurbished'].map((c) => {
                  const selected = form.condition === c;
                  return (
                    <ButtonBase
                      key={c}
                      onClick={() => setForm({ ...form, condition: c })}
                      sx={(theme) => ({
                        p: 3.5,
                        borderRadius: '8px',
                        textAlign: 'start',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: 0.75,
                        bgcolor: selected ? 'soft.primary' : 'background.paper',
                        border: `${selected ? 1.5 : 1}px solid ${selected ? theme.palette.primary.main : theme.palette.divider}`,
                      })}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: selected ? 'primary.main' : 'text.primary' }}>
                        {t(`condition.${c}`)}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {t(`addDevice.conditionDesc.${c}`)}
                      </Typography>
                    </ButtonBase>
                  );
                })}
              </Box>
            </Box>

            <Box sx={{ display: 'grid', gap: 3.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
              <FieldBlock label={t('addDevice.priceLabel')}>
                <TextField
                  type="number"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  slotProps={{ htmlInput: { min: 1 } }}
                />
              </FieldBlock>
              <FieldBlock label={t('addDevice.stockLabel')}>
                <TextField
                  type="number"
                  required
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  slotProps={{ htmlInput: { min: 0 } }}
                />
              </FieldBlock>
              <FieldBlock label={t('addDevice.storageLabel')}>
                <TextField
                  select
                  value={form.storage}
                  onChange={(e) => setForm({ ...form, storage: e.target.value })}
                >
                  {STORAGE_OPTIONS.map((opt) => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
                </TextField>
              </FieldBlock>
            </Box>

            <Box sx={{ display: 'grid', gap: 3.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' } }}>
              <FieldBlock label={t('addDevice.warrantyLabel')}>
                <TextField
                  select
                  value={form.warranty}
                  onChange={(e) => setForm({ ...form, warranty: e.target.value })}
                >
                  {WARRANTY_OPTIONS.map((w) => (
                    <MenuItem key={w} value={w}>
                      {w === '0' ? t('addDevice.noWarranty') : t('addDevice.months', { count: Number(w) })}
                    </MenuItem>
                  ))}
                </TextField>
              </FieldBlock>
              <FieldBlock label={t('addDevice.colorLabel')}>
                <TextField
                  select
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                >
                  {COLOR_OPTIONS.map((col) => <MenuItem key={col} value={col}>{col}</MenuItem>)}
                </TextField>
              </FieldBlock>
            </Box>
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('addDevice.previewHeading')}</Typography>
            <Card variant="outlined" sx={{ p: 3.5, borderRadius: '10px', display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <DeviceThumb size={180} sx={{ width: '100%', height: 185, borderRadius: '8px', p: 2 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <ConditionChip condition={form.condition} />
                <FavoriteBorderRounded sx={{ fontSize: 18, color: 'text.secondary' }} />
              </Box>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{form.name}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
                  {shortSpecs(form)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
                <Typography variant="h4" component="span" sx={{ fontWeight: 700 }}>
                  {formatAmount(form.price, lang)}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  {currencyLabel}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {t('addDevice.soldBy', { name: CURRENT_SELLER })}
              </Typography>
            </Card>

            <Box sx={{ display: 'flex', gap: 2.5 }}>
              <Button variant="outlined" color="ink" onClick={handleSaveDraft} sx={{ whiteSpace: 'nowrap', px: 4 }}>
                {t('addDevice.saveDraft')}
              </Button>
              <Button type="submit" variant="contained" color="ink" sx={{ flex: 1, whiteSpace: 'nowrap' }}>
                {t(isRejected ? 'addDevice.resubmit' : 'device.submitForApproval')}
              </Button>
            </Box>
          </Card>
        </Box>
      )}

      {/* Screen 3: Preview & submit */}
      {step === 3 && (
        <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 310px' }, alignItems: 'start' }}>
          <Card sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('addDevice.listingHeading')}</Typography>
            <Box sx={{ display: 'grid', gap: 6, gridTemplateColumns: { xs: '1fr', sm: '230px minmax(0, 1fr)' }, alignItems: 'start' }}>
              <DeviceThumb size={230} sx={{ width: '100%', height: 245, borderRadius: '10px', p: 3 }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box><ConditionChip condition={form.condition} /></Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>{form.name}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                  <Typography variant="h3" component="span" sx={{ fontWeight: 700 }}>
                    {formatAmount(form.price, lang)}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    {currencyLabel}
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {t('addDevice.stockWarranty', { stock: form.stock, warranty: warrantyLabel })}
                </Typography>
                <Box component="ul" sx={{ m: 0, ps: 4.5, display: 'flex', flexDirection: 'column', gap: 0.75, color: 'text.secondary', fontSize: '0.8125rem' }}>
                  {specBullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </Box>
                <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 500, mt: 1 }}>
                  {t('addDevice.soldBy', { name: CURRENT_SELLER })}
                </Typography>
              </Box>
            </Box>
          </Card>

          <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('addDevice.readyTitle')}</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {[
                t('addDevice.checkImported'),
                t('addDevice.checkCondition', { condition: t(`condition.${form.condition}`) }),
                t('addDevice.checkPriceStock'),
                t('addDevice.checkPhotos'),
              ].map((item) => (
                <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                  <Box
                    sx={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      flexShrink: 0,
                      bgcolor: 'soft.success',
                      color: 'success.main',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CheckRounded sx={{ fontSize: 13 }} />
                  </Box>
                  <Typography variant="body2" sx={{ fontSize: '0.8125rem' }}>{item}</Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Button variant="contained" color="ink" fullWidth onClick={submit}>
                {t('device.submitForApproval')}
              </Button>
              <Button variant="outlined" color="ink" fullWidth onClick={() => setStep(2)}>
                {t('addDevice.backToEdit')}
              </Button>
              <Button color="primary" size="small" onClick={handleSaveDraft} sx={{ alignSelf: 'center' }}>
                {t('addDevice.saveAsDraft')}
              </Button>
            </Box>
          </Card>
        </Box>
      )}

      {/* Screen 4: Sent for approval */}
      {step === 4 && (
        <Card
          sx={{
            width: '100%',
            maxWidth: 500,
            mx: 'auto',
            p: { xs: 5, sm: 8 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 3.5,
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              bgcolor: 'soft.success',
              color: 'success.main',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CheckRounded sx={{ fontSize: 28 }} />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>{t('steps.sentHeading')}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>{t('device.sentMessage')}</Typography>

          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
              p: 3,
              borderRadius: '10px',
              bgcolor: 'surface.image',
              textAlign: 'start',
            }}
          >
            <DeviceThumb size={52} sx={{ bgcolor: 'background.paper' }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{form.name}</Typography>
              <Box><ConditionChip condition={form.condition} /></Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {t('addDevice.stockInline', { price: formatPrice(Number(form.price) || 0, lang), stock: form.stock })}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2.5, mt: 1 }}>
            <Button component={RouterLink} to="/seller/devices" variant="contained" color="ink" size="small">
              {t('addDevice.viewMyDevices')}
            </Button>
            <Button variant="outlined" color="ink" size="small" onClick={resetForm}>
              {t('addDevice.addAnother')}
            </Button>
            <Button component={RouterLink} to="/seller" variant="outlined" color="ink" size="small">
              {t('addDevice.goDashboard')}
            </Button>
          </Box>
        </Card>
      )}

      <Snackbar
        open={draftOpen}
        autoHideDuration={2500}
        onClose={() => setDraftOpen(false)}
        message={t('addDevice.draftSaved')}
      />
    </>
  );
}
