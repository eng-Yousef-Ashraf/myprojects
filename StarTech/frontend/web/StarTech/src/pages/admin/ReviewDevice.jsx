import { useState } from 'react';
import { useParams } from 'react-router';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store/StoreProvider';
import PageHeader from '../../components/common/PageHeader';
import InfoCard from '../../components/common/InfoCard';
import DeviceThumb from '../../components/common/DeviceThumb';
import StatusChip from '../../components/common/StatusChip';
import ConditionChip from '../../components/common/ConditionChip';
import { formatPrice } from '../../utils/format';

export default function ReviewDevice() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const { devices, updateDevice } = useStore();
  const device = devices.find((d) => d.id === Number(id));
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');

  if (!device) return <Alert severity="error">{t('common.noResults')}</Alert>;

  const reject = () => {
    updateDevice(device.id, { status: 'rejected', reason: reason.trim() });
    setOpen(false);
  };

  return (
    <>
      <PageHeader title={device.name} subtitle={device.seller} />
      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { lg: '2fr 1fr' }, alignItems: 'start' }}>
        <InfoCard title={t('device.specifications')} rows={device.specs}>
          <Box sx={{ display: 'flex', gap: 3 }}>{[1, 2, 3].map((n) => <DeviceThumb key={n} size={96} />)}</Box>
          <Typography variant="h6" component="h3">{t('device.description')}</Typography>
          <Typography variant="body2">{device.description}</Typography>
        </InfoCard>

        <InfoCard rows={[[t('device.stock'), device.stock]]}>
          <Box sx={{ display: 'flex', gap: 2 }}><StatusChip status={device.status} /><ConditionChip condition={device.condition} /></Box>
          <Typography variant="h3" component="p">{formatPrice(device.price, i18n.resolvedLanguage)}</Typography>
          {device.reason && <Alert severity="error">{device.reason}</Alert>}
          {device.status === 'pending' && (
            <Button variant="contained" color="ink" onClick={() => updateDevice(device.id, { status: 'approved' })}>{t('device.approve')}</Button>
          )}
          {/* Admin can also take down a live listing. */}
          {device.status !== 'rejected' && (
            <Button variant="outlined" color="error" onClick={() => setOpen(true)}>{t('device.reject')}</Button>
          )}
        </InfoCard>
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{t('device.reject')}</DialogTitle>
        <DialogContent>
          <TextField sx={{ mt: 2 }} fullWidth multiline minRows={3} autoFocus label={t('device.rejectReason')} value={reason} onChange={(e) => setReason(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button color="ink" onClick={() => setOpen(false)}>{t('common.cancel')}</Button>
          <Button variant="contained" color="error" disabled={!reason.trim()} onClick={reject}>{t('device.reject')}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
