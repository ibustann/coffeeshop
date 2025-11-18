// src/components/Header.jsx (KODE ELEGANT)
import React from 'react';

function Header() {
    const headerStyle = {
        backgroundColor: '#6D071A', // Burgundy Mewah
        color: 'white', 
        padding: '30px', 
        textAlign: 'center',
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.15)' // Bayangan halus
    };
    const navLinkStyle = { 
        color: '#C79F5E', // Emas Pudar
        margin: '0 20px', 
        textDecoration: 'none',
        fontWeight: 'normal',
        letterSpacing: '1px', // Tambah ruang antar huruf untuk kesan mahal
        transition: 'color 0.3s'
    };

    return (
        <header style={headerStyle}>
            <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '2.5em' }}>☕ Kopi Senja ☕</h1>
            <p style={{ opacity: 0.8, fontStyle: 'italic' }}>Ketenangan dalam setiap cangkir.</p>
            <nav style={{ marginTop: '15px' }}>
                <a href="#menu" style={navLinkStyle}>MENU KLASIK</a>
                <a href="#about" style={navLinkStyle}>SEJARAH KAMI</a>
                <a href="#contact" style={navLinkStyle}>KONTAK & LOKASI</a>
            </nav>
        </header>
    );
}

export default Header;