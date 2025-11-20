const payButton = document.getElementById('pay-button');
const statusMsg = document.getElementById('status-msg');

payButton.addEventListener('click', function () {
    payButton.disabled = true;
    payButton.innerText = "Memproses...";
    statusMsg.innerText = "Menghubungkan ke server...";
    statusMsg.style.color = "blue";

    // Minta Token ke Server Node.js Lokal
    fetch('/api/create-transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            productName: "Akses Toilet",
            price: 2000
        })
    })
    .then(response => response.json())
    .then(data => {
        if(data.error) throw new Error(data.error);

        statusMsg.innerText = "Silakan bayar di Pop-up.";
        
        // Buka Snap Midtrans
        window.snap.pay(data.token, {
            onSuccess: function(result){
                statusMsg.innerText = "✅ Berhasil! Pintu Terbuka.";
                statusMsg.style.color = "green";
                payButton.innerText = "Sukses";
            },
            onPending: function(result){
                statusMsg.innerText = "⏳ Menunggu Pembayaran...";
                statusMsg.style.color = "orange";
                payButton.disabled = false;
                payButton.innerText = "Bayar Sekarang";
            },
            onError: function(result){
                statusMsg.innerText = "❌ Gagal.";
                statusMsg.style.color = "red";
                payButton.disabled = false;
                payButton.innerText = "Coba Lagi";
            },
            onClose: function(){
                statusMsg.innerText = "Dibatalkan.";
                statusMsg.style.color = "gray";
                payButton.disabled = false;
                payButton.innerText = "Bayar Sekarang";
            }
        });
    })
    .catch(error => {
        console.error(error);
        statusMsg.innerText = "Gagal Koneksi Server.";
        statusMsg.style.color = "red";
        payButton.disabled = false;
        payButton.innerText = "Coba Lagi";
    });
});