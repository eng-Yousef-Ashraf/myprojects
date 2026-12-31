import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';

// A titled card. Pass rows ([[label, value]]) and/or children.
export default function InfoCard({ title, rows = [], children, sx }) {
  return (
    <Card sx={{ p: 5, display: 'flex', flexDirection: 'column', gap: 3, ...sx }}>
      {title && <Typography variant="h5" component="h2">{title}</Typography>}
      {rows.map(([label, value]) => (
        <Box key={label} sx={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>{label}</Typography>
          <Typography variant="subtitle2" component="span">{value}</Typography>
        </Box>
      ))}
      {children}
    </Card>
  );
}
