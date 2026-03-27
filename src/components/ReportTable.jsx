import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Container, IconButton, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import '../App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';
import { useNavigate, useParams } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';



export default function ReportTable() {

  const params = useParams();
  const [report, setReport] = useState([])
  const [searchText, setSearchText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchReports, setSearchReports] = useState([])  
  const navigate =useNavigate();

  
  const BASE_URL = ""


  useEffect(() => {
    axios.get(BASE_URL+"getreports/"+params.id)
    .then((response)=>setReport(response.data))
    .catch(()=>{
    })
  }, [params.id])

  const handleSearch =(searchText)=>{
    axios.get(BASE_URL+"findby/"+params.id+"/"+searchText)
    .then((res)=>{
      setSearchReports(res.data)
      setSearchOpen(true)
    })
    .catch((err)=>console.log(err))
  }
    const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    if (value === "") {
      setSearchOpen(false);
    }
  }
  const handleUpdate =(reportId,laborantId)=>{
    navigate(`/laborant/${laborantId}/reports/${reportId}`)
  }
  
  return (
    <Container className='Table'>
      <Typography sx={{ textAlign: 'center' }} variant="h2" gutterBottom color="primary">
        Raporlar Tablosu
      </Typography>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="İsim, soyisim veya hastane kimlik no ile ara..."
        onChange={handleSearchChange}
        InputProps={{
          endAdornment: (
            <IconButton onClick={() => handleSearch(searchText)} position="end" color="primary">
              <SearchIcon />
            </IconButton>
          ),
        }}
        sx={{ mb: 2, maxWidth: 1500, mx: 'auto', display: 'block' }}
      />
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} >
          <TableHead>
            <TableRow>
              <TableCell>Hasta İsmi</TableCell>
              <TableCell align="center">Hasta Soyismi</TableCell>
              <TableCell align="center">Dosya Numarası</TableCell>
              <TableCell align="center">Hasta Tc</TableCell>
              <TableCell align="center">Rapor Başlığı</TableCell>
              <TableCell align="center">Rapor Açıklaması</TableCell>
              <TableCell align="center">Rapor Tarihi</TableCell>
              <TableCell align="right">İşlemler</TableCell>
            </TableRow>
          </TableHead>
          {searchOpen?<TableBody>
            {searchReports.map((res)=>(
              <TableRow
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >

                <TableCell component="th" scope="row">
                  {res.patientName}
                </TableCell>
                <TableCell align="center">{res.patientSurname}</TableCell>
                <TableCell align="center">{res.fileNumber}</TableCell>
                <TableCell align="center">{res.patientTc}</TableCell>
                <TableCell align="center">{res.diagnosisTitle}</TableCell>
                <TableCell align="center">{res.diagnosisDetail}</TableCell>
                <TableCell align="center">{res.reportDate}</TableCell>
                <TableCell align="right">
                  <IconButton variant="contained" aria-label="change_circle">
                    <ChangeCircleIcon onClick={()=>handleUpdate(res.id,res.laborant.id)}
                     color="primary"/>
                  </IconButton>
                  <IconButton  variant="contained" aria-label="delete">
                    <DeleteIcon color='error' />
                  </IconButton>
                </TableCell>
              </TableRow>
              ))}
          </TableBody>
          :
          <TableBody>
            {report.map((res)=>(
              <TableRow
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >

                <TableCell component="th" scope="row">
                  {res.patientName}
                </TableCell>
                <TableCell align="center">{res.patientSurname}</TableCell>
                <TableCell align="center">{res.fileNumber}</TableCell>
                <TableCell align="center">{res.patientTc}</TableCell>
                <TableCell align="center">{res.diagnosisTitle}</TableCell>
                <TableCell align="center">{res.diagnosisDetail}</TableCell>
                <TableCell align="center">{res.reportDate}</TableCell>
                <TableCell align="right">
                  <IconButton variant="contained" aria-label="change_circle">
                    <ChangeCircleIcon onClick={()=>handleUpdate(res.id,res.laborant.id)}
                    color="primary"/>
                  </IconButton>
                  <IconButton  variant="contained" aria-label="delete">
                    <DeleteIcon color='error' />
                  </IconButton>
                </TableCell>
              </TableRow>
              ))}
          </TableBody>
          }
        </Table>
      </TableContainer>
    </Container>
  );
}

