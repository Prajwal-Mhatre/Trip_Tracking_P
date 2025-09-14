import { useEffect, useState } from 'react';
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
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';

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
export default function UserTableRow({
  selected,
  // name,
  // avatarUrl,
  // company,
  // role,
  // isVerified,
  // status,
  handleClick,
  _id,
  vendorName,
  vehicleName,
  vehicleType,
  vehicleNumber,
  is_active,
  data
}) {
  const [vendor, setVendor] = useState({ value: data?.vendorName?.id, err: '' });
  const [vendorlist, setVendorlist] = useState([])
  const [vname, setVname] = useState({ value: data?.vehicleName, err: '' });
  const [vtype, setVtype] = useState({ value: data?.vehicleType, err: '' });
  const [vnumber, setVnumber] = useState({ value: data?.vehicleNumber, err: '' });
  const [vpaper, setVpaper] = useState({ value: '', err: '' });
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

    let text = 'Are you Sure you Want To Delete the Vehicle?';

    if (window.confirm(text) == true) {

      const id_token = localStorage.getItem('token')
      let dt = await axios.delete(`${API.baseUrl}/api/vehicle/${data._id}`, {
        headers: {
          'content-type': 'multipart/form-data',
          'x-auth-token': id_token,
        },
      });

      if (dt) {

        handleClose();
        showSnackbar("Vehicle Deleted successfully", 'success');
        setTimeout(() => {
          location.reload();
        }, 2000)
      } else {
        showSnackbar("Failed to delete ", 'error');
      }
    } else {
      setOpen(false)
    }
  };
  const editVehicle = async () => {
    let data1 = {
      vendorName: vendor.value,
      vehicleName: vname.value,
      vehicleType: vtype.value,
      vehicleNumber: vnumber.value,
      // vehiclepaper:vpaper,
    }
    console.log(data1)
    const id_token = localStorage.getItem('token')
    if (vpaper.value !== '') {
      try {
        const form_data = new FormData();
        form_data.append('vehiclepaper', vpaper.value);
        let img = await axios.post(`${API.baseUrl}/api/vehicle/vehiclepaper`, form_data, {
          headers: {
            'content-type': 'multipart/form-data',
            'x-auth-token': id_token,
          },
        })

        let param = {
          ...data1,
          vehiclepaper: img.data,
        };
        let datas = await axios.put(`${API.baseUrl}/api/vehicle/${data._id}`, param, {
          headers: {
            'content-type': 'multipart/form-data',
            'x-auth-token': id_token,
          },
        })
        console.log(datas);
        handleClose();
        handleCloseMenu()
        showSnackbar("Vehicle Edit successfully", 'success');
        location.reload();
      } catch (error) {
        // alert(error.response.data.errors[0].msg)
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
      }
    } else {
      try {
        let datas = await axios.put(`${API.baseUrl}/api/vehicle/${data._id}`, data1, {
          headers: {
            'content-type': 'application/json',
            'x-auth-token': id_token,
          },
        })
        console.log(datas);
        handleClose();
        handleCloseMenu()
        showSnackbar("Vehicle Edit successfully", 'success');
        location.reload();
      } catch (error) {
        // alert(error.response.data.errors[0].msg)
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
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
    else if (vnumber.value === '') {
      setVnumber({ err: 'Please enter vehicle number' })
    } else {
      editVehicle()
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

  useEffect(() => {
    getVeendorList();
  }, [])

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
            Edit Vehicle
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <InputLabel id="demo-simple-select-label">Vendor Name</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={vendor.value}
                //  value={vendor._id  ? vendor._id  : ''}
                label="Vendor"
                onChange={(e) => {
                  console.log(e.target.value)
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
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={vtype.value}
                label="Vehicle Type"
                onChange={(e) => { setVtype({ value: e.target.value }) }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={vendor} key={1}>ten</MenuItem> */}
                {VehType.map((role) => (
                  <MenuItem value={role.name} key={role.id}>{role.name}</MenuItem>

                ))}
              </Select>
              {vtype.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{vtype.err}</div>
              )}
              <TextField
                id="standard-basic"
                label="Vehicle Number"
                value={vnumber.value}
                onChange={(e) => setVnumber({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {vnumber.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{vnumber.err}</div>
              )}
            </Grid>
            <Grid item xs={6}>

              <TextField
                type='file'
                id="standard-basic"
                label="Vehicle Paper"
                InputLabelProps={{
                  shrink: true,
                }}
                // value={vpaper}
                onChange={(e) => {
                  console.log(e.currentTarget.files[0])
                  setVpaper({ value: e.currentTarget.files[0] })
                }}
                style={{ marginTop: 10, width: '250px' }}
              />
              <img src={data?.vehiclepaper} alt={''} width={200} height={100} />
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

        <TableCell> {data?.vendorName?.companyName}</TableCell>

        <TableCell>{vname.value}</TableCell>

        <TableCell>{vtype.value}</TableCell>
        <TableCell>{vnumber.value}</TableCell>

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
  vendorName: PropTypes.any,
  vehicleName: PropTypes.any,
  vehicleNumber: PropTypes.any,
  vehicleType: PropTypes.any,
  is_active: PropTypes.any,
  data: PropTypes.any
};
