import Box from '@mui/material/Box';

// Placeholder product image until real per-device photos are connected.
export default function DeviceThumb({ size = 40, sx }) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: '8px',
        bgcolor: 'surface.image',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        p: size >= 64 ? 1.5 : 0.75,
        ...sx,
      }}
    >
      <Box
        component="img"
        src="/phone.png"
        alt=""
        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </Box>
  );
}
