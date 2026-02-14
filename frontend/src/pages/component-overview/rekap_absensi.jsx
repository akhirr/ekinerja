import { useState, useMemo } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// DataGrid
import { DataGrid } from '@mui/x-data-grid';

// project imports
import MainCard from 'components/MainCard';

// icons
import EllipsisOutlined from '@ant-design/icons/EllipsisOutlined';
import SearchOutlined from '@ant-design/icons/SearchOutlined';

// ==============================|| DATA ||============================== //

const rowsData = [
  {
    id: 1,
    bulan: '2026-02',
    tanggal: '2026-02-01',
    jamDatang: '08:05',
    jamPulang: '17:00',
    terlambat: '00:05',
    cepatPulang: '-',
    keterangan: 'Terlambat 5 menit'
  },
  {
    id: 2,
    bulan: '2026-02',
    tanggal: '2026-02-02',
    jamDatang: '07:55',
    jamPulang: '17:00',
    terlambat: '-',
    cepatPulang: '-',
    keterangan: 'Tepat waktu'
  },
  {
    id: 3,
    bulan: '2026-03',
    tanggal: '2026-03-01',
    jamDatang: '08:00',
    jamPulang: '16:30',
    terlambat: '-',
    cepatPulang: '00:30',
    keterangan: 'Pulang lebih awal'
  }
];

// ==============================|| COLUMNS ||============================== //

const columns = [
  { field: 'id', headerName: 'No', width: 70, align: 'center', headerAlign: 'center' },
  { field: 'tanggal', headerName: 'Tanggal', width: 130 },
  { field: 'jamDatang', headerName: 'Jam Datang', width: 130, align: 'center', headerAlign: 'center' },
  { field: 'jamPulang', headerName: 'Jam Pulang', width: 130, align: 'center', headerAlign: 'center' },
  { field: 'terlambat', headerName: 'Terlambat', width: 130, align: 'center', headerAlign: 'center' },
  { field: 'cepatPulang', headerName: 'Cepat Pulang', width: 150, align: 'center', headerAlign: 'center' },
  { field: 'keterangan', headerName: 'Keterangan', flex: 1, minWidth: 250 }
];

// ==============================|| PAGE ||============================== //

export default function RekapAbsensiBulanan() {
  const theme = useTheme();

  const [bulan, setBulan] = useState('2026-02');
  const [appliedBulan, setAppliedBulan] = useState('2026-02');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [menuAnchor, setMenuAnchor] = useState(null);

  // ================= FILTER DATA =================
  const rows = useMemo(() => {
    return rowsData
      .filter((row) => row.bulan === appliedBulan)
      .filter((row) => {
        const searchMatch =
          row.tanggal.includes(search) ||
          row.keterangan.toLowerCase().includes(search.toLowerCase());

        let filterMatch = true;
        if (filter === 'TERLAMBAT') filterMatch = row.terlambat !== '-';
        if (filter === 'CEPAT') filterMatch = row.cepatPulang !== '-';
        if (filter === 'TEPAT') filterMatch = row.terlambat === '-' && row.cepatPulang === '-';

        return searchMatch && filterMatch;
      });
  }, [appliedBulan, search, filter]);

  return (
    <MainCard
      title="Rekap Absensi Bulanan"
      content={false}
      sx={{ width: '100%' }}
      secondary={
        <Stack direction="row" spacing={1} alignItems="center">
          {/* PILIH BULAN */}
          <TextField
            size="small"
            select
            value={bulan}
            onChange={(e) => setBulan(e.target.value)}
          >
            <MenuItem value="2026-02">Februari 2026</MenuItem>
            <MenuItem value="2026-03">Maret 2026</MenuItem>
          </TextField>

          {/* TAMPILKAN */}
          <Button
            size="small"
            variant="contained"
            onClick={() => setAppliedBulan(bulan)}
            sx={{ textTransform: 'none' }}
          >
            Tampilkan
          </Button>

          {/* SEARCH */}
          <TextField
            size="small"
            placeholder="Cari..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <SearchOutlined style={{ marginRight: 8 }} />
            }}
          />

          {/* FILTER */}
          <TextField
            size="small"
            select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <MenuItem value="ALL">Semua</MenuItem>
            <MenuItem value="TERLAMBAT">Terlambat</MenuItem>
            <MenuItem value="CEPAT">Cepat Pulang</MenuItem>
            <MenuItem value="TEPAT">Tepat Waktu</MenuItem>
          </TextField>

          {/* EXPORT */}
          <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)}>
            <EllipsisOutlined />
          </IconButton>

          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <MenuItem onClick={() => setMenuAnchor(null)}>Export PDF</MenuItem>
            <MenuItem onClick={() => setMenuAnchor(null)}>Export Excel</MenuItem>
          </Menu>
        </Stack>
      }
    >
      <Paper
        sx={{
          height: 480,
          width: '100%',
          borderRadius: 0,
          borderTop: `1px solid ${theme.palette.divider}`
        }}
      >
        <DataGrid
          rows={rows}
          columns={columns}
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: { paginationModel: { page: 0, pageSize: 5 } }
          }}
          disableRowSelectionOnClick
          sx={{
            border: 0,

            // HEADER (SAMA DENGAN AKTIVITAS)
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: theme.palette.grey[100]
            },
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 700,
              fontSize: '0.875rem'
            },

            // CELL
            '& .MuiDataGrid-cell': {
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center'
            },

            // HOVER
            '& .MuiDataGrid-row:hover': {
              backgroundColor: theme.palette.action.hover
            }
          }}
        />
      </Paper>
    </MainCard>
  );
}
