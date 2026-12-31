import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CloseRounded from '@mui/icons-material/CloseRounded';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { CURRENT_SELLER } from '../../store/seed';
import PageHeader from '../../components/common/PageHeader';
import DeviceThumb from '../../components/common/DeviceThumb';
import ConditionChip from '../../components/common/ConditionChip';
import { formatDate, formatPrice } from '../../utils/format';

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

export default function NewDiscount() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const currencyLabel = lang === 'ar' ? 'ج.م' : 'EGP';
  const navigate = useNavigate();
  const { devices, addDiscount } = useStore();
  const sellerDevices = devices.filter((d) => d.seller === CURRENT_SELLER);

  const [name, setName] = useState('');
  const [type, setType] = useState('percentage');
  const [value, setValue] = useState('15');
  const [appliesTo, setAppliesTo] = useState('products');
  const [pickedIds, setPickedIds] = useState(() => sellerDevices.slice(0, 2).map((d) => d.id));
  const [from, setFrom] = useState('2026-12-28');
  const [to, setTo] = useState('2027-01-10');
  const [addAnchor, setAddAnchor] = useState(null);

  const pickedDevices = sellerDevices.filter((d) => pickedIds.includes(d.id));
  const remainingDevices = sellerDevices.filter((d) => !pickedIds.includes(d.id));
  const previewDevice = pickedDevices[0] || sellerDevices[0];
  const numericValue = Math.max(0, Number(value) || 0);
  const basePrice = previewDevice?.price || 19499;
  const discountedPrice = type === 'fixed'
    ? Math.max(0, basePrice - numericValue)
    : Math.max(0, Math.round(basePrice * (1 - Math.min(numericValue, 90) / 100)));
  const savings = Math.max(0, basePrice - discountedPrice);
  const fmtNum = (n) => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { maximumFractionDigits: 0 }).format(n);

  const handleSubmit = (e) => {
    e.preventDefault();
    addDiscount({
      seller: CURRENT_SELLER,
      name: name.trim() || 'Store offer',
      type,
      percent: type === 'percentage' ? Math.min(numericValue, 90) : 0,
      amount: type === 'fixed' ? numericValue : 0,
      appliesTo,
      products: appliesTo === 'products' ? pickedIds : [],
      from,
      to,
      active: true,
    });
    navigate('/seller/discounts');
  };

  return (
    <>
      <Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.5 }}>
          <Link component={RouterLink} to="/seller/discounts" underline="hover" sx={{ color: 'text.secondary' }}>
            {t('nav.discounts')}
          </Link>
          {' › '}
          <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>{t('discount.new')}</Box>
        </Typography>
        <PageHeader title={t('discount.new')} subtitle={t('discount.newSubtitle')} />
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 320px' }, alignItems: 'start' }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Card sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('discount.details')}</Typography>

            <Box sx={{ display: 'grid', gap: 3.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <FieldBlock label={t('discount.name')}>
                <TextField
                  required
                  placeholder="Autumn sale"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </FieldBlock>
              <FieldBlock label={t(type === 'fixed' ? 'discount.valueFixed' : 'discount.valuePercent')}>
                <TextField
                  type="number"
                  required
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  slotProps={{ htmlInput: { min: 1, max: type === 'fixed' ? undefined : 90 } }}
                />
              </FieldBlock>
            </Box>

            <Box>
              <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>
                {t('discount.type')}
              </Typography>
              <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                {[
                  ['percentage', 'discount.percentage', 'discount.percentageHint'],
                  ['fixed', 'discount.fixed', 'discount.fixedHint'],
                ].map(([key, titleKey, hintKey]) => {
                  const selected = type === key;
                  return (
                    <ButtonBase
                      key={key}
                      onClick={() => {
                        setType(key);
                        setValue(key === 'fixed' ? '1500' : '15');
                      }}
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
                        {t(titleKey)}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {t(hintKey)}
                      </Typography>
                    </ButtonBase>
                  );
                })}
              </Box>
            </Box>
          </Card>

          <Card sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('discount.appliesTo')}</Typography>

            {[
              ['store', 'discount.wholeStore', 'discount.wholeStoreHint'],
              ['category', 'discount.category', 'discount.categoryHint'],
              ['products', 'discount.specificProducts', 'discount.specificProductsHint'],
            ].map(([key, titleKey, hintKey]) => (
              <Box
                key={key}
                onClick={() => setAppliesTo(key)}
                sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, cursor: 'pointer' }}
              >
                <Radio
                  checked={appliesTo === key}
                  onChange={() => setAppliesTo(key)}
                  sx={{ p: 0.5, mt: 0.25 }}
                />
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{t(titleKey)}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>{t(hintKey)}</Typography>
                </Box>
              </Box>
            ))}

            {appliesTo === 'products' && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, pt: 1 }}>
                {pickedDevices.map((d) => (
                  <Chip
                    key={d.id}
                    label={d.name}
                    onDelete={() => setPickedIds((ids) => ids.filter((id) => id !== d.id))}
                    deleteIcon={<CloseRounded sx={{ fontSize: '14px !important' }} />}
                    sx={{
                      bgcolor: 'soft.primary',
                      color: 'primary.main',
                      fontWeight: 600,
                      '& .MuiChip-deleteIcon': { color: 'primary.main' },
                    }}
                  />
                ))}
                {remainingDevices.length > 0 && (
                  <>
                    <Button size="small" color="primary" onClick={(e) => setAddAnchor(e.currentTarget)} sx={{ px: 2 }}>
                      {t('discount.addProduct')}
                    </Button>
                    <Menu anchorEl={addAnchor} open={Boolean(addAnchor)} onClose={() => setAddAnchor(null)}>
                      {remainingDevices.map((d) => (
                        <MenuItem
                          key={d.id}
                          onClick={() => {
                            setPickedIds((ids) => [...ids, d.id]);
                            setAddAnchor(null);
                          }}
                        >
                          {d.name}
                        </MenuItem>
                      ))}
                    </Menu>
                  </>
                )}
              </Box>
            )}
          </Card>

          <Card sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('discount.schedule')}</Typography>
            <Box sx={{ display: 'grid', gap: 3.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <FieldBlock label={t('discount.from')}>
                <TextField type="date" required value={from} onChange={(e) => setFrom(e.target.value)} />
              </FieldBlock>
              <FieldBlock label={t('discount.to')}>
                <TextField
                  type="date"
                  required
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  slotProps={{ htmlInput: { min: from } }}
                />
              </FieldBlock>
            </Box>
          </Card>
        </Box>

        <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('discount.preview')}</Typography>

          <Card variant="outlined" sx={{ p: 3.5, borderRadius: '10px', display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <DeviceThumb size={180} sx={{ width: '100%', height: 185, borderRadius: '8px', p: 2 }} />
            <Box><ConditionChip condition={previewDevice?.condition || 'new'} /></Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {previewDevice?.name || 'Samsung Galaxy A55 5G'}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 1.5 }}>
              <Typography variant="h5" component="span" sx={{ fontWeight: 700 }}>
                {fmtNum(discountedPrice)}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                {currencyLabel}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', textDecoration: 'line-through' }}>
                {fmtNum(basePrice)}
              </Typography>
              <Chip
                size="small"
                label={type === 'fixed' ? `-${fmtNum(numericValue)}` : `-${Math.min(numericValue, 90)}%`}
                sx={{ bgcolor: 'soft.error', color: 'error.main', height: 20, fontSize: '0.6875rem', fontWeight: 700 }}
              />
            </Box>
          </Card>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {appliesTo === 'products'
                ? t('discount.appliesCount', { count: pickedDevices.length })
                : appliesTo === 'category'
                  ? t('discount.categoryPhones')
                  : t('discount.wholeStore')}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
              {t('discount.saveRange', {
                range: `${formatDate(from, lang)} – ${formatDate(to, lang)}`,
                amount: formatPrice(savings, lang),
              })}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2.5 }}>
            <Button
              variant="outlined"
              color="ink"
              component={RouterLink}
              to="/seller/discounts"
              sx={{ flex: 1, borderRadius: 1 }}
            >
              {t('common.cancel')}
            </Button>
            <Button type="submit" variant="contained" color="ink" sx={{ flex: 1.2, borderRadius: 1, whiteSpace: 'nowrap' }}>
              {t('discount.saveDiscount')}
            </Button>
          </Box>
        </Card>
      </Box>
    </>
  );
}
