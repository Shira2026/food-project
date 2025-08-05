import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../Store/featuers/user/userSlice";

import {
    Card, CardContent, Typography, FormControl, InputLabel, OutlinedInput,
    Button, Box, InputAdornment, IconButton, Grid
} from "@mui/material";
import { motion } from "framer-motion";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        userCode: "", username: "", email: "", password: "",
        city: "", phoneNumber: "", houseNumber: "", street: ""
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleClickShowPassword = () => setShowPassword((prev) => !prev);
    const handleMouseDownPassword = (event) => event.preventDefault();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch("http://localhost:3000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Error registering user");
            }

            dispatch(login(data.user)); // הכנס לסטייט הגלובלי
            alert(`Hi, ${data.user.username}!`);
            navigate("/");

            setFormData({
                userCode: "", username: "", email: "", password: "",
                city: "", phoneNumber: "", houseNumber: "", street: ""
            });
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f3f6f9" padding={3}>
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <Card sx={{ width: 700, padding: 4, borderRadius: 12, boxShadow: 3, background: "#ffffff" }}>
                    <CardContent>
                        <Typography variant="h4" fontWeight="bold" color="#5D5FEF" gutterBottom>
                            Create an Account
                        </Typography>
                        {error && <Typography color="error">{error}</Typography>}
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth variant="outlined">
                                        <InputLabel htmlFor="username">Full Name</InputLabel>
                                        <OutlinedInput id="username" name="username" value={formData.username} onChange={handleChange} label="Full Name" required />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth variant="outlined">
                                        <InputLabel htmlFor="email">Email</InputLabel>
                                        <OutlinedInput id="email" name="email" type="email" value={formData.email} onChange={handleChange} label="Email" required />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth variant="outlined">
                                        <InputLabel htmlFor="password">Password</InputLabel>
                                        <OutlinedInput id="password" name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange} endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword} edge="end">
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        } label="Password" required />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth variant="outlined">
                                        <InputLabel htmlFor="city">City</InputLabel>
                                        <OutlinedInput id="city" name="city" value={formData.city} onChange={handleChange} label="City" />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth variant="outlined">
                                        <InputLabel htmlFor="phoneNumber">Phone Number</InputLabel>
                                        <OutlinedInput id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} label="Phone Number" />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth variant="outlined">
                                        <InputLabel htmlFor="houseNumber">House Number</InputLabel>
                                        <OutlinedInput id="houseNumber" name="houseNumber" value={formData.houseNumber} onChange={handleChange} label="House Number" />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth variant="outlined">
                                        <InputLabel htmlFor="street">Street</InputLabel>
                                        <OutlinedInput id="street" name="street" value={formData.street} onChange={handleChange} label="Street" />
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12}>
                                    <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, py: 1.5 }}>
                                        Register
                                    </Button>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography variant="body2" textAlign="center" mt={2}>
                                        Already have an account? <Link to="/login">Log in</Link>
                                    </Typography>
                                </Grid>
                            </Grid>
                        </form>
                    </CardContent>
                </Card>
            </motion.div>
        </Box>
    );
}
