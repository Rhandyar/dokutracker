// Aplikasi DokuTracker - Pencatatan Keuangan Pribadi

// Data aplikasi
let transactions = [];
let categories = [
  { id: 1, name: "Gaji", type: "income", color: "#2ecc71", budget: 0 },
  { id: 2, name: "Investasi", type: "income", color: "#3498db", budget: 0 },
  { id: 3, name: "Hadiah", type: "income", color: "#9b59b6", budget: 0 },
  {
    id: 4,
    name: "Makanan",
    type: "expense",
    color: "#e74c3c",
    budget: 1500000,
  },
  {
    id: 5,
    name: "Transportasi",
    type: "expense",
    color: "#f39c12",
    budget: 500000,
  },
  { id: 6, name: "Hiburan", type: "expense", color: "#1abc9c", budget: 300000 },
  {
    id: 7,
    name: "Kesehatan",
    type: "expense",
    color: "#d35400",
    budget: 200000,
  },
  {
    id: 8,
    name: "Pendidikan",
    type: "expense",
    color: "#34495e",
    budget: 1000000,
  },
];

// Inisialisasi aplikasi
document.addEventListener("DOMContentLoaded", function () {
  // Load data dari localStorage jika ada
  loadDataFromStorage();

  // Setup event listeners
  setupEventListeners();

  // Inisialisasi UI
  initializeUI();

  // Update dashboard
  updateDashboard();
  updateTransactionsTable();
  updateCategoriesDisplay();
  updateReports();

  // Tampilkan pesan selamat datang
  showMessage(
    "Selamat datang di DokuTracker! Mulai kelola keuangan Anda.",
    "success"
  );
});

// Fungsi untuk menyimpan data ke localStorage
function saveDataToStorage() {
  localStorage.setItem(
    "dokutracker_transactions",
    JSON.stringify(transactions)
  );
  localStorage.setItem("dokutracker_categories", JSON.stringify(categories));
}

// Fungsi untuk memuat data dari localStorage
function loadDataFromStorage() {
  const savedTransactions = localStorage.getItem("dokutracker_transactions");
  const savedCategories = localStorage.getItem("dokutracker_categories");

  if (savedTransactions) {
    transactions = JSON.parse(savedTransactions);
  }

  if (savedCategories) {
    categories = JSON.parse(savedCategories);
  }
}

// Fungsi untuk setup event listeners
function setupEventListeners() {
  // Navigasi antar section
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const sectionId = this.getAttribute("data-section");
      switchSection(sectionId);

      // Update active nav link
      document.querySelectorAll(".nav-link").forEach((item) => {
        item.classList.remove("active");
      });
      this.classList.add("active");
    });
  });

  // Form tambah transaksi
  document
    .getElementById("transaction-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      addTransaction();
    });

  // Form tambah kategori
  document
    .getElementById("category-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      addCategory();
    });

  // Filter transaksi
  document
    .getElementById("filter-type")
    .addEventListener("change", updateTransactionsTable);
  document
    .getElementById("search-transactions")
    .addEventListener("input", updateTransactionsTable);

  // Filter laporan
  document
    .getElementById("report-period")
    .addEventListener("change", function () {
      const customPeriod = document.getElementById("custom-period");
      if (this.value === "custom") {
        customPeriod.style.display = "grid";
      } else {
        customPeriod.style.display = "none";
      }
    });

  // Generate laporan
  document
    .getElementById("generate-report")
    .addEventListener("click", updateReports);

  // Reset form transaksi
  document
    .querySelector('#transaction-form button[type="reset"]')
    .addEventListener("click", function () {
      // Reset tanggal ke hari ini
      document.getElementById("transaction-date").valueAsDate = new Date();
    });

  // Set tanggal default ke hari ini
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("transaction-date").value = today;
}

// Fungsi untuk inisialisasi UI
function initializeUI() {
  // Isi dropdown kategori
  updateCategoryDropdown();
}

// Fungsi untuk beralih antar section
function switchSection(sectionId) {
  // Sembunyikan semua section
  document.querySelectorAll(".content-section").forEach((section) => {
    section.classList.remove("active");
  });

  // Tampilkan section yang dipilih
  document.getElementById(sectionId).classList.add("active");
}

// Fungsi untuk menambah transaksi
function addTransaction() {
  // Validasi form
  const description = document
    .getElementById("transaction-description")
    .value.trim();
  const amount = parseInt(document.getElementById("transaction-amount").value);
  const categoryId = parseInt(
    document.getElementById("transaction-category").value
  );
  const date = document.getElementById("transaction-date").value;
  const type = document.querySelector(
    'input[name="transaction-type"]:checked'
  ).value;
  const method = document.getElementById("transaction-method").value;

  if (!description) {
    showMessage("Deskripsi transaksi harus diisi!", "error");
    return;
  }

  if (!amount || amount <= 0) {
    showMessage("Jumlah transaksi harus lebih dari 0!", "error");
    return;
  }

  if (!categoryId) {
    showMessage("Kategori harus dipilih!", "error");
    return;
  }

  // Cari kategori berdasarkan ID
  const category = categories.find((cat) => cat.id === categoryId);
  if (!category) {
    showMessage("Kategori tidak valid!", "error");
    return;
  }

  // Pastikan jenis transaksi sesuai dengan kategori
  if (category.type !== type) {
    showMessage(
      `Jenis transaksi harus "${
        category.type === "income" ? "Pemasukan" : "Pengeluaran"
      }" untuk kategori ini!`,
      "error"
    );
    return;
  }

  // Buat objek transaksi baru
  const newTransaction = {
    id: Date.now(), // ID unik berdasarkan timestamp
    description,
    amount,
    categoryId,
    categoryName: category.name,
    date,
    type,
    method,
    createdAt: new Date().toISOString(),
  };

  // Tambahkan ke array transaksi
  transactions.push(newTransaction);

  // Simpan ke localStorage
  saveDataToStorage();

  // Update UI
  updateDashboard();
  updateTransactionsTable();
  updateReports();

  // Reset form
  document.getElementById("transaction-form").reset();

  // Set tanggal ke hari ini
  document.getElementById("transaction-date").valueAsDate = new Date();

  // Tampilkan pesan sukses
  showMessage(`Transaksi "${description}" berhasil ditambahkan!`, "success");
}

// Fungsi untuk menambah kategori
function addCategory() {
  // Validasi form
  const name = document.getElementById("category-name").value.trim();
  const type = document.querySelector(
    'input[name="category-type"]:checked'
  ).value;
  const budget = document.getElementById("category-budget").value
    ? parseInt(document.getElementById("category-budget").value)
    : 0;
  const color = document.getElementById("category-color").value;

  if (!name) {
    showMessage("Nama kategori harus diisi!", "error");
    return;
  }

  // Cek apakah kategori dengan nama yang sama sudah ada
  const existingCategory = categories.find(
    (cat) => cat.name.toLowerCase() === name.toLowerCase() && cat.type === type
  );
  if (existingCategory) {
    showMessage(
      `Kategori "${name}" (${
        type === "income" ? "Pemasukan" : "Pengeluaran"
      }) sudah ada!`,
      "error"
    );
    return;
  }

  // Buat objek kategori baru
  const newCategory = {
    id: Date.now(), // ID unik berdasarkan timestamp
    name,
    type,
    color,
    budget,
  };

  // Tambahkan ke array kategori
  categories.push(newCategory);

  // Simpan ke localStorage
  saveDataToStorage();

  // Update UI
  updateCategoryDropdown();
  updateCategoriesDisplay();
  updateReports();

  // Reset form
  document.getElementById("category-form").reset();

  // Tampilkan pesan sukses
  showMessage(`Kategori "${name}" berhasil ditambahkan!`, "success");
}

// Fungsi untuk menghapus transaksi
function deleteTransaction(id) {
  // Konfirmasi penghapusan
  if (!confirm("Apakah Anda yakin ingin menghapus transaksi ini?")) {
    return;
  }

  // Hapus transaksi dari array
  const transactionIndex = transactions.findIndex(
    (transaction) => transaction.id === id
  );
  if (transactionIndex !== -1) {
    const deletedTransaction = transactions[transactionIndex];
    transactions.splice(transactionIndex, 1);

    // Simpan ke localStorage
    saveDataToStorage();

    // Update UI
    updateDashboard();
    updateTransactionsTable();
    updateReports();

    // Tampilkan pesan sukses
    showMessage(
      `Transaksi "${deletedTransaction.description}" berhasil dihapus!`,
      "success"
    );
  }
}

// Fungsi untuk menghapus kategori
function deleteCategory(id) {
  // Cek apakah kategori digunakan oleh transaksi
  const categoryInUse = transactions.some(
    (transaction) => transaction.categoryId === id
  );
  if (categoryInUse) {
    showMessage(
      "Kategori tidak dapat dihapus karena sedang digunakan oleh transaksi!",
      "error"
    );
    return;
  }

  // Konfirmasi penghapusan
  if (!confirm("Apakah Anda yakin ingin menghapus kategori ini?")) {
    return;
  }

  // Hapus kategori dari array
  const categoryIndex = categories.findIndex((category) => category.id === id);
  if (categoryIndex !== -1) {
    const deletedCategory = categories[categoryIndex];
    categories.splice(categoryIndex, 1);

    // Simpan ke localStorage
    saveDataToStorage();

    // Update UI
    updateCategoryDropdown();
    updateCategoriesDisplay();

    // Tampilkan pesan sukses
    showMessage(
      `Kategori "${deletedCategory.name}" berhasil dihapus!`,
      "success"
    );
  }
}

// Fungsi untuk mengupdate dropdown kategori
function updateCategoryDropdown() {
  const categorySelect = document.getElementById("transaction-category");
  const transactionType = document.querySelector(
    'input[name="transaction-type"]:checked'
  ).value;

  // Kosongkan dropdown
  categorySelect.innerHTML = "";

  // Filter kategori berdasarkan jenis transaksi
  const filteredCategories = categories.filter(
    (category) => category.type === transactionType
  );

  // Tambahkan opsi default
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "-- Pilih Kategori --";
  categorySelect.appendChild(defaultOption);

  // Tambahkan kategori ke dropdown
  filteredCategories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    categorySelect.appendChild(option);
  });

  // Update dropdown saat jenis transaksi berubah
  document
    .querySelectorAll('input[name="transaction-type"]')
    .forEach((radio) => {
      radio.addEventListener("change", updateCategoryDropdown);
    });
}

// Fungsi untuk mengupdate dashboard
function updateDashboard() {
  // Hitung saldo, pemasukan, dan pengeluaran
  let totalIncome = 0;
  let totalExpense = 0;

  // Filter transaksi bulan ini
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const monthlyTransactions = transactions.filter((transaction) => {
    const transactionDate = new Date(transaction.date);
    return (
      transactionDate.getMonth() === currentMonth &&
      transactionDate.getFullYear() === currentYear
    );
  });

  monthlyTransactions.forEach((transaction) => {
    if (transaction.type === "income") {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  // Update UI
  document.getElementById("current-balance").textContent = formatCurrency(
    totalIncome - totalExpense
  );
  document.getElementById("monthly-income").textContent =
    formatCurrency(totalIncome);
  document.getElementById("monthly-expense").textContent =
    formatCurrency(totalExpense);

  // Update transaksi terbaru
  updateRecentTransactions();
}

// Fungsi untuk mengupdate transaksi terbaru
function updateRecentTransactions() {
  const recentTransactionsBody = document.getElementById(
    "recent-transactions-body"
  );

  // Kosongkan tabel
  recentTransactionsBody.innerHTML = "";

  // Ambil 5 transaksi terbaru
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Jika tidak ada transaksi
  if (recentTransactions.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="5" class="empty-message">Belum ada transaksi. Tambahkan transaksi pertama Anda!</td>`;
    recentTransactionsBody.appendChild(row);
    return;
  }

  // Tambahkan transaksi ke tabel
  recentTransactions.forEach((transaction) => {
    const row = document.createElement("tr");

    // Format tanggal
    const date = new Date(transaction.date);
    const formattedDate = date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    // Tentukan kelas untuk jenis transaksi
    const typeClass =
      transaction.type === "income" ? "income-text" : "expense-text";
    const typeText =
      transaction.type === "income" ? "Pemasukan" : "Pengeluaran";

    row.innerHTML = `
            <td>${formattedDate}</td>
            <td>${transaction.categoryName}</td>
            <td>${transaction.description}</td>
            <td><span class="${typeClass}">${typeText}</span></td>
            <td class="${typeClass}">${formatCurrency(transaction.amount)}</td>
        `;

    recentTransactionsBody.appendChild(row);
  });
}

// Fungsi untuk mengupdate tabel transaksi
function updateTransactionsTable() {
  const transactionsBody = document.getElementById("transactions-body");
  const filterType = document.getElementById("filter-type").value;
  const searchQuery = document
    .getElementById("search-transactions")
    .value.toLowerCase();

  // Kosongkan tabel
  transactionsBody.innerHTML = "";

  // Filter transaksi
  let filteredTransactions = [...transactions];

  // Filter berdasarkan jenis
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(
      (transaction) => transaction.type === filterType
    );
  }

  // Filter berdasarkan pencarian
  if (searchQuery) {
    filteredTransactions = filteredTransactions.filter(
      (transaction) =>
        transaction.description.toLowerCase().includes(searchQuery) ||
        transaction.categoryName.toLowerCase().includes(searchQuery)
    );
  }

  // Urutkan berdasarkan tanggal (terbaru dulu)
  filteredTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

  // Jika tidak ada transaksi
  if (filteredTransactions.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="6" class="empty-message">Tidak ada transaksi yang sesuai dengan filter.</td>`;
    transactionsBody.appendChild(row);

    // Update summary
    document.getElementById("total-transactions").textContent = "0";
    document.getElementById("total-income").textContent = "Rp 0";
    document.getElementById("total-expense").textContent = "Rp 0";
    return;
  }

  // Hitung total
  let totalIncome = 0;
  let totalExpense = 0;

  // Tambahkan transaksi ke tabel
  filteredTransactions.forEach((transaction) => {
    // Update total
    if (transaction.type === "income") {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }

    // Format tanggal
    const date = new Date(transaction.date);
    const formattedDate = date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    // Tentukan kelas untuk jenis transaksi
    const typeClass =
      transaction.type === "income" ? "income-text" : "expense-text";
    const typeText =
      transaction.type === "income" ? "Pemasukan" : "Pengeluaran";

    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${formattedDate}</td>
            <td>${transaction.description}</td>
            <td>${transaction.categoryName}</td>
            <td><span class="${typeClass}">${typeText}</span></td>
            <td class="${typeClass}">${formatCurrency(transaction.amount)}</td>
            <td class="table-actions">
                <button class="action-btn delete-btn" onclick="deleteTransaction(${
                  transaction.id
                })">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        `;

    transactionsBody.appendChild(row);
  });

  // Update summary
  document.getElementById("total-transactions").textContent =
    filteredTransactions.length;
  document.getElementById("total-income").textContent =
    formatCurrency(totalIncome);
  document.getElementById("total-expense").textContent =
    formatCurrency(totalExpense);
}

// Fungsi untuk mengupdate tampilan kategori
function updateCategoriesDisplay() {
  const categoriesContainer = document.querySelector(".categories-container");

  // Kosongkan container
  categoriesContainer.innerHTML = "";

  // Jika tidak ada kategori
  if (categories.length === 0) {
    categoriesContainer.innerHTML =
      '<p class="empty-message">Belum ada kategori. Tambahkan kategori pertama Anda!</p>';

    // Update summary
    document.getElementById("total-categories").textContent = "0";
    document.getElementById("income-categories").textContent = "0";
    document.getElementById("expense-categories").textContent = "0";
    return;
  }

  // Hitung jumlah kategori per jenis
  let incomeCategories = 0;
  let expenseCategories = 0;

  // Tambahkan kategori ke container
  categories.forEach((category) => {
    // Update jumlah
    if (category.type === "income") {
      incomeCategories++;
    } else {
      expenseCategories++;
    }

    // Buat elemen kategori
    const categoryElement = document.createElement("div");
    categoryElement.className = "category-item";
    categoryElement.style.backgroundColor = category.color;
    categoryElement.style.color = getContrastColor(category.color);

    // Tentukan ikon berdasarkan jenis
    const icon = category.type === "income" ? "fa-arrow-down" : "fa-arrow-up";

    categoryElement.innerHTML = `
            <div>
                <i class="fas ${icon}"></i>
                <strong>${category.name}</strong>
                <div>${
                  category.type === "income" ? "Pemasukan" : "Pengeluaran"
                }</div>
                ${
                  category.budget > 0
                    ? `<div>Anggaran: ${formatCurrency(category.budget)}</div>`
                    : ""
                }
            </div>
            <div class="category-actions">
                <button class="action-btn delete-btn" onclick="deleteCategory(${
                  category.id
                })" style="color: ${getContrastColor(
      category.color
    )}; background: rgba(0,0,0,0.2)">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

    categoriesContainer.appendChild(categoryElement);
  });

  // Update summary
  document.getElementById("total-categories").textContent = categories.length;
  document.getElementById("income-categories").textContent = incomeCategories;
  document.getElementById("expense-categories").textContent = expenseCategories;
}

// Fungsi untuk mengupdate laporan
function updateReports() {
  const period = document.getElementById("report-period").value;
  let filteredTransactions = [...transactions];

  // Filter berdasarkan periode
  const currentDate = new Date();

  if (period === "month") {
    // Bulan ini
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    filteredTransactions = filteredTransactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return (
        transactionDate.getMonth() === currentMonth &&
        transactionDate.getFullYear() === currentYear
      );
    });
  } else if (period === "last-month") {
    // Bulan lalu
    const lastMonth =
      currentDate.getMonth() === 0 ? 11 : currentDate.getMonth() - 1;
    const year =
      currentDate.getMonth() === 0
        ? currentDate.getFullYear() - 1
        : currentDate.getFullYear();

    filteredTransactions = filteredTransactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return (
        transactionDate.getMonth() === lastMonth &&
        transactionDate.getFullYear() === year
      );
    });
  } else if (period === "year") {
    // Tahun ini
    const currentYear = currentDate.getFullYear();

    filteredTransactions = filteredTransactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return transactionDate.getFullYear() === currentYear;
    });
  } else if (period === "custom") {
    // Periode kustom
    const startDate = document.getElementById("start-date").value;
    const endDate = document.getElementById("end-date").value;

    if (startDate && endDate) {
      filteredTransactions = filteredTransactions.filter((transaction) => {
        return transaction.date >= startDate && transaction.date <= endDate;
      });
    }
  }
  // Untuk 'all' tidak perlu filter

  // Hitung statistik
  let totalIncome = 0;
  let totalExpense = 0;
  let categoryTotals = {};

  filteredTransactions.forEach((transaction) => {
    if (transaction.type === "income") {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;

      // Hitung total per kategori untuk pengeluaran
      if (!categoryTotals[transaction.categoryName]) {
        categoryTotals[transaction.categoryName] = 0;
      }
      categoryTotals[transaction.categoryName] += transaction.amount;
    }
  });

  // Cari kategori dengan pengeluaran terbanyak
  let topCategory = "-";
  let topCategoryAmount = 0;

  Object.keys(categoryTotals).forEach((categoryName) => {
    if (categoryTotals[categoryName] > topCategoryAmount) {
      topCategoryAmount = categoryTotals[categoryName];
      topCategory = categoryName;
    }
  });

  // Update UI
  document.getElementById("report-income").textContent =
    formatCurrency(totalIncome);
  document.getElementById("report-expense").textContent =
    formatCurrency(totalExpense);
  document.getElementById("report-net").textContent = formatCurrency(
    totalIncome - totalExpense
  );
  document.getElementById("report-top-category").textContent =
    topCategory !== "-"
      ? `${topCategory} (${formatCurrency(topCategoryAmount)})`
      : "-";

  // Update chart
  updateExpenseChart(categoryTotals);

  // Update category bars
  updateCategoryBars(categoryTotals);
}

// Fungsi untuk mengupdate chart pengeluaran
function updateExpenseChart(categoryTotals) {
  const chartPlaceholder = document.getElementById("expense-chart");

  // Jika tidak ada data pengeluaran
  if (Object.keys(categoryTotals).length === 0) {
    chartPlaceholder.innerHTML =
      "<p>Belum ada data pengeluaran untuk periode ini.</p>";
    return;
  }

  // Buat chart sederhana dengan div bars
  let chartHTML = '<div class="chart-bars">';

  // Cari nilai maksimum untuk skala
  const maxAmount = Math.max(...Object.values(categoryTotals));

  // Buat bar untuk setiap kategori
  Object.keys(categoryTotals).forEach((categoryName) => {
    const amount = categoryTotals[categoryName];
    const percentage = maxAmount > 0 ? (amount / maxAmount) * 100 : 0;

    // Cari warna kategori
    const category = categories.find((cat) => cat.name === categoryName);
    const color = category ? category.color : "#3498db";

    chartHTML += `
            <div class="chart-bar-item">
                <div class="chart-bar-label">
                    <span class="chart-bar-name">${categoryName}</span>
                    <span class="chart-bar-value">${formatCurrency(
                      amount
                    )}</span>
                </div>
                <div class="chart-bar-container">
                    <div class="chart-bar-fill" style="width: ${percentage}%; background-color: ${color};"></div>
                </div>
            </div>
        `;
  });

  chartHTML += "</div>";

  // Tambahkan styling untuk chart
  chartHTML += `
        <style>
            .chart-bars {
                display: flex;
                flex-direction: column;
                gap: 15px;
                margin-top: 20px;
            }
            
            .chart-bar-item {
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            
            .chart-bar-label {
                display: flex;
                justify-content: space-between;
                font-size: 0.9rem;
            }
            
            .chart-bar-name {
                font-weight: 500;
            }
            
            .chart-bar-value {
                font-weight: 600;
                color: var(--primary-color);
            }
            
            .chart-bar-container {
                height: 20px;
                background-color: #f0f0f0;
                border-radius: 10px;
                overflow: hidden;
            }
            
            .chart-bar-fill {
                height: 100%;
                border-radius: 10px;
                transition: width 1s ease;
            }
        </style>
    `;

  chartPlaceholder.innerHTML = chartHTML;
}

// Fungsi untuk mengupdate category bars
function updateCategoryBars(categoryTotals) {
  const categoryBars = document.querySelector(".category-bars");

  // Jika tidak ada data
  if (Object.keys(categoryTotals).length === 0) {
    categoryBars.innerHTML =
      '<p class="empty-message">Belum ada data pengeluaran untuk periode ini.</p>';
    return;
  }

  // Cari total pengeluaran
  const totalExpense = Object.values(categoryTotals).reduce(
    (sum, amount) => sum + amount,
    0
  );

  // Buat HTML untuk setiap kategori
  let barsHTML = "";

  Object.keys(categoryTotals).forEach((categoryName) => {
    const amount = categoryTotals[categoryName];
    const percentage = totalExpense > 0 ? (amount / totalExpense) * 100 : 0;

    // Cari warna kategori
    const category = categories.find((cat) => cat.name === categoryName);
    const color = category ? category.color : "#3498db";

    barsHTML += `
            <div class="category-bar">
                <div class="category-bar-header">
                    <span class="category-name">${categoryName}</span>
                    <span class="category-amount">${formatCurrency(
                      amount
                    )} (${percentage.toFixed(1)}%)</span>
                </div>
                <div class="bar-container">
                    <div class="bar-fill" style="width: ${percentage}%; background-color: ${color};"></div>
                </div>
            </div>
        `;
  });

  categoryBars.innerHTML = barsHTML;
}

// Fungsi untuk menampilkan pesan
function showMessage(text, type = "info") {
  const messageContainer = document.getElementById("message-container");

  // Buat elemen pesan
  const messageElement = document.createElement("div");
  messageElement.className = `message message-${type}`;

  messageElement.innerHTML = `
        <span>${text}</span>
        <button class="message-close">&times;</button>
    `;

  // Tambahkan ke container
  messageContainer.appendChild(messageElement);

  // Auto hapus setelah 5 detik
  setTimeout(() => {
    if (messageElement.parentNode) {
      messageElement.style.opacity = "0";
      messageElement.style.transform = "translateX(100%)";

      setTimeout(() => {
        if (messageElement.parentNode) {
          messageContainer.removeChild(messageElement);
        }
      }, 300);
    }
  }, 5000);

  // Event listener untuk tombol close
  messageElement
    .querySelector(".message-close")
    .addEventListener("click", function () {
      messageElement.style.opacity = "0";
      messageElement.style.transform = "translateX(100%)";

      setTimeout(() => {
        if (messageElement.parentNode) {
          messageContainer.removeChild(messageElement);
        }
      }, 300);
    });
}

// Fungsi untuk format mata uang
function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

// Fungsi untuk mendapatkan warna kontras (hitam atau putih)
function getContrastColor(hexColor) {
  // Konversi hex ke RGB
  const r = parseInt(hexColor.substr(1, 2), 16);
  const g = parseInt(hexColor.substr(3, 2), 16);
  const b = parseInt(hexColor.substr(5, 2), 16);

  // Hitung kecerahan relatif
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  // Return hitam untuk warna terang, putih untuk warna gelap
  return brightness > 128 ? "#000000" : "#ffffff";
}

// Data dummy untuk demo (jika tidak ada data)
function addSampleData() {
  if (transactions.length === 0) {
    const sampleTransactions = [
      {
        id: 1,
        description: "Gaji Bulan Desember",
        amount: 7500000,
        categoryId: 1,
        categoryName: "Gaji",
        date: new Date().toISOString().split("T")[0],
        type: "income",
        method: "transfer",
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        description: "Makan Siang Restoran",
        amount: 75000,
        categoryId: 4,
        categoryName: "Makanan",
        date: new Date().toISOString().split("T")[0],
        type: "expense",
        method: "cash",
        createdAt: new Date().toISOString(),
      },
      {
        id: 3,
        description: "Bensin Motor",
        amount: 50000,
        categoryId: 5,
        categoryName: "Transportasi",
        date: new Date(Date.now() - 86400000).toISOString().split("T")[0],
        type: "expense",
        method: "cash",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: 4,
        description: "Nonton Bioskop",
        amount: 80000,
        categoryId: 6,
        categoryName: "Hiburan",
        date: new Date(Date.now() - 2 * 86400000).toISOString().split("T")[0],
        type: "expense",
        method: "e-wallet",
        createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
      },
    ];

    transactions.push(...sampleTransactions);
    saveDataToStorage();
    updateDashboard();
    updateTransactionsTable();
    updateReports();

    showMessage(
      "Data contoh telah dimuat. Anda dapat menambahkan transaksi Anda sendiri!",
      "success"
    );
  }
}
