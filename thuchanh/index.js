let list = JSON.parse(localStorage.getItem("contacts")) || [];
let currentIndex = -1;

const form = document.getElementById("contact-form");
const tableBody = document.getElementById("contact-tbody");
const submitBtn = form.querySelector("button");

const render = () => {
  if (list.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5">Chưa có dữ liệu</td></tr>`;
    return;
  }

  tableBody.innerHTML = list.map((item, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>${item.phone}</td>
      <td>${item.email}</td>
      <td>
        <button onclick="editItem(${index})">Sửa</button>
        <button onclick="deleteItem(${index})">Xóa</button>
      </td>
    </tr>
  `).join("");
};

const save = () => {
  localStorage.setItem("contacts", JSON.stringify(list));
};

const checkInput = (name, phone, email) => {
  if (!name.trim()) {
    alert("Tên không được để trống!");
    return false;
  }

  if (name.length < 3) {
    alert("Tên phải >= 3 ký tự!");
    return false;
  }

  if (!phone.trim()) {
    alert("SĐT không được để trống!");
    return false;
  }

  if (isNaN(phone)) {
    alert("SĐT phải là số!");
    return false;
  }

  if (!email.trim()) {
    alert("Email không được để trống!");
    return false;
  }

  return true;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("contact-name").value;
  const phone = document.getElementById("contact-phone").value;
  const email = document.getElementById("contact-email").value;

  if (!checkInput(name, phone, email)) return;

  const newItem = { name, phone, email };

  if (currentIndex === -1) {
    list.push(newItem);
    alert("Thêm thành công!");
  } else {
    list[currentIndex] = newItem;
    currentIndex = -1;
    submitBtn.innerText = "Thêm";
    alert("Cập nhật thành công!");
  }

  save();
  render();
  form.reset();
});

const editItem = (index) => {
  const item = list[index];

  document.getElementById("contact-name").value = item.name;
  document.getElementById("contact-phone").value = item.phone;
  document.getElementById("contact-email").value = item.email;

  currentIndex = index;
  submitBtn.innerText = "Cập nhật";
};

const deleteItem = (index) => {
  if (!confirm("Bạn có chắc muốn xóa?")) return;

  list.splice(index, 1);
  save();
  render();

  alert("Xóa thành công!");
};

render();

window.editItem = editItem;
window.deleteItem = deleteItem;