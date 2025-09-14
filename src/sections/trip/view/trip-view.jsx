import React, { useEffect, useState } from 'react';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';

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
import UserTableRow from '../trip-table-row';
import UserTableHead from '../trip-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../trip-table-toolbar';


import { emptyRows, applyFilter, getComparator } from '../utils';
import axios from 'axios';
import API from "../../../utils/apilink.json";
import { Alert, Box, Button, Grid, InputLabel, MenuItem, Modal, Select, Snackbar, TextField } from '@mui/material';
import PostSort from 'src/sections/blog/post-sort';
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
  const [users, setUsers] = useState([]);
  const [sDate, setSdate] = useState('');
  const [eDate, setEdate] = useState('')
  // console.log(users)
  const [page, setPage] = useState(0);
  const [order, setOrder] = useState('asc');
  const [selected, setSelected] = useState([]);
  const [orderBy, setOrderBy] = useState('name');
  const [filterName, setFilterName] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(!open);
  const handleClose = () => setOpen(false);
  const [openDate, setOpenDate] = React.useState(false);
  const handleOpenDate = () => setOpenDate(!openDate);
  const handleCloseDate = () => setOpenDate(false);

  const [project, setProject] = useState({ value: '', err: '' })
  const [projectList, setProjectList] = useState([])
  const [vehicle, setVehicle] = useState({ value: '', err: '' })
  const [vehicleList, setVehicleList] = useState([])
  const [material, setMaterial] = useState({ value: '', err: '' })
  const [materialList, setMaterialList] = useState([])
  const [weight, setWeight] = useState({ value: '', err: '' })
  const [reciept1Number, setReciept1Number] = useState({ value: '', err: '' })
  const [driverName, setDriverName] = useState({ value: '', err: '' })
  const [driverLicence, setDriverLicence] = useState({ value: '', err: '' })

  const [vendorList, setVendorList] = useState([])

  const [filterStatus, setFilterStatus] = useState('');
  const [filterProject, setFilterProject] = useState('');
  const [filterVendor, setFilterVendor] = useState('');

  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity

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

    // let obj = {
    //   startDate: stDt,
    //   endDate: endDt,
    // };
    // let headers = {
    //   // 'x-auth-token': token,
    //   'Content-Type': 'application/json; charset=utf-8',
    // };
    // console.log(obj)
    // let data = await axios.post(`${API.baseUrl}/api/trip/byPeriod`, obj, headers);
    // // console.log(data);
    // setUsers(data.data)
    setOpen(false)
  }
  const getTripList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/trip`, {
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
  const getProjectList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/project`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        setProjectList(d.data)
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
        console.log(d.data, 'pp')
        setVehicleList(d.data)
      })
  }
  const getMaterialList = (vid) => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/vehicle/materialbyvehicle/${vid}`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        console.log(d.data)
        setMaterialList(d.data.materials)
      })
  }
  const getVeendorList = () => {
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/vendor`, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        setVendorList(d.data)
      })
  }

  const fileUploadInputChange = (e) => {
    console.log(e.currentTarget.files[0]);
    setDriverLicence({ value: e.currentTarget.files[0], err: '' })
  };

  const addTrip = async () => {
    try {
      console.log(driverLicence);

      const id_token = localStorage.getItem('token')
      const adminId = localStorage.getItem("userId")
      const form_data = new FormData();
      form_data.append('driverLicence', driverLicence.value);
      form_data.append('project', project.value);
      form_data.append('vehicle', vehicle.value);
      form_data.append('material[0][name]', materialList[0].name);
      form_data.append('weight', weight.value);
      form_data.append('reciept1Number', reciept1Number.value);
      form_data.append('tripStatus', 'pending');
      // form_data.append('startDate', new Date());
      form_data.append('driverName', driverName.value);
      form_data.append('adminUser', adminId);
      form_data.append('tripCreatedBy', 'AdminUser');
      form_data.append('material[0][unit]', materialList[0].unit);
      form_data.append('material[0][price]', materialList[0].price);
      // for (let pair of form_data.entries()) {
      //   console.log(`${pair[0]}: ${pair[1]}`);
      // }
      let datas = await axios.post(`${API.baseUrl}/api/trip`, form_data, {
        headers: {
          'content-type': 'multipart/form-data',
          'x-auth-token': id_token,
        },
      });
      console.log('data', datas);
      setProject({ value: '', err: '' });
      setVehicle({ value: '', err: '' });
      setMaterial({ value: '', err: '' });
      setWeight({ value: '', err: '' });
      setReciept1Number({ value: '', err: '' });
      setDriverName({ value: '', err: '' });
      setDriverLicence({ value: '', err: '' });
      setProjectList([]);
      setVehicleList([]);
      setMaterialList([])
      handleClose();
      // alert("Trip Add Successfully")
      showSnackbar("Trip added successfully", 'success');
      getTripList();

    } catch (error) {
      // console.log(error);
      // alert(error)
      showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
    }
  }
  const onSubmit = () => {
    if (project.value === '') {
      setProject({ err: 'Please Select Project' })
    }
    else if (vehicle.value === '') {
      setVehicle({ err: 'Please Select Vehicle' })
    }
    else if (material.value === '') {
      setMaterial({ err: 'Please Select Material' })
    }
    else if (weight.value === '') {
      setWeight({ err: 'Please enter Weight' })
    }
    else if (driverName.value === '') {
      setDriverName({ err: 'Please enter Driver Name' })
    }
    else if (reciept1Number.value === '') {
      setReciept1Number({ err: 'Please enter Reciept1 Number' })
    }
    else {
      addTrip()
    }
  }
  const customFilter = async () => {
    try {
      const id_token = localStorage.getItem('token')
      // let stDt = moment(range.startDate).format('YYYY-MM-DD');
      // let endDt = moment(range.endDate).format('YYYY-MM-DD');
      // setSdate(stDt)
      // setEdate(endDt)
      const payload = {
        "project": filterProject,
        "startDate": sDate,
        "endDate": eDate,
        "status": filterStatus,
        "vendorId": filterVendor
      }
      console.log(payload);
      let headers = {
        'x-auth-token': id_token,
        'Content-Type': 'application/json; charset=utf-8',
      };
      // console.log(obj)
      let data = await axios.post(`${API.baseUrl}/api/trip/byperiod`, payload, { headers });
      // console.log(data);
      setUsers(data.data)
    } catch (error) {
      showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
      // console.log(error?.response?.data?.errors[0]?.msg);
      // alert(error?.response?.data?.errors[0]?.msg)
    }

  }
  const downloadExcelData = () => {
    console.log(users);

    let patarr = [];
    let exportData = users.map((d, i) => {
      patarr.push({
        project: d?.project?.name
        //  patientName: d?.patient?.firstName + ' ' + d?.patient?.lastName,
        //  patientDob: moment(d?.patient?.dob).format('DD-MM-YYYY'),
        //  patientMobile: d?.patient?.phone,
        //  patientBloodGroup: d?.patient?.bloodGroup,
        //  patientGender: d?.patient?.gender,
        //  doctorName: `${d?.doctorData?.firstName} ${d?.doctorData?.lastName}`,
        //  doctorSpeciality: d?.doctorData?.speciality?.title,
        //  doctorExperience: d?.doctorData?.experience,
        //  DermaTestTotalAmt: d?.amount,
        //  dermaTestDate: moment(d?.appointmentDate).format('DD-MM-YYYY'),
      });
      return patarr;
    });

    console.log(exportData);
    console.log(patarr);
    const fileType =
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const fileExtension = '.xlsx';
    const ws = XLSX.utils.json_to_sheet(patarr);
    const wb = { Sheets: { data: ws }, SheetNames: ['data'] };
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, 'triplist' + fileExtension);
  }
  useEffect(() => {
    getTripList();
    getProjectList();
    getVehicleList();
    getVeendorList();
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
              <InputLabel id="demo-simple-select-label">Project Name</InputLabel>
              <Select
                size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={project}
                label="Project"
                onChange={(e) => {
                  setProject({ value: e.target.value })
                }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={1} key={1}>ten</MenuItem> */}
                {projectList.map((role) => (
                  <MenuItem value={role.id} key={role.id}>{role.name}</MenuItem>

                ))}
              </Select>
              {project.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{project.err}</div>
              )}
              <InputLabel id="demo-simple-select-label">Vehicle Name</InputLabel>
              <Select
                size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={vehicle}
                label="Vehicle"
                onChange={(e) => {
                  setVehicle({ value: e.target.value })
                  getMaterialList(e.target.value)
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

            </Grid>
            <Grid item xs={6}>
              <InputLabel id="demo-simple-select-label">Material Name/Unit</InputLabel>
              <Select
                size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={material}
                label="Material"
                onChange={(e) => {
                  setMaterial({ value: e.target.value })
                }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={1} key={1}>ten</MenuItem> */}
                {materialList.map((role) => (
                  <MenuItem value={role} key={role}>{`${role.name}/${role.unit}`}</MenuItem>

                ))}
              </Select>
              {material.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{material.err}</div>
              )}
              <InputLabel id="demo-simple-select-label">Weight</InputLabel>
              <TextField
                size='small'
                id="standard-basic"
                label="Weight"
                value={weight.value}
                onChange={(e) => setWeight({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {weight.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{weight.err}</div>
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
              <InputLabel id="demo-simple-select-label">Reciept Number</InputLabel>
              <TextField
                size='small'
                id="standard-basic"
                label="Reciept1 Number"
                value={reciept1Number.value}
                onChange={(e) => setReciept1Number({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {reciept1Number.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{reciept1Number.err}</div>
              )}

            </Grid>
            <Grid item sx={6} style={{ marginLeft: 20 }}>
              <InputLabel id="demo-simple-select-label">Driver Licence</InputLabel>
              <TextField
                size='small'
                type='file'
                id="standard-basic"
                label="Driver Licence"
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
              {driverLicence.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{driverLicence.err}</div>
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
        {/* <Typography variant="h4">Trips</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleOpen}>
          New Trip
        </Button>
      </Stack>
      <Stack direction="row" spacing={2} mb={2}>
        <Select
          value={filterProject}
          onChange={(e) => setFilterProject(e.target.value)}
          displayEmpty
          // fullWidth
          label="Project"
          size='small'
        >
          <MenuItem value="">All Projects</MenuItem>
          {projectList.map((role) => (
            <MenuItem value={role.id} key={role.id}>{role.name}</MenuItem>

          ))}
        </Select>

        <Select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          displayEmpty
          // fullWidth
          label="Status"

          size='small'>
          <MenuItem value="">All Statuses</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </Select>

        <Select
          value={filterVendor}
          onChange={(e) => setFilterVendor(e.target.value)}
          displayEmpty
          // fullWidth
          label="Vendor"
          size='small'
        >
          <MenuItem value="">All Vendors</MenuItem>
          {vendorList.map((role) => (
            <MenuItem value={role.id} key={role.id}>{role.companyName}</MenuItem>

          ))}
        </Select>

        <Button variant="contained" size='small' color="primary" onClick={handleOpenDate}>Select Date</Button>

        <Typography >{sDate !== "" ? `${sDate} to ${eDate}` : ` `}</Typography>
        <Button variant="contained" size='small' color="primary" onClick={customFilter}>
          Apply Filters
        </Button>
        <Button variant="contained" size='small' onClick={getTripList}>Reset</Button>
        <Button variant="contained" size='small' onClick={downloadExcelData}>Excel Download</Button>
      </Stack>


      <Card>
        <DateRangePicker
          open={openDate}
          toggle={handleOpenDate}
          onChange={(range) => handleDate(range)}
          style={{ width: '80%' }}
          maxDate={moment().format('YYYY-MM-DD')}

        />

        <UserTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
          users={users}
        // handleOpen={handleOpenDate}
        // sDate={sDate}
        // eDate={eDate}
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
                  { id: 'project', label: 'Project' },
                  // { id: 'loadingPoint', label: 'loadingPoint' },
                  // { id: 'unloadingPoint', label: 'unloadingPoint' },
                  { id: 'vendor', label: 'Vendor' },
                  { id: 'vehicle', label: 'Vehicle' },
                  { id: 'material', label: 'Material' },
                  { id: 'startDate', label: 'startDate' },
                  // { id: 'recieptNumber', label: 'recieptNumber' },
                  // { id: 'driverName', label: 'driverName' },
                  { id: 'tripStatus', label: 'Status' },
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

