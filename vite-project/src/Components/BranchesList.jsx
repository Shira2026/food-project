import React from "react";
import '../Css/branchesList.css';
// import "../jsons/branches.json"
import { useSelector } from 'react-redux';

const branches = [
    {
        name: 'Eden Dizengoff',
        address: 'Dizengoff 260, Tel Aviv',
        hours: {
            weekdays: '07:30-20:00',
            friday: '07:30-16:00',
            saturday: '08:00-14:00'
        },
        phone: '03-6165379'
    },
    {
        name: 'Eden Tsina',
        address: 'Tsina Square, 6 Tel Aviv',
        hours: {
            weekdays: '07:30-21:00',
            friday: '07:30-16:00',
            saturday: '08:00-21:00'
        },
        phone: '03-5633239'
    },
    {
        name: 'Eden Kikar Hamedina',
        address: 'Weizman 67, Tel Aviv',
        hours: {
            weekdays: '07:30-20:00',
            friday: '07:30-16:00',
            saturday: '08:00-14:00'
        },
        phone: '03-6203363'
    },
    {
        name: 'Eden Yad Harutzim',
        address: 'Yad Harutzim 15, Tel Aviv',
        hours: {
            weekdays: '07:00-16:00',
            friday: 'Closed',
            saturday: 'Closed'
        },
        phone: '03-5371041'
    }
];



export default function BranchesList(){
    const isAdmin = useSelector((state) => state.user.isAdmin);

    return (
    (!isAdmin&&
        <div className="branches-container">
            <h2 className="branches-title">Addresses and Operating Hours</h2>
            <div className="branches-grid">
                {branches.map((branch, index) => (
                    <div key={index} className="branch-card">
                        <h3 className="branch-name">{branch.name}</h3>
                        <p><strong>Address:</strong> {branch.address}</p>
                        <p><strong>Operating Hours:</strong></p>
                        <p>Sun-Thu: {branch.hours.weekdays}</p>
                        <p>Friday: {branch.hours.friday}</p>
                        <p>Saturday: {branch.hours.saturday}</p>
                        <p><strong>Phone for Orders:</strong> {branch.phone}</p>
                    </div>
                ))}
            </div>
        </div>)
    );
};

