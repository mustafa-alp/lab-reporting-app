import { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box
} from "@mui/material";
import axios from "axios";
import { ToastContainer, toast, Bounce } from 'react-toastify';


const BASE_URL = "";

function AddLaborant() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    hospitalId: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    axios.post(BASE_URL, formData)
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
    })
    .catch(() => {
      toast.error('Kayıt eklenirken hata oluştu.', {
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
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 5 }}>
        <Typography variant="h5" gutterBottom>
          Laborant Ekle
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Ad"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            margin="normal"
            
          />

          <TextField
            fullWidth
            label="Soyad"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            margin="normal"
            
          />

          <TextField
            fullWidth
            label="Hastane Kimlik Numarası"
            name="hospitalId"
            value={formData.hospitalId}
            onChange={handleChange}
            margin="normal"
            inputProps={{ maxLength: 7 }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ marginTop: 3 }}
          >
            Kaydet
          </Button>
        </Box>
      </Paper>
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

export default AddLaborant;