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

  is_active,
  data
}) {
  const [firstName, setFirstname] = useState({ value: data.firstName, err: '' });
  const [lastName, setLastname] = useState({ value: data.lastName, err: '' });
  const [email, setEmail] = useState({ value: data.email, err: '' });
  const [mobile, setMobile] = useState({ value: data.phone, err: '' });
  const [password, setPassword] = useState({ value: data.password, err: '' });

  const [open, setOpen] = useState(null);
  const [open1, setOpen1] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity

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
    setOpen(null);
    // handleOpen()
    // console.log('hh',data)
  };

  const handleCloseMenu1 = async () => {

    let text = 'Are you Sure you Want To Delete the Admin User?';

    if (window.confirm(text) == true) {
      const id_token = localStorage.getItem('token')
      let dt = await axios.delete(`${API.baseUrl}/api/adminUser/${data._id}`, {
        headers: {
          'content-type': 'application/json',
          'x-auth-token': id_token,
        },
      });

      if (dt) {

        handleClose();
        showSnackbar("Admin Deleted successfully", 'success');
        setTimeout(() => {
          location.reload();
        }, 2000)
      } else {
        showSnackbar("Failed to delete ", 'error');
        // alert(`Failed to delete adminUser`);
      }
    } else {
      setOpen(false)
    }
  };

  const editUser = () => {
    let param = {
      firstName: firstName.value,
      // logo: logo,
      lastName: lastName.value,
      email: email.value,
      password: password.value,
      phone: mobile.value
    }

    console.log(data)
    const id_token = localStorage.getItem('token')
    axios.put(`${API.baseUrl}/api/adminUser/${data._id}`, param, {
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
      .then((d) => {
        console.log('d', d)
        handleClose();
        handleCloseMenu()
        showSnackbar("Admin User Edit successfully", 'success');
        location.reload();
      })
      .catch((er) => {
        showSnackbar(er.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message

        // console.log(er)
        // alert(er.response.data.errors[0].msg)
      })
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
    else {
      editUser()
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
            Edit Admin User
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

              />
              {firstName.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{firstName.err}</div>
              )}
              <TextField
                size='small'
                id="standard-basic"
                label="Last Name"
                value={lastName.value}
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
                value={email.value}
                onChange={(e) => setEmail({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {email.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{email.err}</div>
              )}
              {/* {error ? <FormHelperText>'plese req loadingPoint</FormHelperText>:''} */}
              {/* <TextField
          readonly ={true}
          id="standard-basic"
          label="Password"
          value={password.value}
          onChange={(e)=>setPassword(e.target.value)}
          style={{marginTop:10, width:'250px'}}
        /> */}
            </Grid>
            <Grid item xs={8}>
              <TextField
                size='small'
                id="standard-basic"
                label="Mobile Number"
                value={mobile.value}
                inputProps={{ maxLength: 10, minLength: 10 }}
                onChange={(e) => setMobile({ value: e.target.value })}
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
            <Avatar alt={data.firstName} src={data.logo} />
            <Typography variant="subtitle2" noWrap>
              {data.firstName}
            </Typography>
          </Stack>
        </TableCell>

        <TableCell>{data.email}</TableCell>

        <TableCell>{data.phone}</TableCell>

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
  firstName: PropTypes.any,
  email: PropTypes.any,
  phone: PropTypes.any,
  is_active: PropTypes.any,
  data: PropTypes.any
};
