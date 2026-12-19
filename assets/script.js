// Wulan Rent - JavaScript, DOM, Event Handling, jQuery, dan AJAX
$(function () {
  let vehicles = [];
  let bookings = JSON.parse(localStorage.getItem("wulanRentBookings") || "[]");
  let activeFilter = "Semua";
  const rupiah = value => new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  // AJAX: mengambil data kendaraan dari file JSON lokal menggunakan jQuery getJSON.
  $.getJSON("assets/vehicles.json")
    .done(function (data) {
      vehicles = data;
      renderVehicles();
      populateVehicleSelect();
      updateEstimate();
    })
    .fail(function () {
      $("#vehicleGrid").html('<p class="loading">Data kendaraan gagal dimuat. Jalankan project melalui Live Server agar AJAX dapat membaca file JSON.</p>');
      showToast("Data kendaraan gagal dimuat. Periksa koneksi atau Live Server.", true);
    });

  function renderVehicles() {
    const shown = vehicles.filter(v => activeFilter === "Semua" || v.type === activeFilter);
    const cards = shown.map(v => `
      <article class="vehicle-card">
        <div class="vehicle-image"><img src="${v.image}" alt="${escapeHTML(v.name)}" loading="lazy"><span class="vehicle-type">${v.type}</span><span class="vehicle-status ${v.available ? "" : "unavailable"}">${v.available ? "● Tersedia" : "● Disewa"}</span></div>
        <div class="vehicle-info"><div class="vehicle-top"><div><h3>${escapeHTML(v.name)}</h3><p class="vehicle-sub">${escapeHTML(v.category)}</p></div><div class="vehicle-price"><strong>${rupiah(v.price)}</strong><small>/ hari</small></div></div>
        <div class="vehicle-specs"><span>♙ ${v.capacity}</span><span>⚙ ${v.transmission}</span></div>
        <div class="vehicle-bottom"><span>${v.fuel}</span><button class="choose-vehicle" data-id="${v.id}" ${!v.available ? "disabled" : ""}>${v.available ? "Pilih kendaraan ↗" : "Tidak tersedia"}</button></div></div>
      </article>`).join("");
    $("#vehicleGrid").html(cards || '<p class="loading">Tidak ada kendaraan pada kategori ini.</p>');
    // jQuery effect: kartu muncul dengan efek fadeIn.
    $(".vehicle-card").hide().each(function(i){ $(this).delay(i*60).fadeIn(220); });
  }

  function populateVehicleSelect() {
    const options = vehicles.map(v => `<option value="${v.id}" ${!v.available ? "disabled" : ""}>${escapeHTML(v.name)} — ${rupiah(v.price)}/hari ${v.available ? "" : "(Disewa)"}</option>`).join("");
    $("#vehicleSelect").append(options);
  }
  function selectedVehicle() { return vehicles.find(v => v.id === Number($("#vehicleSelect").val())); }
  function updateEstimate() {
    const v = selectedVehicle(), days = Number($("#duration").val() || 1);
    $("#estimatedPrice").text(v ? rupiah(v.price * days) : rupiah(0));
  }
  function persist() { localStorage.setItem("wulanRentBookings", JSON.stringify(bookings)); }
  function renderBookings() {
    if (!bookings.length) {
      $("#bookingTable").html('<tr><td colspan="7" class="empty-state">Belum ada pemesanan. Yuk, buat pesanan pertamamu!</td></tr>');
      return;
    }
    $("#bookingTable").html(bookings.map(b => `<tr><td><strong>${escapeHTML(b.name)}</strong><br><small>${escapeHTML(b.phone)}</small></td><td>${escapeHTML(b.vehicle)}</td><td>${escapeHTML(b.date)}</td><td>${b.days} hari</td><td><strong>${rupiah(b.total)}</strong></td><td><span class="status-pill">Menunggu</span></td><td><button class="delete-btn" data-booking="${b.id}" aria-label="Hapus pesanan ${escapeHTML(b.name)}">Hapus ✕</button></td></tr>`).join(""));
  }
  function showToast(message, isError = false) {
    const toast = $("#toast");
    toast.text(message).toggleClass("error", isError).addClass("show");
    setTimeout(() => toast.removeClass("show"), 3200);
  }

  // Event handling + DOM: filter kategori kendaraan.
  $("#filterTabs").on("click", ".filter", function () {
    $(".filter").removeClass("active");
    $(this).addClass("active");
    activeFilter = $(this).data("filter");
    renderVehicles();
  });
  // Event delegation: tombol pilih pada kartu yang dibuat secara dinamis.
  $("#vehicleGrid").on("click", ".choose-vehicle", function () {
    $("#vehicleSelect").val($(this).data("id")).trigger("change");
    document.querySelector("#pemesanan").scrollIntoView({behavior:"smooth"});
    showToast("Kendaraan dipilih. Lengkapi formulir pemesanan.");
  });
  $("#vehicleSelect, #duration").on("change", updateEstimate);
  $("#bookingForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#customerName").val().trim();
    const phone = $("#phone").val().trim();
    const vehicle = selectedVehicle();
    const date = $("#startDate").val();
    const days = Number($("#duration").val());
    if (name.length < 3) return showToast("Nama harus diisi minimal 3 karakter.", true);
    if (!/^08[0-9]{8,11}$/.test(phone)) return showToast("Nomor WhatsApp harus diawali 08 dan berisi 10–13 digit.", true);
    if (!vehicle) return showToast("Silakan pilih kendaraan yang tersedia.", true);
    if (!date) return showToast("Tanggal mulai sewa wajib diisi.", true);
    if (date < new Date().toISOString().slice(0,10)) return showToast("Tanggal sewa tidak boleh sebelum hari ini.", true);
    const booking = {id:Date.now(),name,phone,vehicle:vehicle.name,date,days,total:vehicle.price*days};
    bookings.unshift(booking);
    persist();
    renderBookings();
    this.reset();
    $("#duration").val("1");
    updateEstimate();
    showToast("Pemesanan berhasil ditambahkan. Menunggu konfirmasi!");
    document.querySelector("#daftar-pemesanan")?.scrollIntoView({behavior:"smooth"});
    $("#bookingTable")[0].scrollIntoView({behavior:"smooth",block:"center"});
  });
  // Hapus data pemesanan dari DOM dan localStorage.
  $("#bookingTable").on("click", ".delete-btn", function () {
    const id = Number($(this).data("booking"));
    bookings = bookings.filter(b => b.id !== id);
    persist();
    renderBookings();
    showToast("Data pemesanan berhasil dihapus.");
  });

  // jQuery slideToggle untuk navigasi pada layar kecil.
  $("#menuToggle").on("click", function () { $("#navLinks").stop(true,true).slideToggle(180).toggleClass("open"); });
  $("#navLinks a").on("click", function () { if (window.innerWidth <= 650) $("#navLinks").slideUp(180).removeClass("open"); });

  const today = new Date();
  $("#startDate").attr("min", today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0"));
  renderBookings();
});