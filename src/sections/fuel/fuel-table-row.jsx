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
  const [open, setOpen] = useState(null);
  const [open1, setOpen1] = useState(false);

  const handleOpen = () => setOpen1(true);
  const handleClose = () => setOpen1(false);
  const handleOpenMenu = (event) => {
    setOpen(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setOpen(null);
    handleOpen()
    console.log('hh', data)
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
            View Fuels Details
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              {/* <Typography variant="subtitle2" noWrap>
            Supervisor:-  {data?.superviser?.superviserName}
            </Typography> */}
              <Typography variant="subtitle2" noWrap>
                Driver Name:- {data?.driverName}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Date:-  {moment(data?.createdAt).add(330, 'minutes').format('YYYY-MM-DD hh:mm')}
              </Typography>

            </Grid>
            <Grid item xs={4}>
              <Typography variant="subtitle2" noWrap>
                Fuel Type:-  {data?.type}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Quantity:-  {data?.quantity}
              </Typography>

            </Grid>
            <Grid item xs={4}>
              <Typography variant="subtitle2" noWrap>
                Rate:-  {data?.rate}
              </Typography>
              <Typography variant="subtitle2" noWrap>
                Toatl Amount:- {data?.totalAmt}
              </Typography>
            </Grid>
            {/* <Grid item xs={4}>
        Speedometer Image:-
        </Grid>
        <Grid item xs={8}>  
        <Box
        component="img"
        alt={''}
        src={data?.speedoImg}
        sx={{ width: 400, height: 250, borderRadius: 1.5, flexShrink: 0 }}
      />
        </Grid> */}
          </Grid>

        </Box>
      </Modal>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        {/* <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={handleClick} />
        </TableCell> */}


        {/* <TableCell> {data?.superviser?.superviserName}</TableCell> */}

        <TableCell>{data?.driverName}</TableCell>
        <TableCell>{data?.type}</TableCell>
        <TableCell>{data?.rate}</TableCell>
        <TableCell>{data?.quantity}</TableCell>
        <TableCell>{data?.totalAmt}</TableCell>
        <TableCell>{moment(data?.createdAt).add(330, 'minutes').format('YYYY-MM-DD')}</TableCell>



        {/* <TableCell>
          <Label color={(data?.tripStatus === 'Pending' && 'error') || 'success'}>{data?.tripStatus === 'Completed' ? 'Completed':'Pending'}</Label>
        </TableCell> */}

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
        <MenuItem onClick={handleCloseMenu}>
          <Iconify icon="eva:edit-fill" sx={{ mr: 2 }} />
          View
        </MenuItem>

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
