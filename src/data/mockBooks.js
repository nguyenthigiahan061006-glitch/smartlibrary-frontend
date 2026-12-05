export const categories = [
  { id: 1, name: "Văn học Việt Nam" },
  { id: 2, name: "Thơ ca Việt Nam" },
  { id: 3, name: "Văn học Kinh điển" },
  { id: 4, name: "Giả tưởng & Khoa học" },
  { id: 5, name: "Trinh thám & Tâm lý" },
];

export const booksData = [
  {
    id: 1,
    isbn: "978-604-1-001",
    title: "Số Đỏ",
    categoryId: 1,
    totalCopies: 5,
    availableCopies: 3,
    author: "Vũ Trọng Phụng",
    description:
      "Kiệt tác trào phúng kinh điển của Vũ Trọng Phụng, phơi bày bức tranh xã hội thượng lưu rởm đời qua nhân vật Xuân Tóc Đỏ.",
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
  },
  {
    id: 2,
    isbn: "978-604-1-002",
    title: "Vợ Nhặt",
    categoryId: 1,
    totalCopies: 4,
    availableCopies: 2,
    author: "Kim Lân",
    description:
      "Truyện ngắn xúc động về tình người, khát vọng sống và niềm tin vào tương lai giữa nạn đói năm 1945.",
    coverUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
  },
  {
    id: 3,
    isbn: "978-604-1-003",
    title: "Truyện Kiều",
    categoryId: 2,
    totalCopies: 6,
    availableCopies: 5,
    author: "Nguyễn Du",
    description:
      "Tác phẩm thơ Nôm lục bát bất hủ của đại thi hào Nguyễn Du, kết tinh giá trị nhân đạo và nghệ thuật ngôn từ Việt Nam.",
    coverUrl:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
  },
  {
    id: 4,
    isbn: "978-604-1-004",
    title: "Vang Bóng Một Thời",
    categoryId: 1,
    totalCopies: 3,
    availableCopies: 0,
    author: "Nguyễn Tuân",
    description:
      "Tập truyện ngắn tài hoa khắc họa nét đẹp văn hóa truyền thống và những thú chơi thanh tao của một thời đã qua.",
    coverUrl:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400",
  },
  {
    id: 5,
    isbn: "978-604-1-005",
    title: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
    categoryId: 1,
    totalCopies: 8,
    availableCopies: 6,
    author: "Nguyễn Nhật Ánh",
    description:
      "Những trang viết trong trẻo, dung dị về tuổi thơ nghèo ở làng quê miền Trung với tình anh em và rung động đầu đời.",
    coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400",
  },
  {
    id: 6,
    isbn: "978-604-1-006",
    title: "Hàn Mạc Tử - Thơ Và Đời",
    categoryId: 2,
    totalCopies: 4,
    availableCopies: 4,
    author: "Hàn Mặc Tử",
    description:
      "Tuyển tập những vần thơ siêu thực, mãnh liệt cùng câu chuyện cuộc đời đầy bi tráng của thi sĩ tài hoa Hàn Mặc Tử.",
    coverUrl:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400",
  },
  {
    id: 7,
    isbn: "978-604-1-007",
    title: "Đất Rừng Phương Nam",
    categoryId: 1,
    totalCopies: 5,
    availableCopies: 2,
    author: "Đoàn Giỏi",
    description:
      "Hành trình phiêu lưu kỳ thú của cậu bé An qua miền sông nước Nam Bộ hào sảng, trù phú và đậm tình người.",
    coverUrl:
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400",
  },
  {
    id: 8,
    isbn: "978-604-1-008",
    title: "Chí Phèo",
    categoryId: 1,
    totalCopies: 6,
    availableCopies: 4,
    author: "Nam Cao",
    description:
      "Tác phẩm hiện thực xuất sắc về bi kịch bị cự tuyệt quyền làm người của người nông dân trước Cách mạng tháng Tám.",
    coverUrl:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400",
  },
  {
    id: 9,
    isbn: "978-604-1-009",
    title: "Mắt Biếc",
    categoryId: 1,
    totalCopies: 10,
    availableCopies: 7,
    author: "Nguyễn Nhật Ánh",
    description:
      "Câu chuyện tình đơn phương day dứt của Ngạn dành cho Hà Lan qua những mùa hoa sim tím nơi làng Đo Đo.",
    coverUrl:
      "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400",
  },
  {
    id: 10,
    isbn: "978-604-1-010",
    title: "Thơ Xuân Quỳnh",
    categoryId: 2,
    totalCopies: 4,
    availableCopies: 3,
    author: "Xuân Quỳnh",
    description:
      "Tuyển tập thơ tình sâu lắng, chân thành và giàu nữ tính với những thi phẩm nổi tiếng như Sóng, Thuyền và Biển.",
    coverUrl:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400",
  },
  {
    id: 11,
    isbn: "978-604-1-011",
    title: "Người Về Từ Sao Hỏa (The Martian)",
    categoryId: 4,
    totalCopies: 3,
    availableCopies: 1,
    author: "Andy Weir",
    description:
      "Cuộc sinh tồn nghẹt thở nhưng đầy hài hước và trí tuệ khoa học của phi hành gia Mark Watney bị bỏ lại trên sao Hỏa.",
    coverUrl:
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400",
  },
  {
    id: 12,
    isbn: "978-604-1-012",
    title: "Kiêu Hãnh Và Định Kiến",
    categoryId: 3,
    totalCopies: 5,
    availableCopies: 5,
    author: "Jane Austen",
    description:
      "Tiểu thuyết lãng mạn kinh điển nước Anh về tình yêu, gia đình và những định kiến xã hội giữa Elizabeth Bennet và ngài Darcy.",
    coverUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
  },
  {
    id: 13,
    isbn: "978-604-1-013",
    title: "1984",
    categoryId: 3,
    totalCopies: 4,
    availableCopies: 0,
    author: "George Orwell",
    description:
      "Tác phẩm phản địa đàng kinh điển cảnh báo về xã hội giám sát toàn trị và sức mạnh của sự thật tự do.",
    coverUrl:
      "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400",
  },
  {
    id: 14,
    isbn: "978-604-1-014",
    title: "Trăm Năm Cô Đơn",
    categoryId: 3,
    totalCopies: 4,
    availableCopies: 2,
    author: "Gabriel García Márquez",
    description:
      "Kiệt tác chủ nghĩa hiện thực huyền ảo kể về bảy thế hệ dòng họ Buendía tại thị trấn Macondo huyền thoại.",
    coverUrl:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400",
  },
  {
    id: 15,
    isbn: "978-604-1-015",
    title: "Điều Kỳ Diệu Của Tiệm Tạp Hóa Namiya",
    categoryId: 5,
    totalCopies: 7,
    availableCopies: 4,
    author: "Higashino Keigo",
    description:
      "Những lá thư xuyên thời gian kết nối quá khứ và hiện tại, mang lại sự chữa lành dịu dàng cho những tâm hồn lạc lối.",
    coverUrl:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400",
  },
  {
    id: 16,
    isbn: "978-604-1-016",
    title: "Chúa Tể Những Chiếc Nhẫn",
    categoryId: 4,
    totalCopies: 3,
    availableCopies: 2,
    author: "J.R.R. Tolkien",
    description:
      "Thiên sử thi giả tưởng vĩ đại nhất mọi thời đại về hành trình hủy diệt Chiếc Nhẫn Chúa tại vùng Trung Địa.",
    coverUrl:
      "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400",
  },
  {
    id: 17,
    isbn: "978-604-1-017",
    title: "Án Mạng Trên Chuyến Tàu Tốc Hành Phương Đông",
    categoryId: 5,
    totalCopies: 5,
    availableCopies: 3,
    author: "Agatha Christie",
    description:
      "Vụ án kinh điển của thám tử Hercule Poirot trên chuyến tàu bị tuyết vùi với 12 nghi phạm đầy bí ẩn.",
    coverUrl:
      "https://images.unsplash.com/photo-1587876931567-564ce588bfbd?w=400",
  },
  {
    id: 18,
    isbn: "978-604-1-018",
    title: "Tội Ác Và Hình Phạt",
    categoryId: 3,
    totalCopies: 3,
    availableCopies: 1,
    author: "Fyodor Dostoevsky",
    description:
      "Kiệt tác tâm lý – triết học sâu sắc về sự giằng xé lương tâm và con đường cứu rỗi của chàng sinh viên Raskolnikov.",
    coverUrl:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
  },
  {
    id: 19,
    isbn: "978-604-1-019",
    title: "Kẻ Nhắc Tuồng",
    categoryId: 5,
    totalCopies: 4,
    availableCopies: 2,
    author: "Donato Carrisi",
    description:
      "Tiểu thuyết trinh thám nghẹt thở theo chân chuyên gia tâm lý tội phạm Mila Vasquez truy tìm kẻ giật dây bí ẩn.",
    coverUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
  },
  {
    id: 20,
    isbn: "978-604-1-020",
    title: "Hoàng Tử Bé",
    categoryId: 3,
    totalCopies: 9,
    availableCopies: 6,
    author: "Antoine de Saint-Exupéry",
    description:
      "Cuốn sách gối đầu giường dành cho mọi lứa tuổi về tình bạn, tình yêu và những điều cốt lõi chỉ trái tim mới nhìn thấy.",
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
  },
];

export const reviewsData = [
  {
    id: 1,
    userName: "Hồ Đăng Khoa",
    rating: 5,
    comment:
      "Thủ tục mượn sách rất nhanh, sách được bọc bìa bảo vệ sạch sẽ và thơm mùi giấy mới!",
    date: "18/10/2026",
    bookTitle: "Hoàng Tử Bé",
  },
  {
    id: 2,
    userName: "Đăng Khoa",
    rating: 5,
    comment:
      "Không gian thư viện mùa thu yên tĩnh, đặt trước sách online rồi ghé quầy nhận cực tiện.",
    date: "03/11/2026",
    bookTitle: "Mắt Biếc",
  },
];
