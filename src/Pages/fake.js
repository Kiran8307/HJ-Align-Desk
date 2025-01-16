import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  TextField,
  Select,
  MenuItem,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  InputAdornment,
  FormHelperText,
} from "@mui/material";
import { FaUser, FaAddressCard } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { TbMapPinCode } from "react-icons/tb";
import { RiLockPasswordFill } from "react-icons/ri";


const Employees = () => {
  const [formData, setFormData] = useState({
    employee_first_name: "",
    employee_last_name: "",
    employee_email: "",
    employee_password: "",
    employee_contact: "",
    employee_pincode: "",
  });


  const [errors, setErrors] = useState({});


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Validate field as user types
    validateField(name, value);
  };


  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "employee_first_name":
        if (!value) error = "First name is required.";
        break;
      case "employee_last_name":
        if (!value) error = "Last name is required.";
        break;
      case "employee_email":
        if (!value) error = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(value))
          error = "Please enter a valid email address.";
        break;
      case "employee_password":
        if (!value) error = "Password is required.";
        else if (value.length < 6)
          error = "Password must be at least 6 characters.";
        break;
      case "employee_contact":
        if (!value) error = "Contact number is required.";
        else if (!/^\d{10}$/.test(value))
          error = "Contact number must be 10 digits.";
        break;
      case "employee_pincode":
        if (!value) error = "Pincode is required.";
        else if (!/^\d{6}$/.test(value))
          error = "Pincode must be 6 digits.";
        break;
      default:
        break;
    }
    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };


  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      if (!formData[key]) {
        newErrors[key] = `${key.replace("employee_", "")} is required.`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted successfully:", formData);
    } else {
      console.log("Validation errors:", errors);
    }
  };


  return (
    <form onSubmit={handleSubmit}>
      <div>
        <TextField
          label="First Name"
          name="employee_first_name"
          value={formData.employee_first_name}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.employee_first_name}
          helperText={errors.employee_first_name}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FaUser />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Last Name"
          name="employee_last_name"
          value={formData.employee_last_name}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.employee_last_name}
          helperText={errors.employee_last_name}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FaUser />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Email"
          name="employee_email"
          value={formData.employee_email}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.employee_email}
          helperText={errors.employee_email}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MdEmail />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Password"
          type="password"
          name="employee_password"
          value={formData.employee_password}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.employee_password}
          helperText={errors.employee_password}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <RiLockPasswordFill />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Contact"
          name="employee_contact"
          value={formData.employee_contact}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.employee_contact}
          helperText={errors.employee_contact}
        />
        <TextField
          label="Pincode"
          name="employee_pincode"
          value={formData.employee_pincode}
          onChange={handleInputChange}
          fullWidth
          error={!!errors.employee_pincode}
          helperText={errors.employee_pincode}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <TbMapPinCode />
              </InputAdornment>
            ),
          }}
        />
      </div>
      <Button type="submit" variant="contained" color="primary">
        Submit
      </Button>
    </form>
  );
};


export default Employees;





