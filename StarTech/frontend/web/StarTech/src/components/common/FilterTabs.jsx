import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useTranslation } from 'react-i18next';

// values: list of statuses. "all" is added for you.
export default function FilterTabs({ value, onChange, values, items }) {
  const { t } = useTranslation();
  return (
    <Tabs
      value={value}
      onChange={(e, v) => onChange(v)}
      variant="scrollable"
      scrollButtons={false}
      sx={{ minHeight: 'auto' }}
      slotProps={{
        indicator: { sx: { display: 'none' } },
        list: { sx: { gap: 6 } },
      }}
    >
      {['all', ...values].map((v) => {
        const count = v === 'all' ? items.length : items.filter((x) => x.status === v).length;
        const label = v === 'all' ? t('common.all') : t(`status.${v}`);
        return (
          <Tab
            key={v}
            value={v}
            disableRipple
            label={`${label} · ${count}`}
            sx={{
              minHeight: 'auto',
              minWidth: 'auto',
              px: 0,
              py: 1,
              fontSize: '0.875rem',
              fontWeight: value === v ? 600 : 500,
              color: 'text.secondary',
              '&:hover': { color: 'text.primary' },
              '&.Mui-selected': { color: 'primary.main' },
            }}
          />
        );
      })}
    </Tabs>
  );
}
