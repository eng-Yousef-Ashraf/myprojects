// Universal login and register gate.
// Login role (customer | seller | admin) comes from the backend token.
// Register lets users choose between Customer and Store seller.
import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputAdornment from '@mui/material/InputAdornment';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useColorMode } from '../../providers/AppProviders';
import ThemeToggle from '../../components/common/ThemeToggle';
import LanguageSwitch from '../../components/common/LanguageSwitch';
import { inferRoleFromEmail, ROLE_HOME, setSession } from '../../utils/auth';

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

export default function AuthPage({ register = false }) {
  const { t } = useTranslation();
  const { mode } = useColorMode();
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with backend API call that returns a token with the user's role.
    const role = register ? accountType : inferRoleFromEmail(email);
    setSession({ role, name: name.trim(), email: email.trim() });
    navigate(ROLE_HOME[role] || '/');
  };

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '44fr 56fr' }, minHeight: '100vh' }}>
      {/* Dark brand panel */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 10,
          bgcolor: 'navy.main',
          color: 'navy.contrastText',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          component={RouterLink}
          to="/"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 2, textDecoration: 'none', width: 'fit-content' }}
        >
          <Box
            component="img"
            src={mode === 'dark' ? '/dark_logo.png' : '/logo.png'}
            alt="StarTech"
            sx={{ width: 28, height: 28, borderRadius: '6px', objectFit: 'contain' }}
          />
          <Typography variant="h4" sx={{ color: 'navy.contrastText', fontSize: '1.15rem', fontWeight: 700 }}>
            StarTech
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', my: 4 }}>
          <Box
            component="img"
            src="/Visual.png"
            alt="StarTech devices"
            sx={{ width: '100%', maxWidth: 320, height: 'auto', objectFit: 'contain' }}
          />
        </Box>

        <Box sx={{ maxWidth: 380 }}>
          <Typography variant="h2" component="p" sx={{ color: 'navy.contrastText', fontSize: '2.1rem', lineHeight: 1.15 }}>
            {t('authPage.heroTitle')}
          </Typography>
          <Typography variant="body2" sx={{ color: 'navy.text', mt: 2.5 }}>
            {t('authPage.heroSubtitle')}
          </Typography>
        </Box>
      </Box>

      {/* Form panel */}
      <Box sx={{ display: 'flex', flexDirection: 'column', bgcolor: 'background.default', p: { xs: 4, md: 6 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'space-between', md: 'flex-end' }, gap: 2.5 }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{ display: { xs: 'inline-flex', md: 'none' }, alignItems: 'center', gap: 2, textDecoration: 'none' }}
          >
            <Box
              component="img"
              src={mode === 'dark' ? '/dark_logo.png' : '/logo.png'}
              alt="StarTech"
              sx={{ width: 26, height: 26, borderRadius: '6px', objectFit: 'contain' }}
            />
            <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 700 }}>StarTech</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
            <ThemeToggle />
            <LanguageSwitch />
          </Box>
        </Box>

        <Card
          component="form"
          onSubmit={handleSubmit}
          sx={(theme) => ({
            m: 'auto',
            p: { xs: 5, sm: 8 },
            width: '100%',
            maxWidth: 440,
            borderRadius: '14px',
            boxShadow: theme.shadows[1],
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          })}
        >
          <Box>
            <Typography variant="h3" component="h1" sx={{ fontSize: '1.625rem', fontWeight: 700 }}>
              {t(register ? 'authPage.registerTitle' : 'authPage.loginTitle')}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
              {t(register ? 'authPage.registerSubtitle' : 'authPage.loginSubtitle')}
            </Typography>
          </Box>

          {register && (
            <Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500, display: 'block', mb: 1.5 }}>
                {t('authPage.accountType')}
              </Typography>
              <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: '1fr 1fr' }}>
                {[
                  ['customer', 'authPage.customerRole', 'authPage.customerRoleHint'],
                  ['seller', 'authPage.sellerRole', 'authPage.sellerRoleHint'],
                ].map(([roleKey, titleKey, hintKey]) => {
                  const selected = accountType === roleKey;
                  return (
                    <ButtonBase
                      key={roleKey}
                      onClick={() => setAccountType(roleKey)}
                      sx={(theme) => ({
                        p: 3,
                        borderRadius: '8px',
                        textAlign: 'start',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: 0.5,
                        bgcolor: selected ? 'soft.primary' : 'background.paper',
                        border: `${selected ? 1.5 : 1}px solid ${selected ? theme.palette.primary.main : theme.palette.divider}`,
                      })}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: selected ? 'primary.main' : 'text.primary' }}>
                        {t(titleKey)}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6875rem' }}>
                        {t(hintKey)}
                      </Typography>
                    </ButtonBase>
                  );
                })}
              </Box>
            </Box>
          )}

          {register && (
            <FieldBlock label={t(accountType === 'seller' ? 'auth.storeName' : 'auth.fullName')}>
              <TextField
                required
                placeholder={accountType === 'seller' ? 'Nile Mobile Store' : 'Youssef Ashraf'}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </FieldBlock>
          )}

          <FieldBlock label={t('auth.email')}>
            <TextField
              type="email"
              required
              placeholder="youssef@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FieldBlock>

          {register && (
            <FieldBlock label={t('auth.phone')}>
              <TextField
                type="tel"
                required
                placeholder="+20 100 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </FieldBlock>
          )}

          <FieldBlock label={t('auth.password')}>
            <TextField
              type="password"
              required
              placeholder={register ? t('auth.passwordHint') : '••••••••••'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              slotProps={{
                htmlInput: register ? { minLength: 8 } : undefined,
                input: !register
                  ? {
                      endAdornment: (
                        <InputAdornment position="end">
                          <Link component="button" type="button" underline="hover" sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'primary.main' }}>
                            {t('authPage.forgot')}
                          </Link>
                        </InputAdornment>
                      ),
                    }
                  : undefined,
              }}
            />
          </FieldBlock>

          {register && (
            <FormControlLabel
              control={
                <Checkbox
                  checked={agreed}
                  required
                  onChange={(e) => setAgreed(e.target.checked)}
                  size="small"
                  color="primary"
                />
              }
              label={<Typography variant="caption" sx={{ color: 'text.primary' }}>{t('authPage.agreeTerms')}</Typography>}
              sx={{ m: 0, '& .MuiCheckbox-root': { ps: 0, py: 0.5 } }}
            />
          )}

          <Button type="submit" variant="contained" color="ink" fullWidth sx={{ borderRadius: 1, minHeight: 46 }}>
            {t(register ? 'auth.createAccount' : 'auth.signIn')}
          </Button>

          {!register && (
            <>
              <Typography variant="caption" sx={{ color: 'text.secondary', textAlign: 'center', my: -1 }}>
                {t('authPage.or')}
              </Typography>
              <Button
                type="button"
                variant="outlined"
                color="ink"
                fullWidth
                sx={{ borderRadius: 1, minHeight: 46, borderColor: 'divider', bgcolor: 'background.paper' }}
              >
                {t('authPage.google')}
              </Button>
            </>
          )}

          <Typography variant="caption" sx={{ textAlign: 'center', color: 'text.secondary' }}>
            {t(register ? 'authPage.alreadyHave' : 'authPage.newHere')}{' '}
            <Link
              component={RouterLink}
              to={register ? '/login' : '/register'}
              underline="hover"
              sx={{ color: 'text.primary', fontWeight: 600 }}
            >
              {t(register ? 'authPage.signInLink' : 'authPage.createOne')}
            </Link>
          </Typography>
        </Card>
      </Box>
    </Box>
  );
}
