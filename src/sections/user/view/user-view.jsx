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
import UserTableRow from '../user-table-row';
import UserTableHead from '../user-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../user-table-toolbar';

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
  const [firstName, setFirstname] = useState({ value: '', err: '' });
  const [lastName, setLastname] = useState({ value: '', err: '' });
  const [email, setEmail] = useState({ value: '', err: '' });
  const [mobile, setMobile] = useState({ value: '', err: '' });
  const [password, setPassword] = useState({ value: '', err: '' });
  const [error, setError] = useState(false)
  const [errortext, setErrortext] = useState('');
  const [users, setUsers] = useState([]);
  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity
  // console.log(users)
  const pattern = new RegExp(/^\d{1,10}$/);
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
    setFirstname({ value: '', err: '' });
    setLastname({ value: '', err: '' });
    setEmail({ value: '', err: '' });
    setMobile({ value: '', err: '' });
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
    setFilterName(event.target.value);
  };

  const dataFiltered = applyFilter({
    inputData: users,
    comparator: getComparator(order, orderBy),
    filterName,
  });

  const notFound = !dataFiltered.length && !!filterName;
  console.log(error)

  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
    setTimeout(() => {
      setOpenSnackbar(false);  // close Snackbar after 3 seconds
    }, 3000);
  };

  const addUser = async () => {
    let data = {
      firstName: firstName.value,
      // logo: logo,
      lastName: lastName.value,
      email: email.value,
      password: password.value,
      phone: mobile.value
    }

    console.log(data)
    let id_token = localStorage.getItem('token')
    try {
      let datas = await axios.post(`${API.baseUrl}/api/adminUser`, data, {
        headers: {
          'content-type': 'application/json',
          'x-auth-token': id_token,
        },
      })
      console.log(datas)
      setFirstname({ value: '', err: '' });
      setLastname({ value: '', err: '' });
      setEmail({ value: '', err: '' });
      setMobile({ value: '', err: '' });
      setPassword({ value: '', err: '' });
      handleClose();
      showSnackbar("Admin added successfully", 'success');
      //  alert("Admin Add Successfully");
      getUserList();
    } catch (error) {
      showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
      //  alert(error.response.data.errors[0].msg)
    }

  }

  const onSubmit = () => {


    if (firstName.value === '') {
      setFirstname({ err: 'Please enter First Name' })
    }
    else if (lastName.value === '') {
      setLastname({ err: 'Please enter Last Name' })
    }
    else if (email.value === '') {
      setEmail({ err: 'Please enter Email' })
    }
    else if (mobile.value === '') {
      setMobile({ err: 'Please enter Mobile No.' })
    }
    else if (error) {
      setMobile({ err: 'Please enter valid Mobile No.' })
    }
    else if (password.value === '') {
      setPassword({ err: 'Please enter Password' })
    } else {
      addUser()
    }
  };

  const getUserList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/adminUser`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    }
    )
      .then((d) => {
        setUsers(d.data)
      })
  }
  useEffect(() => {
    getUserList();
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
            Add Admin User
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="First Name"
                value={firstName.value}
                onChange={(e) => setFirstname({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
                required={true}
              />
              {firstName.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{firstName.err}</div>
              )}
              <TextField
                size='small'
                id="standard-basic"
                label="Last Name"
                value={lastName.value}
                required={true}
                onChange={(e) => setLastname({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {lastName.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{lastName.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="Email"
                type='email'
                value={email.value}
                required={true}
                onChange={(e) => setEmail({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {email.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{email.err}</div>
              )}
              <TextField
                size='small'
                id="standard-basic"
                label="Password"
                value={password.value}
                required={true}
                onChange={(e) => setPassword({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {password.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{password.err}</div>
              )}
            </Grid>
            <Grid item xs={8}>
              <TextField
                size='small'
                id="standard-basic"
                label="Mobile Number"
                type="number"
                // inputProps={{ max: 10, min:10}}
                value={mobile.value}
                required={true}
                onChange={(e) => {
                  setMobile({ value: e.target.value })
                  if (!pattern.test(e.target.value))
                    setError(true);
                  else setError(false);
                }
                }
                style={{ marginTop: 10, width: '250px' }}
              />
              {mobile.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{mobile.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>
              <Grid item xs={6}>
                <Button variant="contained" color="success" onClick={onSubmit}>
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
        {/* <Typography variant="h4">Users</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpen}>
          New User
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
                  { id: 'firstName', label: 'Name' },
                  { id: 'email', label: 'Email' },
                  { id: 'phone', label: 'phone' },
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
                      firstName={row.firstName}
                      email={row.email}
                      phone={row.phone}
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

