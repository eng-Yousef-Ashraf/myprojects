import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import PageHeader from '../../components/common/PageHeader';

const CITIES = ['Cairo', 'Giza', 'Alexandria', 'Tanta', 'Mansoura'];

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

export default function Profile() {
  const { t } = useTranslation();
  const { orders } = useStore();
  const [city, setCity] = useState('Cairo');
  const [toast, setToast] = useState(false);

  return (
    <>
      <PageHeader title={t('admin.profileTitle')} subtitle={t('admin.profileSubtitle')} />

      <Card sx={{ p: 6, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 4 }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: '12px',
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.125rem',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          ST
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>StarTech Admin</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Chip
              icon={<CheckRounded sx={{ fontSize: '14px !important', color: 'success.main !important' }} />}
              label={t('admin.platformRole')}
              size="small"
              sx={{ bgcolor: 'soft.success', color: 'success.main', fontWeight: 600 }}
            />
            <Chip
              label={t('admin.ordersFulfilled', { count: orders.length })}
              size="small"
              sx={{ bgcolor: 'surface.image', color: 'text.secondary', fontWeight: 500 }}
            />
          </Box>
        </Box>
      </Card>

      <Card
        component="form"
        onSubmit={(e) => { e.preventDefault(); setToast(true); }}
        sx={{ p: 6, display: 'flex', flexDirection: 'column', gap: 4 }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>{t('admin.accountInfo')}</Typography>

        <Box sx={{ display: 'grid', gap: 3.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
          <FieldBlock label={t('auth.fullName')}>
            <TextField defaultValue="StarTech Admin" />
          </FieldBlock>
          <FieldBlock label={t('auth.email')}>
            <TextField type="email" defaultValue="admin@startech.com" />
          </FieldBlock>
          <FieldBlock label={t('auth.phone')}>
            <TextField type="tel" defaultValue="+20 122 555 0147" />
          </FieldBlock>
          <FieldBlock label={t('order.city')}>
            <TextField select value={city} onChange={(e) => setCity(e.target.value)}>
              {CITIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </TextField>
          </FieldBlock>
        </Box>

        <FieldBlock label={t('admin.address')}>
          <TextField defaultValue="24 Talaat Harb St, Downtown, Cairo" />
        </FieldBlock>

        <Box>
          <Button type="submit" variant="contained" color="ink" sx={{ borderRadius: 1, px: 5 }}>
            {t('settings.saveChanges')}
          </Button>
        </Box>
      </Card>

      <Snackbar open={toast} autoHideDuration={2500} onClose={() => setToast(false)}>
        <Alert severity="success" onClose={() => setToast(false)}>
          {t('common.saved')}
        </Alert>
      </Snackbar>
    </>
  );
}
