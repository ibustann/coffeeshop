// src/components/Menu.jsx (KODE ELEGANT)
import React from 'react';
import { menuItems } from '../data';

const menuStyle = {
    padding: '60px 40px',
    textAlign: 'center',
    backgroundColor: '#F8F4F0', // Putih Gading
    color: '#4A3F35' // Cokelat Tua Hangat
};
const itemStyle = {
    border: '1px solid #C79F5E', // Border Emas Halus
    padding: '25px',
    margin: '25px auto',
    borderRadius: '4px', // Sudut lebih kotak, kesan elegan
    maxWidth: '450px',
    backgroundColor: '#EBEBEB', // Abu-abu Hangat Pucat
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)', // Bayangan halus dan soft
    transition: 'transform 0.3s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
};
const priceStyle = {
    fontWeight: 'bold', 
    color: '#6D071A', // Burgundy untuk harga
    fontSize: '1.2em',
    marginBottom: '10px'
};
const buttonStyle = {
    backgroundColor: '#C79F5E', // Emas Pudar
    color: '#4A3F35', // Teks Cokelat Tua
    border: 'none',
    padding: '10px 20px',
    borderRadius: '2px', // Sudut tajam
    cursor: 'pointer',
    fontWeight: 'normal',
    letterSpacing: '1px',
    boxShadow: '0 2px 3px rgba(0, 0, 0, 0.2)'
};

function Menu({ onOrder }) {
    return (
        <section id="menu" style={menuStyle}>
            <h2 style={{ fontSize: '2em', marginBottom: '40px', borderBottom: '2px solid #C79F5E', display: 'inline-block', paddingBottom: '5px' }}>Pilihan Menu Klasik</h2>
            <div>
                {menuItems.map(item => (
                    <div key={item.id} style={itemStyle}>
                        <h3 style={{ color: '#6D071A' }}>{item.name}</h3>
                        <p style={{ fontStyle: 'italic', color: '#777' }}>"{item.description}"</p>
                        <p style={priceStyle}>{item.price}</p>
                        
                        <button 
                            style={buttonStyle}
                            onClick={() => onOrder(item)} 
                        >
                            Pesan Kopi
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Menu;