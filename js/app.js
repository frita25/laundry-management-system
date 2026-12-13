// =====================================
// LAUNDRY MANAGEMENT SYSTEM
// FITUR PELANGGAN, TRANSAKSI, DAN STATUS CUCIAN
// FITUR PELANGGAN DAN TRANSAKSI
// =====================================


// =====================================
// 1. FITUR DATA PELANGGAN
// =====================================

// Mengambil konfigurasi aplikasi
const appConfig = window.APP_CONFIG;

console.log("Environment:", appConfig.environment);
console.log("Nama Aplikasi:", appConfig.appName);
console.log("Debug Mode:", appConfig.debug);

// Mengambil data pelanggan dari localStorage
let customers = JSON.parse(
    localStorage.getItem("customers")
) || [];

// Mengambil elemen HTML pelanggan
const customerForm = document.getElementById("customerForm");
const customerTable = document.getElementById("customerTable");

// Menyimpan data pelanggan dan memperbarui penyimpanan aplikasi
// Menyimpan data pelanggan ke localStorage pada versi utama
function saveCustomers() {
    localStorage.setItem("customers", JSON.stringify(customers));
}

// Menampilkan data pelanggan
function displayCustomers() {
    customerTable.innerHTML = "";

    if (customers.length === 0) {
        customerTable.innerHTML = `
            <tr>
                <td colspan="5" class="empty">
                    Belum ada data pelanggan.
                </td>
            </tr>
        `;
        return;
    }

    customers.forEach((customer, index) => {
        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        numberCell.textContent = index + 1;

        const nameCell = document.createElement("td");
        nameCell.textContent = customer.name;

        const phoneCell = document.createElement("td");
        phoneCell.textContent = customer.phone;

        const addressCell = document.createElement("td");
        addressCell.textContent = customer.address;

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Hapus";
        deleteButton.className = "btn-delete";
        deleteButton.dataset.id = customer.id;

        actionCell.appendChild(deleteButton);

        row.append(
            numberCell,
            nameCell,
            phoneCell,
            addressCell,
            actionCell
        );

        customerTable.appendChild(row);
    });
}

// Menambahkan pelanggan baru
customerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (!name || !phone || !address) {
        alert("Semua data pelanggan wajib diisi!");
        return;
    }

    const newCustomer = {
        id: Date.now().toString(),
        name: name,
        phone: phone,
        address: address
    };

    customers.push(newCustomer);

    saveCustomers();
    displayCustomers();
    populateCustomerOptions();

    customerForm.reset();

    alert("Data pelanggan berhasil ditambahkan!");
});

// Menghapus data pelanggan
customerTable.addEventListener("click", function(event) {
    if (event.target.classList.contains("btn-delete")) {
        const customerId = event.target.dataset.id;

        const confirmation = confirm(
            "Apakah kamu yakin ingin menghapus pelanggan ini?"
        );

        if (!confirmation) return;

        customers = customers.filter(
            customer => customer.id !== customerId
        );

        saveCustomers();
        displayCustomers();
        populateCustomerOptions();

        alert("Data pelanggan berhasil dihapus!");
    }
});


// =====================================
// 2. FITUR TRANSAKSI LAUNDRY
// =====================================

// Mengambil data transaksi dari localStorage
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Mengambil elemen HTML transaksi
const transactionForm = document.getElementById("transactionForm");
const transactionCustomer = document.getElementById("transactionCustomer");
const serviceType = document.getElementById("serviceType");
const laundryWeight = document.getElementById("laundryWeight");
const totalPrice = document.getElementById("totalPrice");
const transactionTable = document.getElementById("transactionTable");

// Daftar harga layanan
const servicePrices = {
    "Cuci Kering": 5000,
    "Cuci Setrika": 7000,
    "Setrika Saja": 4000
};

// Menampilkan pelanggan pada pilihan transaksi
function populateCustomerOptions() {
    transactionCustomer.innerHTML =
        '<option value="">Pilih pelanggan</option>';

    customers.forEach(customer => {
        const option = document.createElement("option");

        option.value = customer.id;
        option.textContent = customer.name;

        transactionCustomer.appendChild(option);
    });
}

// Menghitung total pembayaran
function calculateTotal() {
    const selectedService = serviceType.value;
    const weight = Number(laundryWeight.value);

    if (
        selectedService &&
        servicePrices[selectedService] &&
        weight > 0 &&
        Number.isFinite(weight)
    ) {
        const total = servicePrices[selectedService] * weight;

        totalPrice.value = "Rp" +
            total.toLocaleString("id-ID");
    } else {
        totalPrice.value = "";
    }
}

// Memperbarui perhitungan ketika input berubah
serviceType.addEventListener("change", calculateTotal);
laundryWeight.addEventListener("input", calculateTotal);

// Menyimpan transaksi
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Menampilkan daftar transaksi
function displayTransactions() {
    transactionTable.innerHTML = "";

    if (transactions.length === 0) {
        transactionTable.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    Belum ada transaksi.
                </td>
            </tr>
        `;
        return;
    }

    transactions.forEach((transaction, index) => {
        const row = document.createElement("tr");

        // Kolom nomor
        const numberCell = document.createElement("td");
        numberCell.textContent = index + 1;

        // Kolom ID transaksi
        const idCell = document.createElement("td");
        idCell.textContent = transaction.id;

        // Kolom nama pelanggan
        const customerCell = document.createElement("td");
        customerCell.textContent = transaction.customerName;

        // Kolom layanan
        const serviceCell = document.createElement("td");
        serviceCell.textContent = transaction.service;

        // Kolom berat cucian
        const weightCell = document.createElement("td");
        weightCell.textContent = transaction.weight + " kg";

        // Kolom total harga
        const totalCell = document.createElement("td");
        totalCell.textContent =
            "Rp" + transaction.total.toLocaleString("id-ID");

        // Kolom status
        const statusCell = document.createElement("td");
        statusCell.textContent = transaction.status;

        // Kolom aksi
        const actionCell = document.createElement("td");
        const statusButton = document.createElement("button");

        statusButton.type = "button";
        statusButton.textContent = "Ubah Status";
        statusButton.className = "btn-status";
        statusButton.dataset.id = transaction.id;

        actionCell.appendChild(statusButton);

        // Memasukkan seluruh kolom ke dalam baris
        row.append(
            numberCell,
            idCell,
            customerCell,
            serviceCell,
            weightCell,
            totalCell,
            statusCell,
            actionCell
        );

        transactionTable.appendChild(row);
    });
}

// Menambahkan transaksi baru
transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerId = transactionCustomer.value;
    const service = serviceType.value;
    const weight = Number(laundryWeight.value);

    const customer = customers.find(
        item => item.id === customerId
    );

    if (!customer) {
        alert("Silakan pilih pelanggan yang terdaftar!");
        return;
    }

    if (
        !servicePrices[service] ||
        !Number.isFinite(weight) ||
        weight <= 0
    ) {
        alert("Periksa kembali jenis layanan dan berat cucian!");
        return;
    }

    const total = servicePrices[service] * weight;

    const newTransaction = {
        id: "TRX-" + Date.now(),
        customerId: customer.id,
        customerName: customer.name,
        service: service,
        weight: weight,
        total: total,
        status: "Diterima"
    };

    transactions.push(newTransaction);

    saveTransactions();
    displayTransactions();

    transactionForm.reset();
    totalPrice.value = "";

    alert("Transaksi laundry berhasil disimpan!");
});


// =====================================
// 3. FITUR MANAJEMEN STATUS CUCIAN
// =====================================

// Daftar urutan status laundry
const statusList = [
    "Diterima",
    "Sedang Dicuci",
    "Siap Diambil",
    "Sudah Diambil"
];

// Mengubah status transaksi
transactionTable.addEventListener("click", function(event) {
    if (event.target.classList.contains("btn-status")) {
        const transactionId = event.target.dataset.id;

        const transaction = transactions.find(
            item => item.id === transactionId
        );

        if (!transaction) {
            alert("Transaksi tidak ditemukan!");
            return;
        }

        const currentIndex = statusList.indexOf(transaction.status);
        const nextIndex = (currentIndex + 1) % statusList.length;

        transaction.status = statusList[nextIndex];

        saveTransactions();
        displayTransactions();

        alert(
            "Status cucian berhasil diperbarui menjadi: " +
            transaction.status
        );
    }
});


// =====================================
// 4. INISIALISASI APLIKASI
// =====================================

// Menampilkan data pelanggan saat aplikasi dibuka
displayCustomers();

// Menampilkan pilihan pelanggan pada form transaksi
populateCustomerOptions();

// Menampilkan data transaksi saat aplikasi dibuka
displayTransactions();