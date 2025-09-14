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
  // name,
  // unit,
  is_active,
  data
}) {
  const [name, setName] = useState(data.name);
  const [unit, setUnit] = useState(data.unit);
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
    setOpen(false);
    // handleOpen()
  };
  const handleCloseMenu1 = async () => {

    let text = 'Are you Sure you Want To Delete the Material?';

    if (window.confirm(text) == true) {
      let id_token = localStorage.getItem('token')

      let dt = await axios.delete(`${API.baseUrl}/api/material/${data._id}`, {
        headers: {
          'content-type': 'application/json',
          'x-auth-token': id_token,
        },
      });

      if (dt) {
        // alert(`Material Deleted`);
        handleClose();
        showSnackbar("Material Deleted successfully", 'success');
        setTimeout(() => {
          location.reload();
        }, 2000)
        // location.reload();
      } else {
        showSnackbar("Failed to delete material", 'error');
        // alert(`Failed to delete material`);
      }
    } else {
      setOpen(false)
    }
  };
  const onSubmit = async () => {
    let data1 = {
      name: name,
      unit: unit
    }
    try {
      let id_token = localStorage.getItem('token')
      let datas = await axios.put(`${API.baseUrl}/api/material/${data._id}`, data1, {
        headers: {
          'content-type': 'application/json',
          'x-auth-token': id_token,
        },
      })
      console.log(datas);
      handleClose();
      handleCloseMenu()
      // alert("Material Edit Successfully")
      showSnackbar("Material Edit successfully", 'success');
      // location.reload();
    } catch (error) {
      // alert(error.response.data.errors[0].msg)
      showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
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
            Edit Material
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField

                id="standard-basic"
                label="material Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ marginTop: 10, width: '250px' }}

              />
              <TextField

                id="standard-basic"
                label="Unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                style={{ marginTop: 10, width: '250px' }}
              />
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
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

        <TableCell>{name}</TableCell>

        <TableCell>{unit}</TableCell>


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
  selected: PropTypes.any,
  // status: PropTypes.string,
  _id: PropTypes.any,
  name: PropTypes.any,
  unit: PropTypes.any,
  data: PropTypes.any
};
