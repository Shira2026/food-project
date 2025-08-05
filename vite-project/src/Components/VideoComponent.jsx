import React from 'react';
import "../Css/videoComponent.css"; // קובץ CSS מותאם
import { useSelector } from 'react-redux';

const VideoComponent = () => {
    const isAdmin = useSelector((state) => state.user.isAdmin);

    return (
    (!isAdmin &&
        <div className="video-container">
            <video width="980" height="560" className="custom-video" autoPlay muted loop>
                <source src='images/Pizza HD.mp4'></source>
            </video>
            <div className="video-row">
                <video width="380" height="560" autoPlay muted loop>
                    <source src='images/Avocado Sushi Rolls  .mp4'></source>
                </video>
                <video width="380" height="560" autoPlay muted loop>
                    <source src='images/videoplayback.mp4'></source>
                </video>
                <video width="380" height="560" autoPlay muted loop>
                    <source src='images/Baking Steel 24 Hour Baguette Recipe.mp4'></source>
                </video>
            </div>
        </div>)
    );
};

export default VideoComponent;
