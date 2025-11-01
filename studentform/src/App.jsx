import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  AppBar,
  Toolbar,
} from "@mui/material";
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setSuccess("");
  };

  
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.age.trim()) {
      newErrors.age = "Age is required";
    } else if (isNaN(formData.age) || Number(formData.age) <= 5) {
      newErrors.age = "Age must be a number greater than 5";
    }

    return newErrors;
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccess("");
    } else {
      setErrors({});
      setSuccess("Student registered successfully!");
      console.log("Submitted Data:", formData);
      setFormData({ name: "", email: "", age: "" });
    }
  };

  return (
    <Box sx={{ fontFamily: "'Times New Roman', Times, serif" }}>
      
      <AppBar position="static" sx={{ backgroundColor: "#040e37ff" }}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              flexGrow:2,
              textAlign: "left",
              fontFamily: "'Times New Roman', Times, serif",
              fontWeight: "bold",
            }}
          >
            Student Management System
          </Typography>
        </Toolbar>
      </AppBar>

     
      <Box
  sx={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "90vh",
    backgroundColor: "#e6e3fd5f",
  }}
>
        
        <Paper
          elevation={4}
          sx={{
            padding: 4,
            width: "400px",
            borderRadius: "16px",
            backgroundColor: "white",
          }}
        >
          <Typography
            variant="h5"
            align="center"
            gutterBottom
            sx={{
              fontWeight: "bold",
              color: "#333",
              fontFamily: "'Times New Roman', Times, serif",
            }}
          >
            Student Registration Form
          </Typography>

          <form onSubmit={handleSubmit}>
            
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
              error={!!errors.name}
              helperText={errors.name}
             
            />

           
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              error={!!errors.email}
              helperText={errors.email}
              
            />

           
            <TextField
              fullWidth
              label="Age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              margin="normal"
              error={!!errors.age}
              helperText={errors.age}
              
              
            />

            
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 2,
                backgroundColor: "#115395ff",
                "&:hover": { backgroundColor: "#1565c0" },
                fontFamily: "'Times New Roman', Times, serif",
              }}
            >
              Submit
            </Button>
          </form>

      
          {success && (
            <Alert
              severity="success"
              sx={{
                mt: 2,
                textAlign: "center",
                fontFamily: "'Times New Roman', Times, serif",
              }}
            >
              {success}
            </Alert>
          )}
        </Paper>
      </Box>
    </Box>
  );
}

export default App;
