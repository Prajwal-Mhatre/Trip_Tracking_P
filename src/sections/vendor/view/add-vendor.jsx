import React, { useEffect, useState } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { posts } from 'src/_mock/blog';

import Iconify from 'src/components/iconify';



// import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
// import Button from '@mui/material/Button';
// import Container from '@mui/material/Container';
import TableBody from '@mui/material/TableBody';
// import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
// import Grid from '@mui/material/Grid';

// import { users } from 'src/_mock/user';

// import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';

// import TableNoData from '../table-no-data';
// import UserTableRow from '../vendor-table-row';
// import UserTableHead from '../vendor-table-head';
// import TableEmptyRows from '../table-empty-rows';
// import UserTableToolbar from '../vendor-table-toolbar';

// import { emptyRows, applyFilter, getComparator } from '../../../utils';
import axios from 'axios';
import API from "../../../utils/apilink.json";
import { InputLabel, MenuItem, Paper, Select, TableCell, TableHead, TableRow } from '@mui/material';
import { useNavigate, useParams } from "react-router-dom";


export default function addVendorForm() {
    const [cname, setCname] = useState({ value: '', err: '' });
    const [gst, setGst] = useState({ value: '', err: '' });
    const [address, setAddress] = useState({ value: '', err: '' });
    const [oname, setOname] = useState({ value: '', err: '' });
    const [oemail, setOemail] = useState({ value: '', err: '' });
    const [ophone, setOphone] = useState({ value: '', err: '' });
    const [project, setProject] = useState({ value: '', err: '' })
    const [projectList, setProjectList] = useState([])
    const [materialList, setMaterialList] = useState([])
    const [selectedmaterialList, setSelectedMaterialList] = useState([])
    const [mname, setMname] = useState({ value: '', err: '' })
    const [munit, setMunit] = useState({ value: '', err: '' })
    const [mprice, setMprice] = useState({ value: '', err: '' })
    // const [error,setError] = useState(false)
    // const [errortext,setErrortext] = useState('');
    const [users, setUsers] = useState([]);
    


    const { id } = useParams(); // Get the ID from the URL for edit mode
    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    }
    const addVendor = async () => {
        let data = {
            companyName: cname.value,
            OwnerName: oname.value,
            OwnerEmail: oemail.value,
            OwnerMobile: ophone.value,
            gstNumber: gst.value,
            companyAddress: address.value,
            project: project.value,
            materials: selectedmaterialList,
        }

        console.log(data)
        try {
            const token = localStorage.getItem("token");
            await axios.post(`${API.baseUrl}/api/vendor`, data, {
                headers: {
                    "Content-Type": "application/json",
                    "x-auth-token": token,
                },
            });
            alert("Vendor added successfully!");
            navigate(-1);
        } catch (error) {
            alert(error.response.data.errors[0].msg);
        }
    }

    const updateVendor = async () => {
        const data = {
            companyName: cname.value,
            OwnerName: oname.value,
            OwnerEmail: oemail.value,
            OwnerMobile: ophone.value,
            gstNumber: gst.value,
            companyAddress: address.value,
            project: project.value,
            materials: selectedmaterialList,
        };

        try {
            const token = localStorage.getItem("token");
            await axios.put(`${API.baseUrl}/api/vendor/${id}`, data, {
                headers: {
                    "Content-Type": "application/json",
                    "x-auth-token": token,
                },
            });
            alert("Vendor updated successfully!");
            navigate(-1);
        } catch (error) {
            alert(error.response.data.errors[0].msg);
        }
    };

    const onSubmit = () => {
        // Validate form
        if (!cname.value) setCname({ ...cname, err: "Please enter Company Name" });
        else if (!address.value) setAddress({ ...address, err: "Please enter Address" });
        else if (!gst.value) setGst({ ...gst, err: "Please enter GSTN" });
        else if (!oname.value) setOname({ ...oname, err: "Please enter Owner Name" });
        else if (!oemail.value) setOemail({ ...oemail, err: "Please enter Owner Email" });
        else if (!ophone.value) setOphone({ ...ophone, err: "Please enter Owner Mobile" });
        else {
            if (id) updateVendor();
            else addVendor();
        }
    };
    // const onSubmit = async() => {
    //   if(cname.value === ''){
    //     setCname({err:'Please enter Company Name'})
    //   }
    //   else if(address.value === ''){
    //     setAddress({err:'Please enter Address'})
    //   }
    //   else if(gst.value === ''){
    //     setGst({err:'Please enter GSTN'})
    //   }
    //   else if(oname.value === ''){
    //     setOname({err:'Please enter Owner Name'})
    //   }
    //   else if(oemail.value === ''){
    //     setOemail({err:'Please enter Owner Email'})
    //   }
    //   else if(ophone.value === ''){
    //     setOphone({err:'Please enter Owner Mobile'})
    //   }else{
    //       addVendor()
    //     }
    // };

    // const getVeendorList = ()=>{
    //   const id_token = localStorage.getItem('token')
    //   axios.get(`${API.baseUrl}/api/vendor`,{
    //     headers: {
    //       'content-type': 'application/json',
    //       'x-auth-token': id_token,
    //     },
    //   })
    //   .then((d)=>{
    //     console.log(d.data)
    //     setUsers(d.data)
    //   })
    // }
    const getProjectList = () => {
        const id_token = localStorage.getItem('token')
        axios.get(`${API.baseUrl}/api/project`, {
            headers: {
                'content-type': 'application/json',
                'x-auth-token': id_token,
            },
        })
            .then((d) => {
                setProjectList(d.data)
            })
    }

    const getMaterialList = () => {
        let id_token = localStorage.getItem('token')
        axios.get(`${API.baseUrl}/api/material`, {
            headers: {
                'content-type': 'application/json',
                'x-auth-token': id_token,
            },
        })
            .then((d) => {
                console.log(d.data)
                setMaterialList(d.data)
            })
    }
    useEffect(() => {
        //   getVeendorList();
        getProjectList();
        getMaterialList();
        if (id) {
            fetchVendorData(id);
        }
    }, [id])
    const addMaterial = () => {
        if (mname.value === '' || munit.value === '') {
            alert('select material/unit')
        }
        else if (mprice.value === '') {
            alert('Enter price')
        } else {
            // Check if the material is already in the selected list
            const isDuplicate = selectedmaterialList.some(
                (item) => item.name === mname.value
            );

            if (isDuplicate) {
                alert("Material already exists in the selected material list.");
                return;
            }
            const mobj = {
                name: mname.value,
                unit: munit.value,
                price: Number(mprice.value)
            }
            setSelectedMaterialList([...selectedmaterialList, mobj])
            console.log(mobj);
            // setMname({value:'',err:''})
            // setMunit({value:'',err:''})
            setMprice({ value: '', err: '' })
        }
    }
    const removeMaterial = (index) => {
        setSelectedMaterialList(selectedmaterialList.filter((_, i) => i !== index));
    };
    console.log(selectedmaterialList, 'sel');
    const fetchVendorData = async (vendorId) => {
        try {
            const token = localStorage.getItem("token");
            const response = await axios.get(`${API.baseUrl}/api/vendor/${vendorId}`, {
                headers: {
                    "Content-Type": "application/json",
                    "x-auth-token": token,
                },
            });
            const data = response.data;
            setCname({ value: data.companyName, err: "" });
            setAddress({ value: data.companyAddress, err: "" });
            setGst({ value: data.gstNumber, err: "" });
            setOname({ value: data.OwnerName, err: "" });
            setOemail({ value: data.OwnerEmail, err: "" });
            setOphone({ value: data.OwnerMobile, err: "" });
            setProject({ value: data.project.id, err: "" });
            setSelectedMaterialList(data.materials || []);
        } catch (error) {
            console.error("Error fetching vendor data:", error);
        }
    };

    return (
        <Container>
            <Grid container spacing={2}>

                <Grid item xs={12}>
                    <h2>{id ? "Edit Vendor" : "Add Vendor"}</h2>
                </Grid>
                <Grid item xs={6}>
                    <TextField
                        size='small'
                        id="standard-basic"
                        label="Company Name"
                        value={cname.value}
                        onChange={(e) => setCname({ value: e.target.value })}
                        style={{ marginTop: 10, width: '250px' }}

                    />
                    {cname.err && (
                        <div style={{ color: 'red', textAlign: 'start' }}>{cname.err}</div>
                    )}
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
                </Grid>
                <Grid item xs={6}>

                    <TextField
                        size='small'
                        id="standard-basic"
                        label="Company Address"
                        value={address.value}
                        onChange={(e) => setAddress({ value: e.target.value })}
                        multiline
                        style={{ marginTop: 10, width: '250px' }}
                    />
                    {address.err && (
                        <div style={{ color: 'red', textAlign: 'start' }}>{address.err}</div>
                    )}
                    <TextField
                        size='small'
                        id="standard-basic"
                        label="Owner Name"
                        value={oname.value}
                        onChange={(e) => setOname({ value: e.target.value })}
                        style={{ marginTop: 10, width: '250px' }}
                    />
                    {oname.err && (
                        <div style={{ color: 'red', textAlign: 'start' }}>{oname.err}</div>
                    )}
                </Grid>
                <Grid item xs={6}>

                    <TextField
                        size='small'
                        id="standard-basic"
                        label="Owner Email"
                        value={oemail.value}
                        onChange={(e) => setOemail({ value: e.target.value })}
                        style={{ marginTop: 10, width: '250px' }}
                    />
                    {oemail.err && (
                        <div style={{ color: 'red', textAlign: 'start' }}>{oemail.err}</div>
                    )}

                </Grid>
                <Grid item xs={6}>
                    <TextField
                        size='small'
                        id="standard-basic"
                        label="Owner Mobile"
                        value={ophone.value}
                        inputProps={{ maxLength: 10, minLength: 10 }}
                        onChange={(e) => setOphone({ value: e.target.value })}
                        style={{ marginTop: 10, width: '250px' }}
                    />
                    {ophone.err && (
                        <div style={{ color: 'red', textAlign: 'start' }}>{ophone.err}</div>
                    )}
                </Grid>
                <Grid item xs={12}>
                    <InputLabel id="demo-simple-select-label">Project Name</InputLabel>
                    <Select
                        size='small'
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={project.value}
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
                    {/* {mname.err && (
                        <div style={{ color: 'red'}}>{mname.err}</div>
                    )} */}
                    <TextField
                        size='small'
                        id="standard-basic"
                        label="Price"
                        value={mprice.value}
                        inputProps={{ maxLength: 10, minLength: 10 }}
                        onChange={(e) => setMprice({ value: e.target.value })}
                        style={{ margin: 10, width: '250px' }}
                    />
                    {/* {mprice.err && (
                        <div style={{ color: 'red', textAlign: 'start' }}>{mprice.err}</div>
                    )} */}
                    <Button variant='outlined' color='primary' startIcon={<Iconify icon="eva:plus-fill" />} onClick={() => addMaterial()}>
                        Add
                    </Button>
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
                                {selectedmaterialList?.map((row, index) => (
                                    <TableRow
                                        key={index}
                                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                    >
                                        <TableCell align='center'>
                                            {row.name}
                                        </TableCell>
                                        <TableCell align='center'>
                                            {row.unit}
                                        </TableCell>
                                        <TableCell align="center">{row.price}</TableCell>
                                        <TableCell align="center">
                                            <Button variant='outlined' color='error' startIcon={<Iconify icon="eva:minus-fill" />} onClick={() => removeMaterial(index)}>
                                                Remove
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Grid>
                <Grid item xs={10}>
                    <Button variant="contained" color="success" onClick={onSubmit}>
                        {id ? "Update" : "Submit"}
                    </Button>
                </Grid>
                <Grid item xs={2}>
                    <Button variant="outlined" color="error" onClick={goBack} style={{ marginLeft: '25px' }}>
                        Cancel
                    </Button>
                </Grid>
            </Grid>
        </Container>
    )
}