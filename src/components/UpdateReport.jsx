import { useState,useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Grid
} from "@mui/material";
import axios from "axios";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useParams } from "react-router-dom";


const BASE_URL = "";

function UpdateReport() {

  const params = useParams();

   
  const [formData, setFormData] = useState({
    patientName: "",
    patientSurname: "",
    fileNumber: "",
    patientTc: "",
    diagnosisTitle: "",
    diagnosisDetail: "",
    reportDate: "",
    laborantId: ""
  });


useEffect(() => {
  axios.get(`${BASE_URL}get/${params.id}/${params.reportId}`)
    .then((res) => {
      setFormData({
        ...res.data,
        laborantId: res.data.laborant.id
      });
    })
    .catch(() => {
    });
}, [params.id, params.reportId]);
  

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    if (!formData.patientName || !formData.patientSurname || !formData.patientTc) {
      alert("Lütfen zorunlu alanları doldurun.");
      return;
    }

    console.log("Gönderilen veri:", formData);

    axios.put(`${BASE_URL}update/${params.reportId}/${params.id}`, formData)
    .then(() => {
      toast.success('Rapor başarıyla eklendi!', {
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
      setFormData({
        patientName: "",
        patientSurname: "",
        fileNumber: "",
        patientTc: "",
        diagnosisTitle: "",
        diagnosisDetail: "",
        reportDate: "",
        laborantId: ""
      });
    })
    .catch((error) => {
      toast.error('Rapor eklenirken hata oluştu.', {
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
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Raporu Güncelle
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Hasta Adı"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Hasta Soyadı"
                name="patientSurname"
                value={formData.patientSurname}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Dosya Numarası"
                name="fileNumber"
                value={formData.fileNumber}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Hasta TC Kimlik"
                name="patientTc"
                value={formData.patientTc}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Rapor Başlığı"
                name="diagnosisTitle"
                value={formData.diagnosisTitle}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Rapor Açıklaması"
                name="diagnosisDetail"
                value={formData.diagnosisDetail}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Rapor Tarihi (YYYY-MM-DD)"
                name="reportDate"
                value={formData.reportDate}
                onChange={handleChange}
                placeholder="2026-10-01"
              />
            </Grid>
            
          </Grid>
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
            <Button type="submit" variant="contained" color="primary" size="large">
              Rapor Güncelle
            </Button>
          </Box>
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

export default UpdateReport;
