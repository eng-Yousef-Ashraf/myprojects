// Guest-accessible customer home page (starting route "/").
// Replace with the full customer storefront UI when its designs are ready.
import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import { useColorMode } from '../../providers/AppProviders';
import { clearSession, getSession, ROLE_HOME } from '../../utils/auth';
import ThemeToggle from '../../components/common/ThemeToggle';
import LanguageSwitch from '../../components/common/LanguageSwitch';
import DeviceThumb from '../../components/common/DeviceThumb';
import ConditionChip from '../../components/common/ConditionChip';
import { formatPrice } from '../../utils/format';

export default function CustomerHome() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const { mode } = useColorMode();
  const navigate = useNavigate();
  const { devices } = useStore();
  const [session, setSessionState] = useState(getSession);

  const visibleDevices = devices.filter((d) => d.status === 'approved');
  const displayList = visibleDevices.length > 0 ? visibleDevices : devices;

  const signOut = () => {
    clearSession();
    setSessionState(null);
    navigate('/');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky">
        <Toolbar sx={{ gap: { xs: 2, md: 3 }, px: { xs: 3, md: 8 } }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: 'inline-flex', alignItems: 'center', gap: 2, textDecoration: 'none' }}
          >
            <Box
              component="img"
              src={mode === 'dark' ? '/dark_logo.png' : '/logo.png'}
              alt="StarTech"
              sx={{ width: 28, height: 28, borderRadius: '6px', objectFit: 'contain' }}
            />
            <Typography variant="h4" sx={{ color: 'text.primary', fontSize: '1.15rem', fontWeight: 700 }}>
              StarTech
            </Typography>
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <ThemeToggle />
          <LanguageSwitch />
          {session ? (
            <>
              {(session.role === 'seller' || session.role === 'admin') && (
                <Button
                  component={RouterLink}
                  to={ROLE_HOME[session.role]}
                  variant="outlined"
                  color="ink"
                  size="small"
                  sx={{ borderRadius: 1 }}
                >
                  {t('customer.goDashboard')}
                </Button>
              )}
              <Button variant="contained" color="ink" size="small" onClick={signOut} sx={{ borderRadius: 1 }}>
                {t('auth.signOut')}
              </Button>
            </>
          ) : (
            <Button
              component={RouterLink}
              to="/login"
              variant="contained"
              color="ink"
              size="small"
              sx={{ borderRadius: 1, px: 4 }}
            >
              {t('auth.signIn')}
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 }, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Card
          sx={{
            p: { xs: 6, md: 10 },
            bgcolor: 'navy.main',
            color: 'navy.contrastText',
            border: 'none',
            borderRadius: '16px',
            display: 'grid',
            gap: 6,
            gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' },
            alignItems: 'center',
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography variant="h2" component="h1" sx={{ color: 'navy.contrastText' }}>
              {t('customer.heroTitle')}
            </Typography>
            <Typography variant="body1" sx={{ color: 'navy.text', maxWidth: 460 }}>
              {t('customer.heroSubtitle')}
            </Typography>
            {!session && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, pt: 1 }}>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="contained"
                  sx={{ bgcolor: 'volt.main', color: 'volt.contrastText', borderRadius: 1, '&:hover': { bgcolor: 'volt.dark' } }}
                >
                  {t('authPage.createOne')}
                </Button>
                <Typography variant="caption" sx={{ color: 'navy.text', alignSelf: 'center' }}>
                  {t('customer.browseHint')}
                </Typography>
              </Box>
            )}
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
            <Box
              component="img"
              src="/phone.png"
              alt="StarTech phone"
              sx={{ width: 170, height: 210, objectFit: 'contain' }}
            />
          </Box>
        </Card>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Typography variant="h4" component="h2">{t('customer.featured')}</Typography>
          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
            {displayList.map((d) => (
              <Card key={d.id} sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <DeviceThumb size={180} sx={{ width: '100%', height: 190, borderRadius: '8px', p: 2 }} />
                <Box><ConditionChip condition={d.condition} /></Box>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{d.name}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>{d.seller}</Typography>
                </Box>
                <Typography variant="h5" component="p" sx={{ fontWeight: 700, mt: 'auto' }}>
                  {formatPrice(d.price, lang)}
                </Typography>
              </Card>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
