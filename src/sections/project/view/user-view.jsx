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
// import { DatePicker } from '@mui/lab';
// import { baseUrl} from '../../../config';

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
  const [logo, setLogo] = useState({ value: '', err: '' });
  const [name, setName] = useState({ value: '', err: '' });
  const [loadingp, setLoadingp] = useState({ value: '', err: '' });
  const [unloadingp, setUnloadingp] = useState({ value: '', err: '' });
  const [gst, setGst] = useState({ value: '', err: '' });
  const [shippadd, setShippadd] = useState({ value: '', err: '' });
  const [billadd, setBilladd] = useState({ value: '', err: '' });
  const [workorderno, setWorkorderNO] = useState({ value: '', err: '' });
  const [workorderdate, setWorkorderdate] = useState({ value: '', err: '' });
  const [error, setError] = useState(false)
  const [errortext, setErrortext] = useState('');
  const [users, setUsers] = useState([]);
  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
    const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
    const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity
    // console.log(users)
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
    setName({ value: '', err: '' })
    setLogo({ value: '', err: '' });
    setLoadingp({ value: '', err: '' });
    setUnloadingp({ value: '', err: '' });
    setGst({ value: '', err: '' });
    setShippadd({ value: '', err: '' });
    setBilladd({ value: '', err: '' });
    setWorkorderNO({ value: '', err: '' });
    setWorkorderdate({ value: '', err: '' });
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
    setLogo({ value: e.currentTarget.files[0], err: '' })
  };

  const addProject = async () => {
    let data = {
      name: name.value,
      // logo: logo,
      loadingPoint: loadingp.value,
      unloadingPoint: unloadingp.value,
      gstNumber: gst.value,
      billAddress: billadd.value,
      shippingAddress: shippadd.value,
      workOrderNumber: workorderno.value,
      workOrderDate: new Date(workorderdate.value),
    }
    console.log(data)
   
    if (logo.value !== '') {
      const id_token = localStorage.getItem('token')
      try {
        const form_data = new FormData();
        form_data.append('logo', logo.value);
        let img = await axios.post(`${API.baseUrl}/api/project/projectlogo`, form_data,{
          headers: {
            'content-type': 'multipart/form-data',
            'x-auth-token': id_token,
          },
        })

        let param = {
          ...data,
          logo: img.data,
        };
        let datas = await axios.post(`${API.baseUrl}/api/project`, param,{
          headers: {
            'content-type': 'application/json',
            'x-auth-token': id_token,
          },
        });

        console.log(datas);
        setName('');
        setLogo('');
        setLoadingp('');
        setUnloadingp('');
        setGst('');
        setShippadd('');
        setBilladd('');
        setWorkorderNO('');
        setWorkorderdate('');
        handleClose();
        // alert("Project Add Successfully")
        showSnackbar("Project added successfully", 'success');
        getProjectList();
      } catch (error) {
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
        // alert(error.response.data.errors[0].msg)
      }

    } else {
      try {
        let datas = await axios.post(`${API.baseUrl}/api/project`, data, headers)
        console.log(datas)
        setName('');
        setLogo('');
        setLoadingp('');
        setUnloadingp('');
        setGst('');
        setShippadd('');
        setBilladd('');
        setWorkorderNO('');
        setWorkorderdate('');
        handleClose();
        // alert("Project Add Successfully");
        showSnackbar("Project added successfully", 'success');
        getProjectList();
      } catch (error) {
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
        // alert(error.response.data.errors[0].msg)
      }
    }
  }

  const onSubmit = () => {
    if (name.value === '') {
      setName({ err: 'Please enter Name' })
    }
    else if (logo.value === '') {
      setLogo({ err: 'Please upload logo' })
    }
    else if (loadingp.value === '') {
      setLoadingp({ err: 'Please enter loading point' })
    }
    else if (unloadingp.value === '') {
      setUnloadingp({ err: 'Please enter unloading point' })
    }
    else if (gst.value === '') {
      setGst({ err: 'Please GSTN' })
    }
    else if (shippadd.value === '') {
      setShippadd({ err: 'Please enter shipping address' })
    }
    else if (billadd.value === '') {
      setBilladd({ err: 'Please enter billing address' })
    }
    else if (workorderno.value === '') {
      setWorkorderNO({ err: 'Please enter work order no.' })
    }
    else if (workorderdate.value === '') {
      setWorkorderdate({ err: 'Please enter work order date' })
    } else {
      addProject();
    }

  };

  const getProjectList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/project`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        setUsers(d.data)
      })
  }
  useEffect(() => {
    getProjectList();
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
            Add Project
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                size='small'
                type='file'
                id="standard-basic"
                label="Logo"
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
              {logo.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{logo.err}</div>
              )}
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

              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="Loading Point"
                value={loadingp.value}
                onChange={(e) => setLoadingp({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {loadingp.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{loadingp.err}</div>
              )}
              {/* {error ? <FormHelperText>'plese req loadingPoint</FormHelperText>:''} */}
              <TextField
                size='small'
                id="standard-basic"
                label="Unloading Point"
                value={unloadingp.value}
                onChange={(e) => setUnloadingp({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {unloadingp.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{unloadingp.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="GST Number"
                value={gst.value}
                onChange={(e) => setGst({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {gst.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{gst.err}</div>
              )}
              <TextField
                size='small'
                id="standard-basic"
                label="Bill Address"
                value={billadd.value}
                onChange={(e) => setBilladd({ value: e.target.value })}
                multiline
                style={{ marginTop: 10, width: '250px' }}
              />
              {billadd.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{billadd.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="Shipping Address"
                value={shippadd.value}
                onChange={(e) => setShippadd({ value: e.target.value })}
                multiline
                style={{ marginTop: 10, width: '250px' }}
              />
              {shippadd.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{shippadd.err}</div>
              )}
              <TextField
                size='small'
                id="standard-basic"
                label="Work Order Number"
                value={workorderno.value}
                onChange={(e) => setWorkorderNO({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {workorderno.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{workorderno.err}</div>
              )}
            </Grid>
            <Grid item xs={8}>
              {/* <DatePicker
            label="Controlled picker"
            value={value}
            onChange={(newValue) => setValue(newValue)}
          /> */}
              <TextField
                size='small'
                type='date'
                id="standard-basic"
                label="Work Order Date"
                InputLabelProps={{
                  shrink: true,
                }}
                value={workorderdate.value}
                onChange={(e) => setWorkorderdate({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {workorderdate.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{workorderdate.err}</div>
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
      <Stack direction="row" alignItems="center" justifyContent="space-between" style={{ marginBottom: 10 }}>
        {/* <Typography variant="h4">Projects</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpen}>
          New Project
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
                  { id: 'name', label: 'Name' },
                  { id: 'loadingPoint', label: 'loadingPoint' },
                  { id: 'unloadingPoint', label: 'unloadingPoint' },
                  { id: 'gstNumber', label: 'gstNumber', align: 'center' },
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
                      loadingPoint={row.loadingPoint}
                      unloadingPoint={row.unloadingPoint}
                      gstNumber={row.gstNumber}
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

