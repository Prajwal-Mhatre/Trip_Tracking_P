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
import moment from 'moment';
import API from "../../utils/apilink.json";
import { Alert, InputLabel, Snackbar } from '@mui/material';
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
  // is_active,
  data
}) {
  const [name, setName] = useState(data?.name);
  const [unit, setUnit] = useState(data?.unit);

  const [reciept2Number, setReciept2Number] = useState({ value: '', err: '' })
  const [open, setOpen] = useState(null);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);

  const [openSnackbar, setOpenSnackbar] = useState(false); // state to control Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(''); // state for message in Snackbar
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // state for Snackbar severity

  const handleOpen = () => setOpen1(true);
  const handleClose = () => setOpen1(false);
  const handleOpeneedit = () => setOpen2(true);
  const handleCloseedit = () => setOpen2(false);

  const handleOpenMenu = (event) => {
    setOpen(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setOpen(null);
    // handleOpen()
    // console.log('hh',data)
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
    setTimeout(() => {
      setOpenSnackbar(false);  // close Snackbar after 3 seconds
    }, 3000);
  };
  const editTrip = async () => {
    try {
      const id_token = localStorage.getItem('token')
      const form_data = new FormData();
      form_data.append('tripCloseBy', 'AdminUser');
      form_data.append('reciept2Number', reciept2Number.value);
      let datas = await axios.put(`${API.baseUrl}/api/trip/${data._id}`, form_data, {
        headers: {
          'content-type': 'multipart/form-data',
          'x-auth-token': id_token,
        },
      });
      // console.log('data', datas);
      // alert("Trip Close Successfully")
      showSnackbar("Trip Close  successfully", 'success');
      handleCloseedit()
      setOpen(false)
      location.reload();
    }
    catch (error) {
      showSnackbar(error.response?.data?.errors[0]?.msg || 'Error occurred', 'error');  // Show error message
      // console.log(error?.response?.data?.errors[0]?.msg);
      // alert(error?.response?.data?.errors[0]?.msg)
    }
  }
  const onSubmit = async () => {
    if (reciept2Number.value === '') {
      setReciept2Number({ err: 'Please enter Reciept 2 Number' })
    }
    else {
      editTrip()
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
            View Trips Details
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <Typography variant="subtitle2" noWrap>
                Created By:-  {data?.tripCreatedBy}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Project:- {data?.project?.name}
              </Typography>
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>
            <Grid item xs={4}>
              <Typography variant="subtitle2" noWrap>
                Loading Point:-  {data?.project?.loadingPoint}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Unloading Point:-  {data?.project?.unloadingPoint}
              </Typography>
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>
            <Grid item xs={4}>
              <Typography variant="subtitle2" noWrap>
                Material:-  {data?.material[0]?.name}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Weight:- {data?.weight}{' '}{data?.material[0]?.unit}
              </Typography>
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>
            <Grid item xs={8}>
              <Typography variant="subtitle2" noWrap>
                Vehicle Number:-  {data?.vehicle?.vehicleNumber}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Trip Status:-  {data?.tripStatus}
              </Typography>

              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>
            <Grid item xs={4}>
              <Typography variant="subtitle2" noWrap>
                Reciept 1 Number:-  {data?.reciept1Number}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Driver Name:-   {data?.driverName}
              </Typography>
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>

            <Grid item xs={4}>
              Drvier Licencnce:-
              <Box
                component="img"
                alt={''}
                src={`${API.cdnUrl}/trip/${data?._id}/${data?.driverLicence}`}
                sx={{ width: 200, height: 100, borderRadius: 1.5, flexShrink: 0 }}
              />
              {/* Reciept NO1:-
         <Box
        component="img"
        alt={''}
        src={`${API.cdnUrl}/trip/${data?._id}/${data?.recieptPic1}`}
        sx={{ width: 200, height: 100, borderRadius: 1.5, flexShrink: 0 }}
      /> */}
            </Grid>
            <Grid item xs={8}>
              <Typography variant="subtitle2" noWrap>
                Trip Start Time:-  {data?.startDate}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Trip End Time:-  {data?.endDate}
              </Typography>
              {/* {error ? <FormHelperText>'plese req name</FormHelperText>:''} */}
            </Grid>
            {/* <Grid item xs={4}>  
     
      Reciept NO2:-
         <Box
        component="img"
        alt={''}
        src={`${API.cdnUrl}/trip/${data?._id}/${data?.recieptPic2}`}
        sx={{ width: 200, height: 100, borderRadius: 1.5, flexShrink: 0 }}
      />
        </Grid> */}

          </Grid>

        </Box>
      </Modal>
      <Modal
        open={open2}
        onClose={handleCloseedit}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Close Trip
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <InputLabel id="demo-simple-select-label">Reciept 2 Number</InputLabel>
              <TextField
                size='small'
                id="standard-basic"
                label="Reciept 2 Number"
                value={reciept2Number.value}
                onChange={(e) => setReciept2Number({ value: e.target.value })}
                style={{ marginTop: 10, width: '250px' }}
              />
              {reciept2Number.err && (
                <div style={{ color: 'red', textAlign: 'start' }}>{reciept2Number.err}</div>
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

        {/* <TableCell component="th" scope="row" padding="none">
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar alt={cname} src={data.logo} />
            <Typography variant="subtitle2" noWrap>
              {data?.supervisor?.superviserName}
            </Typography>
          </Stack>
          <TableCell> {data?.supervisor?.superviserName}</TableCell>
        </TableCell> */}
        <TableCell>{data?.project?.name}</TableCell>
        {/* <TableCell>{data?.loadingPoint}</TableCell>
        <TableCell>{data?.unloadingPoint}</TableCell> */}
        <TableCell>{data?.vehicle?.vendorName?.companyName}</TableCell>
        <TableCell>{data?.vehicle?.vehicleNumber}</TableCell>
        <TableCell>{data?.material[0]?.name}</TableCell>
        <TableCell>{moment(data?.startDate).format('YYYY-MM-DD')}</TableCell>
        {/* <TableCell>{moment(data?.startDate).add(330, 'minutes').format('YYYY-MM-DD hh:mm')}</TableCell> */}
        {/* <TableCell>{data?.recieptNumber}</TableCell>
        <TableCell>{data?.driverName}</TableCell> */}


        <TableCell>
          <Label color={(data?.tripStatus === 'Pending' && 'error') || 'success'}>{data?.tripStatus === 'Completed' ? 'Completed' : 'Pending'}</Label>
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
          View
        </MenuItem>
        {
          data?.tripStatus === 'Pending' &&
          <MenuItem onClick={handleOpeneedit}>
            <Iconify icon="eva:edit-fill" sx={{ mr: 2 }} />
            Close Trip
          </MenuItem>
        }


        {/* <MenuItem onClick={handleCloseMenu} sx={{ color: 'error.main' }}>
          <Iconify icon="eva:trash-2-outline" sx={{ mr: 2 }} />
          Delete
        </MenuItem> */}
      </Popover>
    </>
  );
}

UserTableRow.propTypes = {

  handleClick: PropTypes.func,
  selected: PropTypes.any,
  // status: PropTypes.string,
  _id: PropTypes.any,
  data: PropTypes.any
};
