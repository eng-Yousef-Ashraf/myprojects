import Chip from '@mui/material/Chip';
import { useTranslation } from 'react-i18next';

const TONES = {
  pending: 'warning',
  approved: 'success',
  rejected: 'error',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'error',
  active: 'success',
  scheduled: 'primary',
  expired: 'neutral',
  draft: 'neutral',
  unpublished: 'neutral',
  out_of_stock: 'error',
};

export default function StatusChip({ status }) {
  const { t } = useTranslation();
  const tone = TONES[status] || 'neutral';

  return (
    <Chip
      label={t(`status.${status}`)}
      sx={(theme) => (
        tone === 'neutral'
          ? { bgcolor: theme.palette.surface.image, color: theme.palette.text.secondary }
          : {
              bgcolor: theme.palette.soft[tone],
              // Amber text is too faint on light yellow, so use the darker "used" colour.
              color: tone === 'warning' ? theme.palette.condition.used.fg : theme.palette[tone].main,
            }
      )}
    />
  );
}
