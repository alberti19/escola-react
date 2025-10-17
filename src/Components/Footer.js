import React from "react";




export default function Footer(){
    const currentYear = new Date().getFullYear();
    return (
        <footer className="footer">
            <div calssName="footer-bottom">
                <p>Otalípio Pereira de Andrade {currentYear}</p>
            </div>
        </footer>
    );
}