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
import UserTableRow from '../employee-table-row';
import UserTableHead from '../employee-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../employee-table-toolbar';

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
  const [superviserAdharImg, setSuperviserAdharImg] = useState({ value: '', err: '' });
  const [name, setName] = useState({ value: '', err: '' });
  const [role, setRole] = useState({ value: 'Supervisor', err: '' });
  const [mobile, setMobile] = useState({ value: '', err: '' });
  const [address, setAddress] = useState({ value: '', err: '' });
  const [password, setPassword] = useState({ value: '', err: '' });
  const [error, setError] = useState(false)
  const [errortext, setErrortext] = useState('');
  const [users, setUsers] = useState([]);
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
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setName({ value: '', err: '' });
    setSuperviserAdharImg({ value: '', err: '' });
    setAddress({ value: '', err: '' });
    setMobile({ value: '', err: '' });
    //  setRole({value:'',err:''});
    setPassword({ value: '', err: '' });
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
    // console.log(event.target.value)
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
    setSuperviserAdharImg({ value: e.currentTarget.files[0], err: '' })
  };
  const addEmployee = async () => {
    let data = {

      role: role.value,
      superviserName: name.value,
      // "superviserAdharImg":"http://localhost:7000/cdnurl/superviserAdharImg/superviserAdharImg-1715352982561.png",
      superviserAddress: address.value,
      password: password.value,
      superviserMobile: mobile.value
    }


    console.log(data)
    const id_token = localStorage.getItem('token')
    // let headers = {
    //   'x-auth-token': token,
    //   'Content-Type': 'application/json; charset=utf-8',
    // };

    if (superviserAdharImg.value !== '') {
      try {
        const form_data = new FormData();
        form_data.append('superviserAdharImg', superviserAdharImg.value);
        let img = await axios.post(`${API.baseUrl}/api/employee//images/superviserAdharImg`, form_data, {
          headers: {
            'content-type': 'multipart/form-data',
            'x-auth-token': id_token,
          },
        })

        console.log(img);
        let param = {
          ...data,
          superviserAdharImg: img.data,
        };
        console.log(param);
        let datas = await axios.post(`${API.baseUrl}/api/employee`, param, {
          headers: {
            'content-type': 'multipart/form-data',
            'x-auth-token': id_token,
          },
        });

        console.log(datas);
        setName({ value: '', err: '' });
        setSuperviserAdharImg({ value: '', err: '' });
        setAddress({ value: '', err: '' });
        setMobile({ value: '', err: '' });
        setRole({ value: '', err: '' });
        setPassword({ value: '', err: '' });
        handleClose();
        // alert("Employee Add Successfully")
        showSnackbar("Employee added successfully", 'success');
        getEmployeeList();
      } catch (error) {
        // alert(error.response.data.errors[0].msg)
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');
      }

    } else {
      try {
        let datas = await axios.post(`${API.baseUrl}/api/employee`, data, {
          headers: {
            'content-type': 'application/json',
            'x-auth-token': id_token,
          },
        })
        console.log(datas)
        setName({ value: '', err: '' });
        setSuperviserAdharImg({ value: '', err: '' });
        setAddress({ value: '', err: '' });
        setMobile({ value: '', err: '' });
        setRole({ value: '', err: '' });
        setPassword({ value: '', err: '' });
        handleClose();
        // alert("Employee Add Successfully")
        showSnackbar("Employee added successfully", 'success');
        getEmployeeList();
      } catch (error) {
        // alert(error.response.data.errors[0].msg)
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');
      }

    }
  }
  const onSubmit = () => {

    if (name.value === '') {
      setName({ err: 'Please enter Name' })
    }
    else if (superviserAdharImg.value === '') {
      setSuperviserAdharImg({ err: 'Please upload Adhar card' })
    }
    else if (address.value === '') {
      setAddress({ err: 'Please enter Address' })
    }
    else if (mobile.value === '') {
      setMobile({ err: 'Please enter Mobile No.' })
    }
    else if (role.value === '') {
      setRole({ err: "Please enter Role" })
    }
    else if (password.value === '') {
      setPassword({ err: 'Please enter Password' })
    } else {
      addEmployee()
    }
  };

  const getEmployeeList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/employee`, {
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
    getEmployeeList();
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
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Add Employee
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="Name"
                value={name.value}
                onChange={(e) => setName({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {name.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{name.err}</div>
              )}
              <TextField
                size='small'
                type='file'
                id="standard-basic"
                label="Adhar"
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
              {superviserAdharImg.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{superviserAdharImg.err}</div>
              )}
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>
            <Grid item xs={6}>

              <TextField
                size='small'
                id="standard-basic"
                label="Mobile"
                value={mobile.value}
                inputProps={{ maxLength: 10, minLength: 10 }}
                onChange={(e) => setMobile({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {mobile.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{mobile.err}</div>
              )}
              {/* {error ? <FormHelperText>'plese req loadingPoint</FormHelperText>:''} */}
              <TextField
                size='small'
                id="standard-basic"
                label="Address"
                value={address.value}
                onChange={(e) => setAddress({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {address.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{address.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>

              <TextField
                size='small'
                id="standard-basic"
                label="Role"
                value={role.value}
                onChange={(e) => setRole({ value: e.target.value })}
                disabled={true}
                style={{ marginTop: 10, width: '250px' }}
              />
              {role.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{role.err}</div>
              )}

            </Grid>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="Password"
                value={password.value}
                onChange={(e) => setPassword({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {password.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{password.err}</div>
              )}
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
        {/* <Typography variant="h4">Employees</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpen}>
          New Employee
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
                  { id: 'superviserName', label: 'Name' },
                  { id: 'superviserMobile', label: 'Mobile' },
                  { id: 'superviserAddress', label: 'Address' },
                  { id: 'role', label: 'Role', align: 'center' },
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
                      superviserName={row.superviserName}
                      superviserMobile={row.superviserMobile}
                      superviserAddress={row.superviserAddress}
                      role={row.role}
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

