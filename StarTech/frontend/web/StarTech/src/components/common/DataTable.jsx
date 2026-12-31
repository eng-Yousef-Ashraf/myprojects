import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useTranslation } from 'react-i18next';

// columns: [{ label, render: (row) => node }]
export default function DataTable({ columns, rows, rowKey = 'id' }) {
  const { t } = useTranslation();
  return (
    <Card>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>{columns.map((c, i) => <TableCell key={i}>{c.label}</TableCell>)}</TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row[rowKey]} hover>
                {columns.map((c, i) => <TableCell key={i}>{c.render(row)}</TableCell>)}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 10, color: 'text.secondary' }}>
                  {t('common.noResults')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}
