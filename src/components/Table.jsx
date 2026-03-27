import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Container, IconButton, Button, TablePagination, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import '../App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import DescriptionIcon from '@mui/icons-material/Description';
import { useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';



const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
  outline: 'none',
};

const BASE_URL = '';

export default function BasicTable() {

  const [laborants, setLaborants] = useState([]);
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false)
  const [open, setOpen] = useState(false);
  const [selectedLaborantId, setSelectedLaborantId] = useState(null);
  const [page, setPage] = useState(0);
  const [searchLaborats, setSearchLaborats] = useState([])


  const handleOpen = (id) => {
    setSelectedLaborantId(id);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setSelectedLaborantId(null);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  

  const hanleSearch = (searchText) => {
    axios.get(BASE_URL+"/findby"+"/"+searchText)
    .then((res)=>{
      setSearchLaborats(res.data)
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


  useEffect(() => {
    axios.get(BASE_URL + '/getall')
      .then((response) => {
        setLaborants(response.data);
      })
      .catch(() => {
      });
  }, [searchOpen]);

  const handleDelete = (id) => {
    axios.delete(BASE_URL + '/delete/' + id)
      .then(() => {
        toast.success('Kayıt Başarıyla Silindi', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
        setLaborants(laborants.filter(l => l.id !== id));
      }).catch((error) => {
        toast.error('Laborant silinirken bir hata oluştu.', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
      });

      if (searchText==="") {
        setSearchOpen(false)
      }
  }

  return (
    <Container className='Table'>
      <Typography sx={{ textAlign: 'center' }} variant="h2" gutterBottom color="primary">
        Laborant Tablosu
      </Typography>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="İsim, soyisim veya hastane kimlik no ile ara..."
        onChange={handleSearchChange}
        InputProps={{
          endAdornment: (
            <IconButton onClick={() => hanleSearch(searchText)} position="end" color="primary">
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
              <TableCell>İsim</TableCell>
              <TableCell align="center">Soyisim</TableCell>
              <TableCell align="center">Hastane Kimlik No</TableCell>

              <TableCell align="right">İşlemler</TableCell>
            </TableRow>
          </TableHead>
        {searchOpen ?
          <TableBody>
            {searchLaborats
              .slice(page * 5, page * 5 + 5)
              .map((res) => (
                <TableRow
                  key={res.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >

                  <TableCell component="th" scope="row">
                    {res.firstName}
                  </TableCell>
                  <TableCell align="center">{res.lastName}</TableCell>
                  <TableCell align="center">{res.hospitalId}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => navigate(`/laborant/${res.id}/add-report`)}>
                      <AddCircleIcon color="primary" />
                    </IconButton>
                    <IconButton onClick={()=>navigate(`/laborant/${res.id}/update-laborant`)} variant="contained" aria-label="change_circle">
                      <ChangeCircleIcon color="primary"/>
                  </IconButton>
                    <IconButton onClick={() => navigate(`/laborant/${res.id}/reports`)}>
                      <DescriptionIcon color="secondary" />
                    </IconButton>
                    <IconButton onClick={() => handleOpen(res.id)} variant="contained" aria-label="delete">
                      <DeleteIcon color='error' />
                    </IconButton>
                    <Modal
                      open={open}
                      onClose={handleClose}
                      aria-labelledby="modal-modal-title"
                      aria-describedby="modal-modal-description"
                    >
                      <Box sx={style}>
                        <Typography id="modal-modal-title" variant="h6" component="h2">
                          Laborant Sil
                        </Typography>
                        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                          Seçtiğiniz Laborantı silmek istediğinize emin misiniz?
                        </Typography>
                        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                          <Button onClick={handleClose} variant="outlined">İptal</Button>
                          <Button onClick={() => { handleDelete(selectedLaborantId); handleClose(); }} variant="contained" color="error">Sil</Button>
                        </Box>
                      </Box>
                    </Modal>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
          :
          <TableBody>
            {laborants
              .slice(page * 5, page * 5 + 5)
              .map((res) => (
                <TableRow
                  key={res.id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                >

                  <TableCell component="th" scope="row">
                    {res.firstName}
                  </TableCell>
                  <TableCell align="center">{res.lastName}</TableCell>
                  <TableCell align="center">{res.hospitalId}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => navigate(`/laborant/${res.id}/add-report`)}>
                      <AddCircleIcon color="primary" />
                    </IconButton>
                    <IconButton onClick={()=>navigate(`/laborant/${res.id}/update-laborant`)} variant="contained" aria-label="change_circle">
                      <ChangeCircleIcon color="primary"/>
                  </IconButton>
                    <IconButton onClick={() => navigate(`/laborant/${res.id}/reports`)}>
                      <DescriptionIcon color="secondary" />
                    </IconButton>
                    <IconButton onClick={() => handleOpen(res.id)} variant="contained" aria-label="delete">
                      <DeleteIcon color='error' />
                    </IconButton>
                    <Modal
                      open={open}
                      onClose={handleClose}
                      aria-labelledby="modal-modal-title"
                      aria-describedby="modal-modal-description"
                    >
                      <Box sx={style}>
                        <Typography id="modal-modal-title" variant="h6" component="h2">
                          Laborant Sil
                        </Typography>
                        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                          Seçtiğiniz Laborantı silmek istediğinize emin misiniz?
                        </Typography>
                        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                          <Button onClick={handleClose} variant="outlined">İptal</Button>
                          <Button onClick={() => { handleDelete(selectedLaborantId); handleClose(); }} variant="contained" color="error">Sil</Button>
                        </Box>
                      </Box>
                    </Modal>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
          }
        </Table>
        <TablePagination
          component="div"
          count={laborants.length}
          rowsPerPage={5}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[]}
        />
      </TableContainer>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </Container>
  );
}
