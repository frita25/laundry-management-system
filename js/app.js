
// =====================================
// LAUNDRY MANAGEMENT SYSTEM
// FITUR PELANGGAN DAN TRANSAKSI
// =====================================


// =====================================
// 1. FITUR DATA PELANGGAN
// =====================================

// Mengambil data pelanggan dari localStorage
let customers = JSON.parse(
    localStorage.getItem("customers")
) || [];

// Mengambil elemen HTML
const customerForm = document.getElementById("customerForm");
const customerTable = document.getElementById("customerTable");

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

        alert("Data pelanggan berhasil dihapus!");
    }
});

// Menampilkan data saat aplikasi dibuka
displayCustomers();