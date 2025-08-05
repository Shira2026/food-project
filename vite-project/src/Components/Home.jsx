import React from "react";
// import HomeIcon from '@mui/icons-material/Home';
import "../Css/Home.css";
import ProductList from "./ProductList";
import Navbar from "./Navbar";
import "../Css/Navbar.module.css";
import Login from "./Login";
import Footer from "./Footer";
import BranchesList from "./BranchesList";
import VideoComponent from "./VideoComponent";
import ReactPlayer from 'react-player';
import { useSelector, useDispatch } from "react-redux";

export default function Home() {
    const isAdmin = useSelector((state) => state.user.isAdmin);
    return (
        <>
            {!isAdmin ? (
                <div className="hero-section">
                    {/* כאן התוכן שלך כאשר המשתמש אינו אדמין */}
                </div>
            ) : (
                <div className="admin-image">
                    {/* כאן התוכן שלך כאשר המשתמש הוא אדמין */}
                   
                </div>
            )}

            <ProductList />
            <div>
                <VideoComponent></VideoComponent>
            </div>
            <BranchesList></BranchesList>
            <Footer></Footer>

        </>
    );
}
