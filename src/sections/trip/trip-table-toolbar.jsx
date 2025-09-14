import PropTypes from 'prop-types';

import Tooltip from '@mui/material/Tooltip';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
// import { DateRangePicker, DateRange } from "mui-daterange-picker";

import Iconify from 'src/components/iconify';
import { Button, Chip } from '@mui/material';

// ----------------------------------------------------------------------

export default function UserTableToolbar({ numSelected, filterName, onFilterName,users}) {

  return (
    <Toolbar
      sx={{
        height: 30,
        display: 'flex',
        justifyContent: 'space-between',
        p: (theme) => theme.spacing(0, 1, 0, 3),
        ...(numSelected > 0 && {
          color: 'primary.main',
          bgcolor: 'primary.lighter',
        }),
      }}
    >
      {numSelected > 0 ? (
        <Typography component="div" variant="subtitle1">
          {numSelected} selected
        </Typography>
      ) : (
        <>
         <OutlinedInput
          value={filterName}
          onChange={onFilterName}
          placeholder="Search Trpis..."
          size='small'
          startAdornment={
            <InputAdornment position="start">
              <Iconify
                icon="eva:search-fill"
                sx={{ color: 'text.disabled', width: 20, height: 20 }}
              />
            </InputAdornment>
          }
        />
        <Chip label={`Total Trip : ${users?.length}`} color="primary" variant="outlined" />
        {/* <Button onClick={handleOpen}>Select Date</Button>
       { sDate !== "" ? `from ${sDate} to ${eDate}` :` ` } {} */}
        {/* <Button>Reset</Button> */}
       
        </>
       
      )}

      {/* {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton>
            <Iconify icon="eva:trash-2-fill" />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <IconButton>
            <Iconify icon="ic:round-filter-list" />
          </IconButton>
        </Tooltip>
        //  <Button onClick={ ()=>location.reload()}>Reset</Button>
      )} */}
    </Toolbar>
  );
}

UserTableToolbar.propTypes = {
  numSelected: PropTypes.number,
  filterName: PropTypes.string,
  onFilterName: PropTypes.func,
};
