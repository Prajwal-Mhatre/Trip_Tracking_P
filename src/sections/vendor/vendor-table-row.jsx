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
import { useNavigate } from 'react-router-dom';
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
  companyName,
  OwnerName,
  OwnerMobile,
  gstNumber,
  OwnerEmail,
  is_active,
  data
}) {
  const [cname,setCname] = useState({value:data.companyName,err:''});
  const [gst,setGst] = useState({value:data.gstNumber,err:''});
  const [address,setAddress] = useState({value:data.companyAddress,err:''});
  const [oname,setOname] = useState({value:data.OwnerName,err:''});
  const [oemail,setOemail] = useState({value:data.OwnerEmail,err:''});
  const [ophone,setOphone] = useState({value:data.OwnerMobile,err:''});
  const [open, setOpen] = useState(null);
  const [open1, setOpen1] = useState(false);
    const navigate = useNavigate();

  const handleOpen = () => setOpen1(true);
  const handleClose = () => setOpen1(false);
  const handleOpenMenu = (event) => {
    setOpen(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setOpen(null);
    handleOpen()
    console.log('hh',data)
  };
  const handleCloseMenu1 = async() => {
    
    let text = 'Are you Sure you Want To Delete the Vendor?';

    if (window.confirm(text) == true) {
      const id_token = localStorage.getItem('token')
       let dt = await axios.delete(`${API.baseUrl}/api/vendor/${data._id}`,{
        headers: {
          'content-type': 'Application/json',
          'x-auth-token': id_token,
        },
      });
   
      if (dt) {
        
        alert(`Vendor Deleted`);
        location.reload(); 
      } else {
        alert(`Failed to delete vendor`);
      }
    } else {
      setOpen(false)
    }
  };

 

  return (
    <>
         
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        {/* <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={handleClick} />
        </TableCell> */}

        
        <TableCell>
        {cname.value}
        </TableCell>

        <TableCell>{oname.value}</TableCell>

        <TableCell>{oemail.value}</TableCell>
        <TableCell>{ophone.value}</TableCell>
        <TableCell align="center">{gst.value}</TableCell>

        <TableCell>
          <Label color={(is_active === false && 'error') || 'success'}>{is_active ? 'Active':'Deactive'}</Label>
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
        <MenuItem onClick={()=>{
          // handleCloseMenu();
          navigate(`/add-vendorForm/${data?._id}`)}}>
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
  companyName: PropTypes.any,
  OwnerName: PropTypes.any,
  OwnerEmail: PropTypes.any,
  gstNumber: PropTypes.any,
  OwnerMobile: PropTypes.any,
  is_active: PropTypes.any,
  data: PropTypes.any
};
