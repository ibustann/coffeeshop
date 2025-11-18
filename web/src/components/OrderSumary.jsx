// src/components/OrderSummary.jsx (KODE LENGKAP DAN BENAR)
import React from 'react';

// Styling (diubah untuk kesan mewah - sama seperti sebelumnya)
const orderSummaryStyle = {
    padding: '30px',
    backgroundColor: '#FFFFFF', 
    textAlign: 'center',
    margin: '30px auto',
    borderRadius: '6px',
    maxWidth: '550px',
    border: '3px solid #C79F5E',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)'
};
const totalStyle = {
    marginTop: '25px',
    fontSize: '1.4em',
    fontWeight: 'bold',
    color: '#6D071A'
};
const linkButtonStyle = {
    display: 'inline-block',
    backgroundColor: '#C79F5E',
    color: '#4A3F35',
    padding: '12px 30px', 
    border: 'none', 
    borderRadius: '2px', 
    cursor: 'pointer',
    marginTop: '20px',
    textDecoration: 'none',
    fontWeight: 'bold',
    letterSpacing: '1px',
    boxShadow: '0 3px 0 #A8834F'
};

function OrderSummary({ order }) {
    const whatsappNumber = "6285184883298"; // Ganti dengan nomor WhatsApp Anda!

    // FUNGSI PENTING 1: Menghitung total biaya
    const calculateTotal = (items) => {
        const total = items.reduce((sum, item) => {
            // Hilangkan "Rp ", "." (titik), lalu konversi ke integer
            const priceValue = parseInt(item.price.replace('Rp ', '').replace('.', '')); 
            return sum + priceValue;
        }, 0);
        // Format kembali ke IDR
        return total.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 });
    };

    // FUNGSI PENTING 2: Membuat teks pesanan dan URL WhatsApp
    const generateWhatsappLink = () => {
        if (order.length === 0) return "#"; 

        let message = "*☕ Pesanan Kopi Senja Baru ☕*\n\n";
        
        message += "--- Rincian Pesanan ---\n";
        order.forEach((item, index) => {
            message += `${index + 1}. ${item.name} (${item.price})\n`;
        });

        message += "\n--- Total ---\n";
        message += `Total Biaya: ${calculateTotal(order)}\n\n`;

        message += "Mohon konfirmasi pesanan ini. Terima kasih!";

        const encodedMessage = encodeURIComponent(message);
        
        return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    };

    // DEFINISI VARIABEL YANG DIGUNAKAN DI JSX
    const whatsappLink = generateWhatsappLink();
    const totalBiaya = calculateTotal(order);

    return (
        <section style={orderSummaryStyle}>
            <h2 style={{ color: '#4A3F35' }}>💼 Rincian Pesanan</h2>
            {order.length === 0 ? (
                <p style={{ fontStyle: 'italic' }}>Belum ada pesanan. Silakan pilih kopi.</p>
            ) : (
                <>
                    <ul style={{ listStyleType: 'none', padding: 0 }}>
                        {order.map((item, index) => (
                            <li key={index} style={{ borderBottom: '1px dotted #ccc', padding: '10px 0', color: '#4A3F35' }}>
                                {item.name} - **{item.price}**
                            </li>
                        ))}
                    </ul>
                    <div style={totalStyle}>
                        Total yang Harus Dibayar: {totalBiaya}
                    </div>
                    
                    <a 
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={linkButtonStyle}
                    >
                        KONFIRMASI VIA WHATSAPP
                    </a>
                </>
            )}
        </section>
    );
}

export default OrderSummary;