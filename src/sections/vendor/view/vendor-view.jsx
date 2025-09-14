import React, { useEffect, useState } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';

// import { users } from 'src/_mock/user';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

import TableNoData from '../table-no-data';
import UserTableRow from '../vendor-table-row';
import UserTableHead from '../vendor-table-head';
import TableEmptyRows from '../table-empty-rows';
import UserTableToolbar from '../vendor-table-toolbar';

import { emptyRows, applyFilter, getComparator } from '../utils';
import axios from 'axios';
import API from "../../../utils/apilink.json";
import { InputLabel, MenuItem, Paper, Select, TableCell, TableHead, TableRow } from '@mui/material';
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

export default function UserPage() {
  const [cname,setCname] = useState({value:'',err:''});
  const [gst,setGst] = useState({value:'',err:''});
  const [address,setAddress] = useState({value:'',err:''});
  const [oname,setOname] = useState({value:'',err:''});
  const [oemail,setOemail] = useState({value:'',err:''});
  const [ophone,setOphone] = useState({value:'',err:''});
  const [project, setProject] = useState({ value: '', err: '' })
  const [projectList, setProjectList] = useState([])
  const [materialList, setMaterialList] = useState([])
  const [selectematerialList, setSelectedMaterialList] = useState([])
  const [mname,setMname] = useState({ value: '', err: '' })
  const [munit,setMunit] = useState({ value: '', err: '' })
  const [mprice,setMprice]  = useState({ value: '', err: '' })
  // const [error,setError] = useState(false)
  // const [errortext,setErrortext] = useState('');
  const [users,setUsers] = useState([]);
  const navigate  = useNavigate()
  console.log(users)

  const [page, setPage] = useState(0);

  const [order, setOrder] = useState('asc');

  const [selected, setSelected] = useState([]);

  const [orderBy, setOrderBy] = useState('name');

  const [filterName, setFilterName] = useState('');

  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  const handleClose = () =>{
    setOpen(false);
    setCname({value:'',err:''});
    setAddress({value:'',err:''});
    setGst({value:'',err:''});
    setOname({value:'',err:''});
    setOemail({value:'',err:''});
    setOphone({value:'',err:''})
  } 
const addVendors = ()=>{
  navigate('/add-vendorForm');
}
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

  const addVendor = async()=>{
    let data = {
      companyName: cname.value,
      OwnerName: oname.value,
      OwnerEmail: oemail.value,
      OwnerMobile: ophone.value,
      gstNumber:gst.value,
      companyAddress:address.value
    }

  console.log(data)
  let headers = {
    // 'x-auth-token': token,
    'Content-Type': 'application/json; charset=utf-8',
  };
  
   try {
      let datas = await axios.post(`${API.baseUrl}/api/vendor`,data,headers)
  console.log(datas)
      setCname({value:'',err:''});
      setAddress({value:'',err:''});
      setGst({value:'',err:''});
      setOname({value:'',err:''});
      setOemail({value:'',err:''});
      setOphone({value:'',err:''})
      handleClose();
      alert("Vendor Add Successfully");
      getVeendorList();
    } catch (error) {
      alert(error.response.data.errors[0].msg)
    }
  }

  const onSubmit = async() => {
    if(cname.value === ''){
      setCname({err:'Please enter Company Name'})
    }
    else if(address.value === ''){
      setAddress({err:'Please enter Address'})
    }
    else if(gst.value === ''){
      setGst({err:'Please enter GSTN'})
    }
    else if(oname.value === ''){
      setOname({err:'Please enter Owner Name'})
    }
    else if(oemail.value === ''){
      setOemail({err:'Please enter Owner Email'})
    }
    else if(ophone.value === ''){
      setOphone({err:'Please enter Owner Mobile'})
    }else{
        addVendor()
      }
  };

  const getVeendorList = ()=>{
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/vendor`,{
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
    .then((d)=>{
      console.log(d.data)
      setUsers(d.data)
    })
  }
  const getProjectList = ()=>{
    const id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/project`,{
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
    .then((d)=>{
      setProjectList(d.data)
    })
  }

  const getMaterialList = ()=>{
    let id_token = localStorage.getItem('token')
    axios.get(`${API.baseUrl}/api/material`,{
      headers: {
        'content-type': 'application/json',
        'x-auth-token': id_token,
      },
    })
    .then((d)=>{
      console.log(d.data)
      setMaterialList(d.data)
    })
  }
  useEffect(()=>{
    getVeendorList();
    getProjectList();
    getMaterialList();
  },[])
  const addMaterial = ()=>{
    const mobj = {
      name:mname.value,
      unit:munit.value,
      price:mprice.value
    }
    setSelectedMaterialList([...selectematerialList,mobj])
    console.log(mobj);
    
  }
  console.log(selectematerialList,'sel');
  
  return (
    <Container style={{padding:2}}>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
        <Typography id="modal-modal-title" variant="h6" component="h2">
            Add Vendor
          </Typography>
        <Grid container spacing={2}>
        <Grid item xs={6}>
         <TextField
          size='small'
          id="standard-basic"
          label="Company Name"
          value={cname.value}
          onChange={(e)=>setCname({value:e.target.value})}
          style={{marginTop:10, width:'250px'}}
          
        />
        {cname.err && (
                <div style={{color:'red',textAlign:'start'}}>{cname.err}</div>
              )}
         <TextField
          size='small'
          id="standard-basic"
          label="GST Number"
          value={gst.value}
          onChange={(e)=>setGst({value:e.target.value})}
          style={{marginTop:10, width:'250px'}}
        />
        {gst.err && (
                <div style={{color:'red',textAlign:'start'}}>{gst.err}</div>
              )}
        </Grid>
        <Grid item xs={6}>
       
         <TextField
         size='small'
          id="standard-basic"
          label="Company Address"
          value={address.value}
          onChange={(e)=>setAddress({value:e.target.value})}
          multiline
          style={{marginTop:10, width:'250px'}}
        />
        {address.err && (
                <div style={{color:'red',textAlign:'start'}}>{address.err}</div>
              )}
         <TextField
         size='small'
          id="standard-basic"
          label="Owner Name"
          value={oname.value}
          onChange={(e)=>setOname({value:e.target.value})}
          style={{marginTop:10, width:'250px'}}
        />
        {oname.err && (
                <div style={{color:'red',textAlign:'start'}}>{oname.err}</div>
              )}
        </Grid>
        <Grid item xs={6}>
 
         <TextField
         size='small'
          id="standard-basic"
          label="Owner Email"
          value={oemail.value}
          onChange={(e)=>setOemail({value:e.target.value})}
          style={{marginTop:10, width:'250px'}}
        />
        {oemail.err && (
                <div style={{color:'red',textAlign:'start'}}>{oemail.err}</div>
              )}
         
        </Grid>
        <Grid item xs={6}>
        <TextField
          size='small'
          id="standard-basic"
          label="Owner Mobile"
          value={ophone.value}
          inputProps={{ maxLength: 10, minLength:10}}
          onChange={(e)=>setOphone({value:e.target.value})}
          style={{marginTop:10, width:'250px'}}
        />
        {ophone.err && (
                <div style={{color:'red',textAlign:'start'}}>{ophone.err}</div>
              )}
        </Grid>
        <Grid item xs={12}>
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
        </Grid>
        
        <Grid item xs={12}>
        <InputLabel id="demo-simple-select-label">Material Name</InputLabel>
              <Select
              size='small'
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                // value={project}
                label="Project"
                onChange={(e) => {
                  console.log({ value: e.target.value })
                  setMname({ value: e.target.value.name })
                  setMunit({ value: e.target.value.unit })
               }}
                style={{ marginTop: 10, width: '250px' }}
              >
                {/* <MenuItem value={1} key={1}>ten</MenuItem> */}
                {materialList.map((role) => (
                  <MenuItem value={role} key={role.id}>{role.name}</MenuItem>

                ))}
              </Select>
             
              <TextField
          size='small'
          id="standard-basic"
          label="Price"
          value={mprice.value}
          inputProps={{ maxLength: 10, minLength:10}}
          onChange={(e)=>setMprice({value:e.target.value})}
          style={{margin:10,  width:'250px'}}
        />
        {mprice.err && (
                <div style={{color:'red',textAlign:'start'}}>{ophone.err}</div>
              )}
              <button onClick={()=>addMaterial()}>
          Add
        </button> 
        </Grid>
        <Grid item xs={12}>
        <TableContainer component={Paper}>
      <Table sx={{ minWidth: 450 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell align="center">Material</TableCell>
            <TableCell align="center">Unit</TableCell>
            <TableCell align="center">Price</TableCell>
            <TableCell align="center">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {selectematerialList.map((row) => (
            <TableRow
              key={1}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align='center'>
                {row.name}
              </TableCell>
              <TableCell align='center'>
                {row.unit}
              </TableCell>
              <TableCell align="center">{row.price}</TableCell>
              <TableCell align="center"><button>remove</button></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
        </Grid>
        <Grid item xs={10}>
        <Button variant="contained" color="success" onClick={onSubmit}>
          Submit
        </Button> 
        </Grid>
        <Grid item xs={2}>
        <Button variant="outlined" color="error" onClick={handleClose} style={{marginLeft:'25px'}}>
          Cancel
        </Button>
        </Grid>
        </Grid>

        </Box>
      </Modal>
      <Stack direction="row" alignItems="center" justifyContent="space-between" style={{marginBottom:10}}>
        {/* <Typography variant="h4">Vendors</Typography> */}

        <Button variant="contained" color="inherit" startIcon={<Iconify icon="eva:plus-fill" />} onClick={addVendors}>
          New Vendor
        </Button>
      </Stack>

      <Card>
        <UserTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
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
                  { id: 'companyName', label: 'Company Name' },
                  { id: 'OwnerName', label: 'Owner Name' },
                  { id: 'OwnerEmail', label: 'Owner Email' },
                  { id: 'OwnerMobile', label: 'Owner Phone' },
                  { id: 'gstNumber', label: 'GSTN', align: 'center' },
                  { id: 'is_active', label: 'Status' },
                  // { id: '_id' },
                ]}
              />
              <TableBody>
                {dataFiltered
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => (
                    <UserTableRow
                      key={row._id}
                      companyName={row.companyName}
                      OwnerName={row.OwnerName}
                      OwnerEmail={row.OwnerEmail}
                      OwnerMobile={row.OwnerMobile}
                      gstNumber={row.gstNumber}
                      is_active={row.is_active}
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

