import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../Store/featuers/user/userSlice";

import {
    Card, CardContent, Typography, FormControl, InputLabel, OutlinedInput,
    InputAdornment, IconButton, Button, Box
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { motion } from "framer-motion";
import "../Css/login.css";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({ email: "", password: "" });
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleClickShowPassword = () => setShowPassword((prev) => !prev);
    const handleMouseDownPassword = (event) => event.preventDefault();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            if (response.ok) {
                // localStorage.setItem("token", data.token);
                dispatch(login(data.user)); // שלח ל־Redux
                alert(`Hi, ${data.user.username}!`);
                navigate("/");
            } else {
                throw new Error(data.message || "Login failed.");
            }
        } catch (error) {
            alert("Login failed. Please check your credentials.");
        }
    };

    return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" padding={3} bgcolor="#FFFFFF">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Card sx={{ width: 450, padding: 4, borderRadius: 12, boxShadow: 3, background: "#FFFFFF", textAlign: "center", border: '1px solid #BDBDBD' }}>
                    <CardContent>
                        <Typography variant="h4" fontWeight="bold" color="#212121" gutterBottom>
                            Welcome Back! 🖤
                        </Typography>
                        <Typography variant="body1" color="textSecondary" mb={3}>
                            Log in to access your account
                        </Typography>
                        <form onSubmit={handleSubmit}>
                            <FormControl fullWidth margin="normal" variant="outlined">
                                <InputLabel htmlFor="email">Email</InputLabel>
                                <OutlinedInput id="email" name="email" type="email" value={formData.email} onChange={handleChange} label="Email" required />
                            </FormControl>
                            <FormControl fullWidth margin="normal" variant="outlined">
                                <InputLabel htmlFor="password">Password</InputLabel>
                                <OutlinedInput id="password" name="password" type={showPassword ? "text" : "password"} value={formData.password} onChange={handleChange} endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword} edge="end">
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                } label="Password" required />
                            </FormControl>
                            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, py: 1.5, fontSize: "16px", borderRadius: 10, background: "#212121", color: "#FFFFFF" }}>
                                Log in
                            </Button>
                            <Typography variant="body2" mt={2}>
                                Don't have an account? <Link to="/register" style={{ color: "#212121", textDecoration: "none", fontWeight: "bold" }}>Sign up here</Link>
                            </Typography>
                        </form>
                    </CardContent>
                </Card>
            </motion.div>
        </Box>
    );
}
