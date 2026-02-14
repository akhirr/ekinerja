import { useState, useMemo } from 'react';
import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Badge from '@mui/material/Badge';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';

// DataGrid
import { DataGrid } from '@mui/x-data-grid';

// project imports
import MainCard from 'components/MainCard';

// icons
import EyeOutlined from '@ant-design/icons/EyeOutlined';
import EditOutlined from '@ant-design/icons/EditOutlined';
import DeleteOutlined from '@ant-design/icons/DeleteOutlined';
import EllipsisOutlined from '@ant-design/icons/EllipsisOutlined';
import PlusOutlined from '@ant-design/icons/PlusOutlined';
import SearchOutlined from '@ant-design/icons/SearchOutlined';

// ==============================|| DATA ||============================== //

const rows = [
  {
    id: 1,
    tanggal: '2026-02-01',
    nama: 'Input Laporan Harian',
    lokasiKerja: 'Kantor',
    status: 'SELESAI',
    keterangan: 'Laporan selesai dan dikirim'
  },
  {
    id: 2,
    tanggal: '2026-02-02',
    nama: 'Verifikasi Atasan',
    lokasiKerja: 'WFH',
    status: 'PROSES',
    keterangan: 'Menunggu persetujuan'
  },
  {
    id: 3,
    tanggal: '2026-02-03',
    nama: 'Revisi Laporan',
    lokasiKerja: 'Kantor',
    status: 'PENDING',
    keterangan: 'Perlu perbaikan data'
  }
];

// ==============================|| STATUS BADGE ||============================== //

function StatusBadge({ value }) {
  let color = 'default';
  if (value === 'SELESAI') color = 'success';
  if (value === 'PROSES') color = 'warning';
  if (value === 'PENDING') color = 'error';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Badge variant="dot" color={color} />
      <Typography variant="body2" fontWeight={500}>
        {value}
      </Typography>
    </Box>
  );
}

StatusBadge.propTypes = {
  value: PropTypes.string.isRequired
};

// ==============================|| COLUMNS ||============================== //

const columns = [
  { field: 'id', headerName: 'No', width: 70, align: 'center', headerAlign: 'center' },
  { field: 'tanggal', headerName: 'Tanggal', width: 130 },
  { field: 'nama', headerName: 'Nama Aktivitas', flex: 1, minWidth: 220 },
  { field: 'lokasiKerja', headerName: 'Lokasi Kerja', width: 150 },
  {
    field: 'status',
    headerName: 'Status',
    width: 150,
    renderCell: (params) => <StatusBadge value={params.value} />
  },
  { field: 'keterangan', headerName: 'Keterangan', flex: 1, minWidth: 250 },
  {
    field: 'aksi',
    headerName: 'Aksi',
    width: 140,
    sortable: false,
    filterable: false,
    align: 'center',
    headerAlign: 'center',
    renderCell: () => (
      <Stack direction="row" spacing={0.5}>
        <IconButton size="small"><EyeOutlined /></IconButton>
        <IconButton size="small"><EditOutlined /></IconButton>
        <IconButton size="small" color="error"><DeleteOutlined /></IconButton>
      </Stack>
    )
  }
];

// ==============================|| PAGE ||============================== //

export default function AktivitasDataGrid() {
  const theme = useTheme();

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // FILTER LOGIC
  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchSearch =
        row.tanggal.toLowerCase().includes(search.toLowerCase()) ||
        row.nama.toLowerCase().includes(search.toLowerCase()) ||
        row.lokasiKerja.toLowerCase().includes(search.toLowerCase()) ||
        row.status.toLowerCase().includes(search.toLowerCase()) ||
        row.keterangan.toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        statusFilter === 'ALL' || row.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  return (
    <MainCard
      title="Daftar Aktivitas"
      content={false}
      secondary={
        <Stack direction="row" spacing={1} alignItems="center">
          {/* SEARCH */}
          <TextField
            size="small"
            placeholder="Cari aktivitas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlined />
                </InputAdornment>
              )
            }}
          />

          {/* FILTER STATUS */}
          <FormControl size="small">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="ALL">Semua Status</MenuItem>
              <MenuItem value="SELESAI">Selesai</MenuItem>
              <MenuItem value="PROSES">Proses</MenuItem>
              <MenuItem value="PENDING">Pending</MenuItem>
            </Select>
          </FormControl>

          {/* TAMBAH */}
          <Button size="small" variant="contained" startIcon={<PlusOutlined />}>
            Tambah
          </Button>

          {/* TRI DOT */}
          <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)}>
            <EllipsisOutlined />
          </IconButton>
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
          >
            <MenuItem>Export PDF</MenuItem>
            <MenuItem>Export Excel</MenuItem>
          </Menu>
        </Stack>
      }
    >
      <Paper sx={{ height: 480 }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
          sx={{
            border: 0,
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 700,
              fontSize: '0.875rem'
            },
            '& .MuiDataGrid-cell': {
              fontSize: '0.875rem'
            },
            '& .MuiDataGrid-row:hover': {
              backgroundColor: theme.palette.action.hover
            }
          }}
        />
      </Paper>
    </MainCard>
  );
}
