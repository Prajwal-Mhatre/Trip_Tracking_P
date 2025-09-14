import React, { useEffect, useState } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import moment from 'moment';
import { DateRangePicker } from 'materialui-daterange-picker';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

import TableNoData from '../table-no-data';
import UserTableRow from '../fuel-table-row';
import UserTableHead from '../fuel-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../fuel-table-toolbar';

import { emptyRows, applyFilter, getComparator } from '../utils';
import axios from 'axios';
import API from "../../../utils/apilink.json";
import { Alert, Box, Button, Grid, InputLabel, MenuItem, Modal, Select, Snackbar, TextField } from '@mui/material';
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

const typeList = [
  {
    id: 1,
    name: 'Petrol'
  },
  {
    id: 2,
    name: 'CNG'
  },
  {
    id: 3,
    name: 'Disel'
  },
]

export default function UserPage() {
  const [users, setUsers] = useState([]);
  const [sDate, setSdate] = useState('');
  const [eDate, setEdate] = useState('')
  const [vehicle, setVehicle] = useState({ value: '', err: '' })
  const [vehicleList, setVehicleList] = useState([])
  const [type, setType] = useState({ value: '', err: '' })
  const [driverName, setDriverName] = useState({ value: '', err: '' })
  const [rate, setRate] = useState({ value: '', err: '' })
  const [quantity, setQuantity] = useState({ value: '', err: '' })
  const totalAmt = { value: rate.value * quantity.value, err: '' }
  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity
  console.log(users)

  const [page, setPage] = useState(0);

  const [order, setOrder] = useState('asc');

  const [selected, setSelected] = useState([]);

  const [orderBy, setOrderBy] = useState('name');

  const [filterName, setFilterName] = useState('');

  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(!open);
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

  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
    setTimeout(() => {
      setOpenSnackbar(false);  // close Snackbar after 3 seconds
    }, 3000);
  };
  const handleDate = async (range) => {
    console.log(range)
    let stDt = moment(range.startDate).format('YYYY-MM-DD');
    let endDt = moment(range.endDate).format('YYYY-MM-DD');
    setSdate(stDt)
    setEdate(endDt)

    let obj = {
      startDate: stDt,
      endDate: endDt,
    };
    let headers = {
      // 'x-auth-token': token,
      'Content-Type': 'application/json; charset=utf-8',
    };
    console.log(obj)
    let data = await axios.post(`${API.baseUrl}/api/fuel/byPeriod`, obj, headers);
    // console.log(data);
    setUsers(data.data)
    setOpen(false)
  }

  const addFuel = async () => {
    try {

      const id_token = localStorage.getItem('token')
      const adminId = localStorage.getItem("userId")
      const data = {

        adminUser: adminId,
        vehicle: vehicle.value,
        type: type.value,
        driverName: driverName.value,
        rate: rate.value,
        quantity: quantity.value,
        totalAmt: totalAmt.value,
        fuelFilledBy: 'AdminUser'
      }
      console.log(data)
      let datas = await axios.post(`${API.baseUrl}/api/fuel`, data, {
        headers: {
          'content-type': 'application/json',
          'x-auth-token': id_token,
        },
      });
      console.log('data', datas);
      setVehicle({ value: '', err: '' });
      setType({ value: '', err: '' });
      setRate({ value: '', err: '' });
      setQuantity({ value: '', err: '' });
      setDriverName({ value: '', err: '' });
      setVehicleList([]);
      handleClose();
      // alert("Trip Add Successfully")
      showSnackbar("Fuel added successfully", 'success');
      getFuelList();

    } catch (error) {
      // console.log(error);
      // alert(error)
      showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
    }
  }
  const onSubmit = () => {
    if (vehicle.value === '') {
      setVehicle({ err: 'Please Select Vehicle' })
    }
    else if (type.value === '') {
      setType({ err: 'Please Select Type' })
    }
    else if (rate.value === '') {
      setRate({ err: 'Please enter Rate' })
    }
    else if (driverName.value === '') {
      setDriverName({ err: 'Please enter Driver Name' })
    }
    else if (quantity.value === '') {
      setQuantity({ err: 'Please enter Quantity' })
    }
    else {
      addFuel()
    }
  }
  const getFuelList = () => {
    axios.get(`${API.baseUrl}/api/fuel`)
      .then((d) => {
        setUsers(d.data)
      })
  }
  const getVehicleList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/vehicle`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        setVehicleList(d.data)
      })
  }
  useEffect(() => {
    getFuelList();
    getVehicleList();
  }, [])

  return (
    <Container style={{ padding: 2 }}>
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
        // onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Add Trip
          </Typography>
          <Grid container spacing={2}>

            <Grid item xs={6}>

              <InputLabel id="demo-simple-select-label">Vehicle Number</InputLabel>
              <Select
                size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={vehicle}
                label="Vehicle"
                onChange={(e) => {
                  setVehicle({ value: e.target.value })

                }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={1} key={1}>ten</MenuItem> */}
                {vehicleList.map((role) => (
                  <MenuItem value={role.id} key={role.id}>{role.vehicleNumber}</MenuItem>

                ))}
              </Select>
              {vehicle.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{vehicle.err}</div>
              )}

              <InputLabel id="demo-simple-select-label">Rate</InputLabel>
              <TextField
                size='small'
                id="standard-basic"
                label="Rate"
                value={rate.value}
                onChange={(e) => setRate({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {rate.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{rate.err}</div>
              )}
            </Grid>
            <Grid item sx={6}>
              <InputLabel id="demo-simple-select-label">Type </InputLabel>
              <Select
                size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={type}
                label="Type"
                onChange={(e) => {
                  setType({ value: e.target.value })
                }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={1} key={1}>ten</MenuItem> */}
                {typeList.map((role) => (
                  <MenuItem value={role.name} key={role.id}>{role.name}</MenuItem>

                ))}
              </Select>
              {type.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{type.err}</div>
              )}
              <InputLabel id="demo-simple-select-label">Quantity</InputLabel>
              <TextField
                size='small'
                id="standard-basic"
                label="Quantity"
                value={quantity.value}
                onChange={(e) => setQuantity({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {quantity.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{quantity.err}</div>
              )}

            </Grid>
            <Grid item sx={6}>

              <InputLabel id="demo-simple-select-label">Driver Name</InputLabel>
              <TextField
                size='small'
                id="standard-basic"
                label="Driver Name"
                value={driverName.value}
                onChange={(e) => setDriverName({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {driverName.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{driverName.err}</div>
              )}


            </Grid>
            <Grid item sx={6}>


              <InputLabel id="demo-simple-select-label">Total Amount</InputLabel>
              <TextField
                size='small'
                id="standard-basic"
                label="Total Amount"
                value={totalAmt.value}
                disabled
                // onChange={(e) => settotalAmt({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {totalAmt.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{totalAmt.err}</div>
              )}

            </Grid>
            <Grid item xs={6}>
              <Grid item xs={6}>
                <Button variant="contained" color="success"
                  onClick={onSubmit}>
                  Submit
                </Button>
              </Grid>
            </Grid>
            <Grid item xs={6}>
              <Button variant="outlined" color="error" onClick={handleClose} style={{ marginLeft: '200px' }}>
                Cancel
              </Button>
            </Grid>

          </Grid>

        </Box>
      </Modal>
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
        {/* <Typography variant="h4">Fuels</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpen}>
          New Fuel
        </Button>
      </Stack>


      <Card>

        <UserTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
          handleOpen={handleOpen}
          sDate={sDate}
          eDate={eDate}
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
                  // { id: 'supervisor', label: 'Supervisor' },
                  { id: 'driverName', label: 'Driver Name' },
                  { id: 'type', label: 'Fuel Type' },
                  { id: 'rate', label: 'Rate' },
                  { id: 'quantity', label: 'Quantity' },
                  { id: 'totalAmt', label: 'Toatl Amount' },
                  { id: 'createdAt', label: 'Date' },
                  // { id: '_id' },
                ]}
              />
              <TableBody>
                {dataFiltered
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => (
                    <UserTableRow
                      key={row._id}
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

