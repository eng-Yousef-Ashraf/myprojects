import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

export default function BarChart({ values, labels, height = 210, format = String }) {
  const max = Math.max(...values, 1);
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: { xs: 1.5, sm: 3 }, height }}>
        {values.map((v, i) => (
          <Tooltip key={i} title={format(v)}>
            <Box
              sx={{
                flex: 1,
                minHeight: 8,
                height: `${(v / max) * 100}%`,
                borderRadius: '6px',
                bgcolor: i === values.length - 1 ? 'primary.main' : 'soft.primary',
                transition: 'opacity 150ms',
                '&:hover': { opacity: 0.85 },
              }}
            />
          </Tooltip>
        ))}
      </Box>
      {labels && (
        <Box sx={{ display: 'flex', gap: { xs: 1.5, sm: 3 } }}>
          {labels.map((label, i) => (
            <Typography
              key={i}
              variant="caption"
              sx={{ flex: 1, textAlign: 'center', color: 'text.secondary', fontSize: '0.6875rem' }}
            >
              {label}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
}
