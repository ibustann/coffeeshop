// src/App.jsx (KODE BARU)
import React, { useState } from 'react'; // <-- PENTING: Import useState
import Header from './components/Header';
import Menu from './components/Menu';
import Footer from './components/Footer';
import OrderSummary from './components/OrderSumary';

const appContainerStyle = {
    fontFamily: 'Arial, sans-serif',
    margin: 0,
    padding: 0,
    boxSizing: 'border-box'
};

function App() {
    // 1. Definisikan STATE untuk menyimpan daftar pesanan (keranjang)
    const [order, setOrder] = useState([]);

    // 2. Fungsi untuk menangani penambahan item ke pesanan
    const handleOrder = (item) => {
        // Menggunakan setOrder untuk menambahkan item baru ke array pesanan yang sudah ada
        setOrder(prevOrder => [...prevOrder, item]);
        alert(`${item.name} berhasil ditambahkan ke keranjang! Total item: ${order.length + 1}`);
    };

    return (
        <div style={appContainerStyle}>
            <Header />

            <main>
                {/* Tampilkan Ringkasan Pesanan di bagian atas */}
                {/* Meneruskan 'order' state ke OrderSummary */}
                <OrderSummary order={order} /> 
                
                {/* Meneruskan fungsi 'handleOrder' ke Menu melalui prop 'onOrder' */}
                <Menu onOrder={handleOrder} /> 
                
                <section id="about" style={{ padding: '40px', textAlign: 'center', backgroundColor: '#EDE0D4' }}>
                    <h2>Tentang Kopi Senja</h2>
                    <p>Kami percaya bahwa secangkir kopi yang sempurna adalah seni. Kami menyajikan biji-biji kopi lokal pilihan yang diseduh dengan hati-hati. Datang dan rasakan perbedaannya!</p>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default App;
