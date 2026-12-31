// Side menu + top bar shared by admin and seller.
import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import MenuIcon from '@mui/icons-material/Menu';
import Dashboard from '@mui/icons-material/SpaceDashboardOutlined';
import Devices from '@mui/icons-material/SmartphoneOutlined';
import Approvals from '@mui/icons-material/FactCheckOutlined';
import Orders from '@mui/icons-material/ReceiptLongOutlined';
import Discounts from '@mui/icons-material/LocalOfferOutlined';
import Money from '@mui/icons-material/PaymentsOutlined';
import People from '@mui/icons-material/GroupOutlined';
import Store from '@mui/icons-material/StorefrontOutlined';
import Chart from '@mui/icons-material/BarChartOutlined';
import Bell from '@mui/icons-material/NotificationsNoneOutlined';
import Settings from '@mui/icons-material/SettingsOutlined';
import { useTranslation } from 'react-i18next';
import ThemeToggle from '../components/common/ThemeToggle';
import LanguageSwitch from '../components/common/LanguageSwitch';
import { useColorMode } from '../providers/AppProviders';
import { clearSession } from '../utils/auth';
import { CURRENT_SELLER } from '../store/seed';

// Replace notification badge count with unread count from the backend.
const MENUS = {
  seller: [
    ['', 'dashboard', Dashboard],
    ['devices', 'myDevices', Devices],
    ['orders', 'orders', Orders],
    ['discounts', 'discounts', Discounts],
    ['earnings', 'earnings', Money],
    ['notifications', 'notifications', Bell, { gapBefore: 6, badge: 3 }],
    ['settings', 'settings', Settings, { gapBefore: 6 }],
  ],
  admin: [
    ['', 'dashboard', Dashboard],
    ['listings', 'products', Devices],
    ['approvals', 'approvals', Approvals],
    ['orders', 'orders', Orders],
    ['customers', 'customers', People],
    ['sellers', 'sellers', Store],
    ['commissions', 'commissions', Money],
    ['analytics', 'analytics', Chart],
    ['notifications', 'notifications', Bell, { badge: 3 }],
    ['settings', 'settings', Settings],
  ],
};

const WIDTH = 240;

const getInitials = (name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

export default function DashboardLayout({ role }) {
  const { t } = useTranslation();
  const { mode } = useColorMode();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const menu = (
    <>
      <Toolbar sx={{ gap: 2, px: 4, pt: 3, pb: 2 }}>
        <Box
          component="img"
          src={mode === 'dark' ? '/dark_logo.png' : '/logo.png'}
          alt="StarTech"
          sx={{ width: 28, height: 28, borderRadius: '6px', flexShrink: 0, objectFit: 'contain' }}
        />
        <Typography variant="h4" sx={{ color: 'navy.contrastText', fontSize: '1.15rem', fontWeight: 700 }}>
          StarTech
        </Typography>
        <Chip
          label={t(`role.${role}`)}
          size="small"
          sx={{
            bgcolor: 'navy.light',
            color: 'navy.text',
            height: 20,
            fontSize: '0.6875rem',
            fontWeight: 500,
            '& .MuiChip-label': { px: 2 },
          }}
        />
      </Toolbar>
      <List sx={{ pt: 1 }}>
        {MENUS[role].map(([path, key, Icon, opts = {}]) => {
          const to = path ? `/${role}/${path}` : `/${role}`;
          const selected = path ? pathname.startsWith(to) : pathname === to;
          return (
            <ListItemButton
              key={key}
              component={NavLink}
              to={to}
              end
              selected={selected}
              onClick={() => setOpen(false)}
              sx={opts.gapBefore ? { mt: `${opts.gapBefore * 4}px !important` } : undefined}
            >
              <ListItemIcon><Icon fontSize="small" /></ListItemIcon>
              <ListItemText
                primary={t(`nav.${key}`)}
                slotProps={{ primary: { sx: { fontSize: '0.875rem', fontWeight: selected ? 600 : 500 } } }}
              />
              {opts.badge != null && (
                <Box
                  component="span"
                  sx={{
                    minWidth: 20,
                    height: 20,
                    px: 1,
                    borderRadius: 999,
                    bgcolor: 'volt.main',
                    color: 'volt.contrastText',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    lineHeight: 1,
                  }}
                >
                  {opts.badge}
                </Box>
              )}
            </ListItemButton>
          );
        })}
      </List>
      <Box sx={{ mt: 'auto', p: 3 }}>
        <ButtonBase
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 2.5,
            p: 2.5,
            borderRadius: '10px',
            bgcolor: 'navy.light',
            textAlign: 'start',
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              fontSize: '0.75rem',
              fontWeight: 700,
            }}
          >
            {role === 'admin' ? 'ST' : getInitials(CURRENT_SELLER)}
          </Avatar>
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography
              variant="subtitle2"
              noWrap
              sx={{ color: 'navy.contrastText', fontSize: '0.8125rem', lineHeight: 1.3 }}
            >
              {role === 'admin' ? 'StarTech Admin' : CURRENT_SELLER}
            </Typography>
            <Typography
              variant="caption"
              noWrap
              sx={{ color: 'navy.text', fontSize: '0.6875rem', lineHeight: 1.3, display: 'block' }}
            >
              {t(role === 'admin' ? 'admin.platformRole' : 'seller.account')}
            </Typography>
          </Box>
        </ButtonBase>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          transformOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          {role === 'admin' && (
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                setOpen(false);
                navigate('/admin/profile');
              }}
            >
              {t('nav.profile')}
            </MenuItem>
          )}
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              setOpen(false);
              clearSession();
              navigate('/login');
            }}
          >
            {t('auth.signOut')}
          </MenuItem>
        </Menu>
      </Box>
    </>
  );

  // MUI flips the drawer side automatically in RTL.
  const paper = { paper: { sx: { width: WIDTH } } };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Box component="nav" sx={{ width: { md: WIDTH }, flexShrink: 0 }}>
        <Drawer variant="temporary" anchor="left" open={open} onClose={() => setOpen(false)} sx={{ display: { md: 'none' } }} slotProps={paper}>
          {menu}
        </Drawer>
        <Drawer variant="permanent" anchor="left" sx={{ display: { xs: 'none', md: 'block' } }} slotProps={paper}>
          {menu}
        </Drawer>
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <AppBar position="sticky">
          <Toolbar sx={{ gap: { xs: 2, md: 3 }, px: { xs: 3, md: 8 } }}>
            <IconButton onClick={() => setOpen(true)} sx={{ display: { md: 'none' } }} aria-label="menu">
              <MenuIcon />
            </IconButton>
            <Box sx={{ flexGrow: 1 }} />
            <ThemeToggle />
            <LanguageSwitch />
            {role === 'seller' && (
              <Button
                variant="contained"
                color="ink"
                size="small"
                startIcon={<AddIcon sx={{ fontSize: 18 }} />}
                component={NavLink}
                to="/seller/devices/new"
                sx={{ px: 4, borderRadius: 1 }}
              >
                {t('device.add')}
              </Button>
            )}
          </Toolbar>
        </AppBar>
        <Box component="main" sx={{ p: { xs: 4, md: 8 }, display: 'flex', flexDirection: 'column', gap: 5 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
