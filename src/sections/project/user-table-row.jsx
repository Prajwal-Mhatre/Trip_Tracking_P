import { useState } from 'react';
import PropTypes from 'prop-types';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';

import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import axios from 'axios';
import API from "../../utils/apilink.json";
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

export default function UserTableRow({
  selected,
  handleClick,
  _id,
  name,
  logo,
  loadingPoint,
  unloadingPoint,
  gstNumber,
  workOrderDate,
  is_active,
  data
}) {
  const [log, setLogo] = useState({ value: '', err: '' });
  const [names, setName] = useState({ value: data.name, err: '' });
  const [loadingp, setLoadingp] = useState({ value: data.loadingPoint, err: '' });
  const [unloadingp, setUnloadingp] = useState({ value: data.unloadingPoint, err: '' });
  const [gst, setGst] = useState({ value: data.gstNumber, err: '' });
  const [shippadd, setShippadd] = useState({ value: data.shippingAddress, err: '' });
  const [billadd, setBilladd] = useState({ value: data.billAddress, err: '' });
  const [workorderno, setWorkorderNO] = useState({ value: data.workOrderNumber, err: '' });
  const [workorderdate, setWorkorderdate] = useState({ value: workOrderDate, err: '' });
  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity
  const [open, setOpen] = useState(null);
  const [open1, setOpen1] = useState(false);

  const handleOpen = () => setOpen1(true);
  const handleClose = () => setOpen1(false);
  const handleOpenMenu = (event) => {
    setOpen(event.currentTarget);
  };
  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
    setTimeout(() => {
      setOpenSnackbar(false);  // close Snackbar after 3 seconds
    }, 3000);
  };
  const handleCloseMenu = () => {
    setOpen(false);
    // handleOpen()
  };
  const handleCloseMenu1 = async () => {

    let text = 'Are you Sure you Want To Delete the Project?';

    if (window.confirm(text) == true) {
      const id_token = localStorage.getItem('token')
      let dt = await axios.delete(`${API.baseUrl}/api/project/${data._id}`,{
        headers: {
          'content-type': 'Application/json',
          'x-auth-token': id_token,
        },
      });

      if (dt) {
        handleClose();
        showSnackbar("Project Deleted successfully", 'success');
        setTimeout(() => {
          location.reload();
        }, 2000)
      } else {
        showSnackbar("Failed to delete ", 'error');
        // alert(`Failed to delete project`);
      }
    } else {
      setOpen(false)
    }
  };
  const editProject = async () => {
    let data1 = {
      name: names.value,
      // logo: log,
      loadingPoint: loadingp.value,
      unloadingPoint: unloadingp.value,
      gstNumber: gst.value,
      billAddress: billadd.value,
      shippingAddress: shippadd.value,
      workOrderNumber: workorderno.value,
      workOrderDate: new Date(workorderdate.value),
    }
    console.log(data1)
    const id_token = localStorage.getItem('token')
   
    if (log.value !== '') {
      try {
        const form_data = new FormData();
        form_data.append('logo', log.value);
        let img = await axios.post(`${API.baseUrl}/api/project/projectlogo`, form_data,{
        headers: {
          'content-type': 'multipart/form-data',
          'x-auth-token': id_token,
        },
      })

        console.log(img);
        let param = {
          ...data1,
          logo: img.data,
        };
        console.log(param);

        let datas = await axios.put(`${API.baseUrl}/api/project/${data._id}`, param,{
        headers: {
          'content-type': 'multipart/form-data',
          'x-auth-token': id_token,
        },
      })
        console.log(datas);
        handleClose();
        handleCloseMenu()
        showSnackbar("Project Edit successfully", 'success');
        location.reload();
      } catch (error) {
        // alert(error.response.data.errors[0].msg)
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
      }
    } else {
      try {
        let datas = await axios.put(`${API.baseUrl}/api/project/${data._id}`, data1, {
          headers: {
            'content-type': 'multipart/form-data',
            'x-auth-token': id_token,
          },
        })
        console.log(datas);
        handleClose();
        handleCloseMenu()
        showSnackbar("Project Edit successfully", 'success');
        location.reload();
      } catch (error) {
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
        // alert(error.response.data.errors[0].msg)
      }
    }
  }
  const onSubmit = () => {
    if (names.value === '') {
      setName({ err: 'Please enter Name' })
    }
    // else if(logo.value === ''){
    //   setLogo({err:'Please upload logo'})
    // } 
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
      editProject();
    }
  };


  return (
    <>
      <Modal
        open={open1}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Project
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
                // value={log}
                onChange={(e) => {
                  setLogo({ value: e.currentTarget.files[0] })
                }}
                style={{ marginTop: 10, width: '250px', marginBottom: 10 }}
              />
              <img src={data?.logo} alt={''} width={200} height={100} />
              <TextField
                size='small'
                id="standard-basic"
                label="Name"
                value={names.value}
                onChange={(e) => setName({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {names.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{names.err}</div>
              )}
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
       <Snackbar
              // anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
              open={openSnackbar}
              autoHideDuration={3000}
              onClose={() => setOpenSnackbar(false)}
            >
              <Alert onClose={() => setOpenSnackbar(false)} severity={snackbarSeverity} variant="filled">
                {snackbarMessage}
              </Alert>
            </Snackbar>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        {/* <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={handleClick} />
        </TableCell> */}

        <TableCell component="th" scope="row" padding="none">
          <Stack direction="row" alignItems="center" spacing={2} style={{ margin: 10 }}>
            <Avatar alt={name} src={data.logo} />
            <Typography variant="subtitle2" noWrap>
              {names.value}
            </Typography>
          </Stack>
        </TableCell>

        <TableCell>{unloadingp.value}</TableCell>

        <TableCell>{loadingp.value}</TableCell>

        <TableCell align="center">{gst.value}</TableCell>

        <TableCell>
          <Label color={(is_active === false && 'error') || 'success'}>{is_active ? 'Active' : 'Deactive'}</Label>
        </TableCell>

        <TableCell align="right">
          <IconButton onClick={handleOpenMenu}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      <Popover
        open={!!open}
        anchorEl={open}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: { width: 140 },
        }}
      >
        <MenuItem onClick={handleOpen}>
          <Iconify icon="eva:edit-fill" sx={{ mr: 2 }} />
          Edit
        </MenuItem>

        <MenuItem onClick={handleCloseMenu1} sx={{ color: 'error.main' }}>
          <Iconify icon="eva:trash-2-outline" sx={{ mr: 2 }} />
          Delete
        </MenuItem>
      </Popover>
    </>
  );
}

UserTableRow.propTypes = {
  // avatarUrl,
  // company: PropTypes.any,
  handleClick: PropTypes.func,
  // isVerified: PropTypes.any,
  // name: PropTypes.any,
  // role: PropTypes.any,
  selected: PropTypes.any,
  // status: PropTypes.string,
  _id: PropTypes.any,
  name: PropTypes.any,
  logo: PropTypes.any,
  loadingPoint: PropTypes.any,
  unloadingPoint: PropTypes.any,
  gstNumber: PropTypes.any,
  billAddress: PropTypes.any,
  shippingAddress: PropTypes.any,
  workOrderNumber: PropTypes.any,
  workOrderDate: PropTypes.any,
  is_active: PropTypes.any,
  data: PropTypes.any
};
