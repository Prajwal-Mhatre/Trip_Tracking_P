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
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
// import { users } from 'src/_mock/user';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

import TableNoData from '../table-no-data';
import UserTableRow from '../vehicle-table-row';
import UserTableHead from '../vehicle-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../vehicle-table-toolbar';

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


const VehType = [
  {
    id: 1,
    name: 'tempo'
  },
  {
    id: 2,
    name: 'truck'
  },
]

export default function UserPage() {
  const [vendor, setVendor] = useState({ value: '', err: '' });
  const [vendorlist, setVendorlist] = useState([])
  const [vname, setVname] = useState({ value: '', err: '' });
  const [vtype, setVtype] = useState({ value: '', err: '' });
  const [vnumber, setVnumber] = useState({ value: '', err: '' });
  const [vpaper, setVpaper] = useState({ value: '', err: '' });
  // const [error,setError] = useState(false)
  // const [errortext,setErrortext] = useState('');
  const [users, setUsers] = useState([]);
  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity
  // console.log(users)
  const [page, setPage] = useState(0);

  const [order, setOrder] = useState('asc');

  const [selected, setSelected] = useState([]);

  const [orderBy, setOrderBy] = useState('name');

  const [filterName, setFilterName] = useState('');

  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setVendor('');
    setVname('');
    setVnumber('');
    setVtype('');
    setVpaper('');
  }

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
  const fileUploadInputChange = (e) => {
    console.log(e.currentTarget.files[0])
    setVpaper({ value: e.currentTarget.files[0], err: '' })
  };
  const addVehicle = async () => {
    let data = {
      vendorName: vendor.value,
      vehicleName: vname.value,
      vehicleType: vtype.value,
      vehicleNumber: vnumber.value,
      // vehiclepaper:vpaper,
    }

    console.log(data)
    const token = localStorage.getItem('token')
    let headers = {
      'x-auth-token': token,
      'Content-Type': 'multipart/form-data',
    };
    if (vpaper.value !== '') {
      console.log(vpaper.value);

      try {
        const form_data = new FormData();
        form_data.append('vehiclepaper', vpaper.value);
        let img = await axios.post(`${API.baseUrl}/api/vehicle/vehiclepaper`, form_data, { headers })
        // console.log(img);

        let param = {
          ...data,
          vehiclepaper: img.data,
        };
        let datas = await axios.post(`${API.baseUrl}/api/vehicle`, param, { headers });

        console.log(datas);
        setVendor('');
        setVname('');
        setVnumber('');
        setVtype('');
        setVpaper('');
        handleClose();
        // alert("Vehicle Add Successfully");
        showSnackbar("Vehicle added successfully", 'success');
        getVehicleList();
      } catch (error) {
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message

        // alert(error.response.data.errors[0].msg)
      }

    } else {
      try {
        let datas = await axios.post(`${API.baseUrl}/api/vehicle`, data, { headers })
        console.log(datas)
        setVendor('');
        setVname('');
        setVnumber('');
        setVtype('');
        setVpaper('');
        handleClose();
        //  alert("Vehicle Add Successfully");
        showSnackbar("Vehicle added successfully", 'success');
        getVehicleList();
      } catch (error) {
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message

        // alert(error.response.data.errors[0].msg)
      }
    }
  }
  const onSubmit = () => {
    if (vendor.value === '') {
      setVendor({ err: "Please select vendor" })
    }
    else if (vtype.value === '') {
      setVtype({ err: 'Please select vehicle type' })
    }
    else if (vname.value === '') {
      setVname({ err: 'Please enter Vehicle Name' })
    }
    else if (vpaper.value === '') {
      setVpaper({ err: 'Please upload paper' })
    }
   
    else if (vnumber.value === '') {
      setVnumber({ err: 'Please enter vehicle number' })
    } else {
      addVehicle()
    }
  };

  const getVeendorList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/vendor`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        setVendorlist(d.data)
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
        console.log(d.data)
        setUsers(d.data)
      })
  }
  console.log(vendorlist)
  useEffect(() => {
    getVeendorList();
    getVehicleList();
  }, [])

    // Updated Regex for format: MH-12-AB-1234
    const vehicleRegex = /^[A-Z]{2}-\d{2}-[A-Z]{1,2}-\d{4}$/;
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
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Add Vehicle
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <InputLabel id="demo-simple-select-label">Vendor Name</InputLabel>
              <Select
                size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={vendor}
                label="Vendor"
                onChange={(e) => {
                  setVendor({ value: e.target.value })
                }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={1} key={1}>ten</MenuItem> */}
                {vendorlist.map((role) => (
                  <MenuItem value={role.id} key={role.id}>{role.companyName}</MenuItem>

                ))}
              </Select>
              {vendor.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{vendor.err}</div>
              )}
              <TextField
                size='small'
                id="standard-basic"
                label="Vehicle Name"
                value={vname.value}
                onChange={(e) => setVname({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {vname.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{vname.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>
              <InputLabel id="demo-simple-select-label">Vehicle Type</InputLabel>
              <Select
                size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={vendor}
                label="Vehicle Type"
                onChange={(e) => { setVtype({ value: e.target.value }) }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={1} key={1}>ten</MenuItem> */}
                {VehType.map((role) => (
                  <MenuItem value={role.name} key={role.id}>{role.name}</MenuItem>

                ))}
              </Select>
              {vtype.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{vtype.err}</div>
              )}
              <TextField
                size='small'
                id="standard-basic"
                label="Vehicle Number"
                value={vnumber.value}
                onChange={(e) =>{ 
                  const input = e.target.value.toUpperCase(); 
                  setVnumber({ value: input })
                  if (!vehicleRegex.test(input)) {
                    setVnumber({ err:"Invalid format. Use MH-12-AB-1234"});
                  }
                }}
                style={{ marginTop: 10, width: '250px' }}
              />
              {vnumber.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{vnumber.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>

              <TextField
                size='small'
                type='file'
                id="standard-basic"
                label="Vehicle Paper"
                InputLabelProps={{
                  shrink: true,
                }}
                // value={logo}
                onChange={(e) => {
                  // setLogo(e.currentTarget.files[0])
                  fileUploadInputChange(e)
                }}
                style={{ marginTop: 10, width: '250px' }}
              />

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
      <Stack direction="row" alignItems="center" justifyContent="space-between" style={{ marginBottom: 10 }}>
        {/* <Typography variant="h4">Vehicles</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpen}>
          New Vehicle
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
                  { id: 'vendorName.companyName', label: 'Vendor Name' },
                  { id: 'vehicleName', label: 'Vehicle Name' },
                  { id: 'vehicleType', label: 'Vehicle Type' },
                  { id: 'vehicleNumber', label: 'vehicle Number' },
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
                      vendorName={row.vendorName}
                      vehicleName={row.vehicleName}
                      vehicleType={row.vehicleType}
                      vehicleNumber={row.vehicleNumber}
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

