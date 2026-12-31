import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';

// items: [[label, value, hint?], ...]
export default function StatGrid({ items }) {
  return (
    <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))' }}>
      {items.map(([label, value, hint]) => (
        <Card key={label} sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>{label}</Typography>
          <Typography variant="h3" component="p">{value}</Typography>
          {hint && <Typography variant="caption" sx={{ color: 'text.secondary' }}>{hint}</Typography>}
        </Card>
      ))}
    </Box>
  );
}
