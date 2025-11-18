// src/components/Footer.jsx
import React from 'react';

function Footer() {
    return (
        <footer id="contact" style={{ 
            backgroundColor: '#4E342E', 
            color: 'white', 
            padding: '30px', 
            textAlign: 'center'
        }}>
            <h3>Hubungi Kami</h3>
            <p>📍 Lokasi: Taman Adipura, Sumenep</p>
            <p>☎️ Telepon: 085184883298</p>
            <p>🕒 Jam Buka: Setiap hari, 09:00 - 23:00 WIB</p>
            <p style={{ fontSize: '12px', marginTop: '15px' }}>© 2024 Kopi Senja. Hak Cipta Dilindungi.</p>
        </footer>
    );
}

export default Footer;