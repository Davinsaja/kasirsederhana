let total = 0;

function tambahItem() {
  let menuSelect = document.getElementById("menu");
  let nama = menuSelect.options[menuSelect.selectedIndex].text;
  let harga = parseInt(menuSelect.value);
  let jumlah = parseInt(document.getElementById("jumlah").value);

  if (!jumlah || jumlah <= 0) {
    alert("Masukkan jumlah!");
    return;
  }

  let subtotal = harga * jumlah;
  total += subtotal;

  let row = `
    <tr>
      <td>${nama}</td>
      <td>${harga}</td>
      <td>${jumlah}</td>
      <td>${subtotal}</td>
      <td><button onclick="hapusItem(this, ${subtotal})">Hapus</button></td>
    </tr>
  `;

  document.getElementById("keranjang").innerHTML += row;
  document.getElementById("total").innerText = total;

  document.getElementById("jumlah").value = "";
}

function hapusItem(btn, subtotal) {
  btn.parentElement.parentElement.remove();
  total -= subtotal;
  document.getElementById("total").innerText = total;
}

function hitungKembalian() {
  let bayar = parseInt(document.getElementById("bayar").value);

  if (!bayar || bayar < total) {
    alert("Uang tidak cukup!");
    return;
  }

  let kembalian = bayar - total;
  document.getElementById("kembalian").innerText = kembalian;
}
