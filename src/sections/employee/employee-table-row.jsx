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
  // name,
  // avatarUrl,
  // company,
  // role,
  // isVerified,
  // status,
  handleClick,
  _id,
  // superviserName,
  // superviserAddress,
  // superviserAdharImg,
  // superviserMobile,
  // role,
  // password,
  is_active,
  data
}) {
  const [superviserAdharImg, setSuperviserAdharImg] = useState({ value: '', err: '' });
  const [name, setName] = useState({ value: data.superviserName, err: '' });
  const [role, setRole] = useState({ value: data.role, err: '' });
  const [mobile, setMobile] = useState({ value: data.superviserMobile, err: '' });
  const [address, setAddress] = useState({ value: data.superviserAddress, err: '' });
  const [password, setPassword] = useState({ value: data.password, err: '' });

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

    let text = 'Are you Sure you Want To Delete the Employee?';

    if (window.confirm(text) == true) {
      let id_token = localStorage.getItem('token')
      let dt = await axios.delete(`${API.baseUrl}/api/employee/${data._id}`, {
        headers: {
          'content-type': 'application/json',
          'x-auth-token': id_token,
        },
      });

      if (dt) {
        handleClose();
        // alert(`Employee Deleted`);
        showSnackbar("Employee Deleted successfully", 'success');
        location.reload();
      } else {
        // alert(`Failed to delete employee`);
        showSnackbar("Failed to delete employee", 'error');
      }
    } else {
      setOpen(false)
    }
  };
  const editEmployee = async () => {
    let data1 = {
      role: role.value,
      superviserName: name.value,
      // "superviserAdharImg":"http://localhost:7000/cdnurl/superviserAdharImg/superviserAdharImg-1715352982561.png",
      superviserAddress: address.value,
      password: password.value,
      superviserMobile: mobile.value
    }

    console.log(data1)
    console.log(superviserAdharImg.value)
    const id_token = localStorage.getItem('token')
    if (superviserAdharImg.value !== '') {
      try {
        const form_data = new FormData();
        form_data.append('superviserAdharImg', superviserAdharImg.value);
        let img = await axios.post(`${API.baseUrl}/api/employee/images/superviserAdharImg`, form_data, {
          headers: {
            'content-type': 'multipart/form-data',
            'x-auth-token': id_token,
          },
        })

        // console.log(img);
        let param = {
          ...data1,
          superviserAdharImg: img.data,
        };
        // console.log(param);

        let datas = await axios.put(`${API.baseUrl}/api/employee/${data._id}`, param, {
          headers: {
            'content-type': 'application/json',
            'x-auth-token': id_token,
          },
        })
        console.log(datas);
        handleClose();
        handleCloseMenu()
        //  alert("Employee Edit Successfully")
        showSnackbar("Employee Edit successfully", 'success');
        //  location.reload();   
      } catch (error) {
        // alert(error.response.data.errors[0].msg)
        showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');
      }
    } else {
      try {
        let datas = await axios.put(`${API.baseUrl}/api/employee/${data._id}`, data1, {
          headers: {
            'content-type': 'application/json',
            'x-auth-token': id_token,
          },
        })
        console.log(datas);
        handleClose();
        handleCloseMenu()
        showSnackbar("Employee Edit successfully", 'success');
        // alert("Employee Edit Successfully")
        // location.reload(); 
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
    // else if(superviserAdharImg.value === ''){
    //   setSuperviserAdharImg({err:'Please upload Adhar card'})
    // } 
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
    }
    else {
      editEmployee()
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
            Edit Employee
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                size='small'
                id="standard-basic"
                label="Name"
                value={name.value}
                onChange={(e) => setName({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px', marginBottom: 10 }}
              />
              {name.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{name.err}</div>
              )}
              <img src={data?.superviserAdharImg} alt={''} width={200} height={100} />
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
                  setSuperviserAdharImg({ value: e.currentTarget.files[0] })
                }}
                style={{ marginTop: 10, width: '250px' }}
              />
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

        <TableCell>{data.superviserName}</TableCell>

        <TableCell>{data.superviserMobile}</TableCell>

        <TableCell>{data.superviserAddress}</TableCell>

        <TableCell align="center">{role.value}</TableCell>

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
  handleClick: PropTypes.func,
  // isVerified: PropTypes.any,
  selected: PropTypes.any,
  // status: PropTypes.string,
  _id: PropTypes.any,
  superviserName: PropTypes.any,
  superviserAdharImg: PropTypes.any,
  superviserMobile: PropTypes.any,
  superviserAddress: PropTypes.any,
  password: PropTypes.any,
  role: PropTypes.any,
  is_active: PropTypes.any,
  data: PropTypes.any
};
