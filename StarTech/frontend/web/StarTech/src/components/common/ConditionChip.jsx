import Chip from '@mui/material/Chip';
import { useTranslation } from 'react-i18next';

// condition: "new" | "used" | "refurbished"
export default function ConditionChip({ condition }) {
  const { t } = useTranslation();

  return (
    <Chip
      label={t(`condition.${condition}`)}
      sx={(theme) => ({
        bgcolor: theme.palette.condition[condition].bg,
        color: theme.palette.condition[condition].fg,
      })}
    />
  );
}
