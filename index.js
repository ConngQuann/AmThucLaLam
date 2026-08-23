const subPages = [
  'RetChien.html',
  'PhoMaiThoi.html',
  'BoBien.html'
];
// list của trang món ăn
const randomButton = document.getElementById('random-btn');
// kết nối nút
randomButton.addEventListener('click', function() {
    // khi nút bấm sẽ
  const randomIndex = Math.floor(Math.random() * subPages.length);
//   chọn số ngẫu nhiên từ 1-3
  const randomPage = subPages[randomIndex];
//   lấy tên trang ngẫu nhiên của list trên
  window.location.href = randomPage;
//   tới trang ngẫu nhiên đã chọn
});

document
    .getElementById("FoodForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();
        // Lấy dữ liệu từ form
        console.log("hello")
        let FName = document.getElementById("FName").value;
        let FImg = document.getElementById("FImg").value;
        let FDes = document.getElementById("FDes").value;
        // Tạo object món
        let Food = {
            FName: FName,
            FImg: FImg,
            FDes: FDes
        };
        // Lưu vào localStorage
        localStorage.setItem("Uploaded Food", JSON.stringify(Food));
        // Thông báo
        document.getElementById("message").textContent =
            "Đã lưu món thành công!";
        // Xóa form
        document.getElementById("FoodForm").reset();
    });

