import React, { useState } from "react";
import { Dialog, DialogContent, Tabs, Tab, IconButton } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Login from "./Login";
import Register from "./Register";
import Navbar from "./Navbar";

export default function AuthModal() {
    const [open, setOpen] = useState(false);
    const [tabIndex, setTabIndex] = useState(0);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const handleTabChange = (event, newIndex) => setTabIndex(newIndex);

    return (
        <>
            <Navbar />
            <IconButton onClick={handleOpen}>
                <AccountCircleIcon fontSize="large" />
            </IconButton>

            <Dialog open={open} onClose={handleClose}>
                <Tabs value={tabIndex} onChange={handleTabChange} centered>
                    <Tab label="Login" />
                    <Tab label="Register" />
                </Tabs>
                <DialogContent>
                    {tabIndex === 0 ? <Login /> : <Register />}
                </DialogContent>
            </Dialog>
        </>
    );
}
