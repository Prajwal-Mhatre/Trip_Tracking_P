import React, { useEffect, useState } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';

// import { users } from 'src/_mock/user';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

import TableNoData from '../table-no-data';
import UserTableRow from '../material-table-row';
import UserTableHead from '../material-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../material-table-toolbar';

import { emptyRows, applyFilter, getComparator } from '../utils';
import axios from 'axios';
import API from "../../../utils/apilink.json";
import { Alert, Snackbar } from '@mui/material';
// ----------------------------------------------------------------------

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '50%',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function UserPage() {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('');
  // const [error,setError] = useState(false)
  // const [errortext,setErrortext] = useState('');
  const [users, setUsers] = useState([]);
  // console.log(users)
  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity


  const [page, setPage] = useState(0);

  const [order, setOrder] = useState('asc');

  const [selected, setSelected] = useState([]);

  const [orderBy, setOrderBy] = useState('name');

  const [filterName, setFilterName] = useState('');

  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSort = (event, id) => {
    const isAsc = orderBy === id && order === 'asc';
    if (id !== '') {
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(id);
    }
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = users?.map((n) => n.name);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, name) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, name);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }
    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const handleFilterByName = (event) => {
    setPage(0);
    console.log(event.target.value)
    setFilterName(event.target.value);
  };

  const dataFiltered = applyFilter({
    inputData: users,
    comparator: getComparator(order, orderBy),
    filterName,
  });

  const notFound = !dataFiltered.length && !!filterName;
  // To show success message in Snackbar
  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
    setTimeout(() => {
      setOpenSnackbar(false);  // close Snackbar after 3 seconds
    }, 3000);
  };

  const onSubmit = async () => {
    let data = {
      name: name,
      unit: unit
    }

    console.log(data)

    try {
      let id_token = localStorage.getItem('token')
      let datas = await axios.post(`${API.baseUrl}/api/material`, data, {
        headers: {
          'content-type': 'application/json',
          'x-auth-token': id_token,
        },
      })
      console.log(datas)
      setName();
      setUnit();
      handleClose();
      // alert("Material Add Successfully");
      showSnackbar("Material added successfully", 'success');
      getMaterialList();
    } catch (error) {
      // alert(error.response.data.errors[0].msg)
      showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
    }
  };

  const getMaterialList = () => {
    let id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/material`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        console.log(d.data)
        setUsers(d.data)
      })
  }
  useEffect(() => {
    getMaterialList();
  }, [])
  return (
    <Container style={{ padding: 2 }}>
      {/* Snackbar for success or error message */}
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert onClose={() => setOpenSnackbar(false)} severity={snackbarSeverity} variant="filled">
          {snackbarMessage}
        </Alert>
      </Snackbar>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Add Material
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField

                id="standard-basic"
                label="material Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ marginTop: 10, width: '250px' }}

              />
              <TextField

                id="standard-basic"
                label="Unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                style={{ marginTop: 10, width: '250px' }}
              />
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>

            <Grid item xs={10}>
              <Button variant="contained" color="success" onClick={onSubmit}>
                Submit
              </Button>
            </Grid>
            <Grid item xs={2}>
              <Button variant="outlined" color="error" onClick={handleClose} style={{ marginLeft: '25px' }}>
                Cancel
              </Button>
            </Grid>
          </Grid>

        </Box>
      </Modal>
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
        {/* <Typography variant="h4">Materails</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpen}>
          New Material
        </Button>
      </Stack>

      <Card>
        <UserTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
        />

        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <UserTableHead
                order={order}
                orderBy={orderBy}
                rowCount={users.length}
                numSelected={selected.length}
                onRequestSort={handleSort}
                onSelectAllClick={handleSelectAllClick}
                headLabel={[
                  { id: 'name', label: 'Material Name' },
                  { id: 'unit', label: 'Unit' },
                  { id: 'is_active', label: 'Status' },
                  // { id: '_id' },
                ]}
              />
              <TableBody>
                {dataFiltered
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => (
                    <UserTableRow
                      key={row._id}
                      name={row.name}
                      unit={row.unit}
                      is_active={row.is_active}
                      // isVerified={row.isVerified}
                      selected={selected.indexOf(row.name) !== -1}
                      handleClick={(event) => handleClick(event, row.name)}
                      data={row}
                    />
                  ))}

                <TableEmptyRows
                  height={77}
                  emptyRows={emptyRows(page, rowsPerPage, users.length)}
                />

                {notFound && <TableNoData query={filterName} />}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          page={page}
          component="div"
          count={users.length}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </Container>
  );
}

