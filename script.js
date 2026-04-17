/**
 * Q&H SKINLAB CLONE - ADVANCED LOGIC
 */

/// 1. DATA
let isLoggedIn = localStorage.getItem('qh_isLoggedIn') === 'true';
let currentUserName = localStorage.getItem('qh_userName') || '';

const DEFAULT_PRODUCTS = [
    { 
        id: 1, 
        brand: "Laneige", 
        name: "Water Bank Blue Hyaluronic Cream", 
        price: 850000, 
        oldPrice: 1100000, 
        discount: "23%", 
        category: "skincare", 
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80", 
        sold: 85,
        details: "Kem dưỡng ẩm Laneige Water Bank Blue Hyaluronic Cream giúp phục hồi hàng rào bảo vệ da và cấp ẩm sâu cho làn da khô, thiếu nước. Với thành phần Blue Hyaluronic Acid siêu nhỏ, sản phẩm thẩm thấu nhanh và giữ ẩm lên đến 100 giờ.",
        specs: { "Thương hiệu": "Laneige", "Xuất xứ": "Hàn Quốc", "Dung tích": "50ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 2, 
        brand: "Innisfree", 
        name: "Green Tea Seed Hyaluronic Serum", 
        price: 590000, 
        oldPrice: 750000, 
        discount: "21%", 
        category: "skincare", 
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80", 
        sold: 120,
        details: "Tinh chất dưỡng ẩm Innisfree Green Tea Seed Hyaluronic Serum chiết xuất từ hạt trà xanh Jeju giúp cấp ẩm tức thì và duy trì độ ẩm cho da suốt cả ngày dài.",
        specs: { "Thương hiệu": "Innisfree", "Xuất xứ": "Hàn Quốc", "Dung tích": "80ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 3, 
        brand: "Romand", 
        name: "Juicy Lasting Tint - Bare Grape", 
        price: 169000, 
        oldPrice: 250000, 
        discount: "32%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/romand_juicy_lasting_tint_bare_grape_1_8f8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e_master.jpg", 
        sold: 450,
        details: "Son Tint Bóng Romand Juicy Lasting Tint mang đến lớp finish căng mọng, trong trẻo như nước trái cây. Màu Bare Grape là tông hồng nude lạnh cực kỳ trendy và dễ dùng.",
        specs: { "Thương hiệu": "Romand", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "5.5g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 4, 
        brand: "Clio", 
        name: "Kill Cover Mesh Glow Cushion", 
        price: 429000, 
        oldPrice: 650000, 
        discount: "34%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/clio_kill_cover_mesh_glow_cushion_1_8f8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e_master.jpg", 
        sold: 210,
        details: "Phấn nước Clio Kill Cover Mesh Glow Cushion mang lại lớp nền căng bóng, mỏng nhẹ nhưng vẫn có độ che phủ hoàn hảo. Thiết kế dạng lưới giúp lấy phấn đều và mịn hơn.",
        specs: { "Thương hiệu": "Clio", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "15g x 2", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 5, 
        brand: "Cosrx", 
        name: "Low pH Good Morning Gel Cleanser", 
        price: 220000, 
        oldPrice: 350000, 
        discount: "37%", 
        category: "skincare", 
        image: "https://product.hstatic.net/1000284478/product/cosrx_low_ph_good_morning_gel_cleanser_1_master.jpg", 
        sold: 500,
        details: "Sữa rửa mặt Cosrx Low pH Good Morning Gel Cleanser có độ pH lý tưởng giúp làm sạch da nhẹ nhàng mà không gây khô căng, phù hợp cho mọi loại da.",
        specs: { "Thương hiệu": "Cosrx", "Xuất xứ": "Hàn Quốc", "Dung tích": "150ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 6, 
        brand: "Anua", 
        name: "Heartleaf 77% Soothing Toner", 
        price: 420000, 
        oldPrice: 550000, 
        discount: "24%", 
        category: "skincare", 
        image: "https://product.hstatic.net/1000284478/product/anua_heartleaf_77_soothing_toner_1_master.jpg", 
        sold: 340,
        details: "Nước hoa hồng Anua Heartleaf 77% Soothing Toner chứa 77% chiết xuất rau diếp cá giúp làm dịu da nhạy cảm, giảm mẩn đỏ và hỗ trợ trị mụn hiệu quả.",
        specs: { "Thương hiệu": "Anua", "Xuất xứ": "Hàn Quốc", "Dung tích": "250ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 7, 
        brand: "Hatomugi", 
        name: "Skin Conditioner Body Milk", 
        price: 155000, 
        oldPrice: 220000, 
        discount: "30%", 
        category: "bodycare", 
        image: "https://product.hstatic.net/1000284478/product/hatomugi_skin_conditioner_body_milk_1_master.jpg", 
        sold: 890,
        details: "Sữa dưỡng thể Hatomugi Skin Conditioner Body Milk chiết xuất từ hạt ý dĩ giúp dưỡng trắng da, cấp ẩm và làm mềm mịn da toàn thân.",
        specs: { "Thương hiệu": "Hatomugi", "Xuất xứ": "Nhật Bản", "Dung tích": "400ml", "Hạn sử dụng": "3 năm" }
    }
];

// Extension of product list
const PRODUCTS_EXTENDED = [
    { 
        id: 8, 
        brand: "Bioderma", 
        name: "Sensibio H2O Micellar Water", 
        price: 385000, 
        oldPrice: 495000, 
        discount: "22%", 
        category: "skincare", 
        image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=400&q=80", 
        sold: 1200,
        details: "Nước tẩy trang Bioderma Sensibio H2O Micellar Water là sản phẩm tẩy trang dịu nhẹ số 1 thế giới, giúp làm sạch bụi bẩn và lớp trang điểm mà không gây kích ứng.",
        specs: { "Thương hiệu": "Bioderma", "Xuất xứ": "Pháp", "Dung tích": "500ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 9, 
        brand: "La Roche-Posay", 
        name: "Anthelios Dry Touch Finish Mattifying Effect SPF50+", 
        price: 501000, 
        oldPrice: 590000, 
        discount: "15%", 
        category: "skincare", 
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80", 
        sold: 3200,
        details: "Kem chống nắng La Roche-Posay Anthelios Dry Touch Finish Mattifying Effect SPF50+ giúp kiểm soát dầu nhờn và bảo vệ da tối ưu trước tia UV.",
        specs: { "Thương hiệu": "La Roche-Posay", "Xuất xứ": "Pháp", "Dung tích": "50ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 10, 
        brand: "Merzy", 
        name: "The Heritage Velvet Tint", 
        price: 149000, 
        oldPrice: 230000, 
        discount: "35%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/merzy_the_heritage_velvet_tint_1_master.jpg", 
        sold: 850,
        details: "Son kem lì Merzy The Heritage Velvet Tint nằm trong bộ sưu tập Heritage mang phong cách cổ điển, chất son mịn mượt và độ bám màu cực tốt.",
        specs: { "Thương hiệu": "Merzy", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "4.5g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 11, 
        brand: "Lilybyred", 
        name: "Luv Beam Cheek", 
        price: 159000, 
        oldPrice: 220000, 
        discount: "28%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/lilybyred_luv_beam_cheek_1_master.jpg", 
        sold: 320,
        details: "Phấn má hồng Lilybyred Luv Beam Cheek với thiết kế hình trái tim cực xinh, hạt phấn mịn giúp đôi má ửng hồng tự nhiên.",
        specs: { "Thương hiệu": "Lilybyred", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "3.5g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 12, 
        brand: "G9Skin", 
        name: "White In Creamy Cushion", 
        price: 249000, 
        oldPrice: 350000, 
        discount: "29%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/g9skin_white_in_creamy_cushion_1_master.jpg", 
        sold: 150,
        details: "Phấn nước dưỡng trắng G9Skin White In Creamy Cushion giúp nâng tông da tức thì và che phủ khuyết điểm hiệu quả.",
        specs: { "Thương hiệu": "G9Skin", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "15g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 13, 
        brand: "Black Rouge", 
        name: "Air Fit Velvet Tint", 
        price: 155000, 
        oldPrice: 240000, 
        discount: "35%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/black_rouge_air_fit_velvet_tint_1_master.jpg", 
        sold: 1200,
        details: "Son kem lì Black Rouge Air Fit Velvet Tint là dòng son quốc dân với chất son xốp mịn, không gây khô môi và bảng màu cực kỳ đa dạng.",
        specs: { "Thương hiệu": "Black Rouge", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "4.5g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 14, 
        brand: "Peripera", 
        name: "Ink Velvet", 
        price: 139000, 
        oldPrice: 210000, 
        discount: "34%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/peripera_ink_velvet_1_master.jpg", 
        sold: 980,
        details: "Son kem lì Peripera Ink Velvet nổi tiếng với khả năng bám màu siêu đỉnh, chất son mướt mịn như nhung.",
        specs: { "Thương hiệu": "Peripera", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "4g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 15, 
        brand: "Romand", 
        name: "Better Than Palette", 
        price: 329000, 
        oldPrice: 480000, 
        discount: "31%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/romand_better_than_palette_1_master.jpg", 
        sold: 430,
        details: "Bảng phấn mắt Romand Better Than Palette với 10 ô màu đa dạng từ nhũ đến lì, giúp bạn dễ dàng tạo nhiều phong cách trang điểm khác nhau.",
        specs: { "Thương hiệu": "Romand", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "7.5g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 16, 
        brand: "3CE", 
        name: "Velvet Lip Tint", 
        price: 289000, 
        oldPrice: 390000, 
        discount: "26%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/3ce_velvet_lip_tint_1_master.jpg", 
        sold: 670,
        details: "Son kem lì 3CE Velvet Lip Tint mang phong cách trẻ trung, hiện đại với chất son kem mịn màng và bảng màu thời thượng.",
        specs: { "Thương hiệu": "3CE", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "4g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 17, 
        brand: "Maybelline", 
        name: "Superstay Matte Ink", 
        price: 199000, 
        oldPrice: 280000, 
        discount: "29%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/maybelline_superstay_matte_ink_1_master.jpg", 
        sold: 1500,
        details: "Son kem lì Maybelline Superstay Matte Ink thách thức mọi giới hạn với khả năng giữ màu lên đến 16 giờ, không trôi, không lem.",
        specs: { "Thương hiệu": "Maybelline", "Xuất xứ": "Mỹ", "Trọng lượng": "5ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 18, 
        brand: "L'Oreal Paris", 
        name: "Infallible 24H Fresh Wear", 
        price: 349000, 
        oldPrice: 450000, 
        discount: "22%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/loreal_infallible_24h_fresh_wear_1_master.jpg", 
        sold: 290,
        details: "Phấn nền L'Oreal Paris Infallible 24H Fresh Wear mang lại lớp nền bền màu suốt 24 giờ, mỏng nhẹ và thoáng da.",
        specs: { "Thương hiệu": "L'Oreal Paris", "Xuất xứ": "Pháp", "Trọng lượng": "9g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 19, 
        brand: "Silkygirl", 
        name: "No-Pore Blur Powder", 
        price: 119000, 
        oldPrice: 180000, 
        discount: "34%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/silkygirl_no_pore_blur_powder_1_master.jpg", 
        sold: 560,
        details: "Phấn phủ bột Silkygirl No-Pore Blur Powder giúp kiềm dầu hiệu quả và làm mờ lỗ chân lông, mang lại làn da mịn màng.",
        specs: { "Thương hiệu": "Silkygirl", "Xuất xứ": "Malaysia", "Trọng lượng": "5g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 20, 
        brand: "Lemonade", 
        name: "Want It Got It Dual Eyebrow", 
        price: 159000, 
        oldPrice: 220000, 
        discount: "28%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/lemonade_want_it_got_it_dual_eyebrow_1_master.jpg", 
        sold: 340,
        details: "Chì kẻ mày Lemonade Want It Got It Dual Eyebrow với thiết kế 2 đầu tiện lợi: 1 đầu chì kẻ và 1 đầu mascara chân mày.",
        specs: { "Thương hiệu": "Lemonade", "Xuất xứ": "Việt Nam", "Trọng lượng": "2g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 21, 
        brand: "Browit", 
        name: "Series I Eyebrow Pencil", 
        price: 129000, 
        oldPrice: 190000, 
        discount: "32%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/browit_series_i_eyebrow_pencil_1_master.jpg", 
        sold: 890,
        details: "Chì kẻ mày Browit Series I Eyebrow Pencil giúp bạn dễ dàng tạo dáng chân mày sắc nét và tự nhiên.",
        specs: { "Thương hiệu": "Browit", "Xuất xứ": "Thái Lan", "Trọng lượng": "1.2g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 22, 
        brand: "Kiss Me", 
        name: "Heroine Make Long & Curl Mascara", 
        price: 249000, 
        oldPrice: 350000, 
        discount: "29%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/kiss_me_heroine_make_mascara_1_master.jpg", 
        sold: 760,
        details: "Mascara Kiss Me Heroine Make Long & Curl nổi tiếng với khả năng làm dài và cong mi vượt trội, không lem không trôi.",
        specs: { "Thương hiệu": "Kiss Me", "Xuất xứ": "Nhật Bản", "Trọng lượng": "6g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 23, 
        brand: "Judydoll", 
        name: "Iron Mascara", 
        price: 189000, 
        oldPrice: 260000, 
        discount: "27%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/judydoll_iron_mascara_1_master.jpg", 
        sold: 450,
        details: "Mascara Judydoll Iron Mascara với đầu cọ bằng sắt độc đáo giúp chải mi tơi đều, không vón cục và cực kỳ bền màu.",
        specs: { "Thương hiệu": "Judydoll", "Xuất xứ": "Trung Quốc", "Trọng lượng": "2g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 24, 
        brand: "Zeesea", 
        name: "Palace Identity Lipstick", 
        price: 299000, 
        oldPrice: 450000, 
        discount: "34%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/zeesea_palace_identity_lipstick_1_master.jpg", 
        sold: 120,
        details: "Son thỏi Zeesea Palace Identity mang đậm phong cách cung đình Trung Hoa với thiết kế sang trọng và chất son mịn mượt.",
        specs: { "Thương hiệu": "Zeesea", "Xuất xứ": "Trung Quốc", "Trọng lượng": "3.8g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 25, 
        brand: "Colorkey", 
        name: "Airy Lip Mirror Glaze", 
        price: 179000, 
        oldPrice: 260000, 
        discount: "31%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/colorkey_airy_lip_mirror_glaze_1_master.jpg", 
        sold: 890,
        details: "Son bóng Colorkey Airy Lip Mirror Glaze mang lại đôi môi căng mọng như gương, chất son nhẹ tênh không gây bết dính.",
        specs: { "Thương hiệu": "Colorkey", "Xuất xứ": "Trung Quốc", "Trọng lượng": "2g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 26, 
        brand: "Merzy", 
        name: "Bite The Beat Mellow Tint", 
        price: 139000, 
        oldPrice: 220000, 
        discount: "37%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/merzy_bite_the_beat_mellow_tint_1_master.jpg", 
        sold: 2300,
        details: "Son kem lì Merzy Bite The Beat Mellow Tint với bảng màu tông trầm cực kỳ quyến rũ và chất son xốp mịn.",
        specs: { "Thương hiệu": "Merzy", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "4g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 27, 
        brand: "Lilybyred", 
        name: "Mood Liar Velvet Tint", 
        price: 149000, 
        oldPrice: 230000, 
        discount: "35%", 
        category: "trang-diem-moi", 
        image: "https://product.hstatic.net/1000284478/product/lilybyred_mood_liar_velvet_tint_1_master.jpg", 
        sold: 1100,
        details: "Son kem lì Lilybyred Mood Liar Velvet Tint mang lại đôi môi mịn màng như nhung với những tông màu cực kỳ tôn da.",
        specs: { "Thương hiệu": "Lilybyred", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "4g", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 28, 
        brand: "G9Skin", 
        name: "White In Milk Sun Plus", 
        price: 185000, 
        oldPrice: 280000, 
        discount: "34%", 
        category: "skincare", 
        image: "https://product.hstatic.net/1000284478/product/g9skin_white_in_milk_sun_plus_1_master.jpg", 
        sold: 540,
        details: "Kem chống nắng nâng tông G9Skin White In Milk Sun Plus giúp bảo vệ da và mang lại làn da trắng sáng tự nhiên.",
        specs: { "Thương hiệu": "G9Skin", "Xuất xứ": "Hàn Quốc", "Dung tích": "40ml", "Hạn sử dụng": "3 năm" }
    },
    { 
        id: 29, 
        brand: "Romand", 
        name: "Han All Sharp Brow", 
        price: 155000, 
        oldPrice: 220000, 
        discount: "30%", 
        category: "trang-diem-mat", 
        image: "https://product.hstatic.net/1000284478/product/romand_han_all_sharp_brow_1_master.jpg", 
        sold: 320,
        isNew: true,
        details: "Chì kẻ mày Romand Han All Sharp Brow giúp bạn dễ dàng tạo dáng chân mày tự nhiên và bền màu suốt cả ngày.",
        specs: { "Thương hiệu": "Romand", "Xuất xứ": "Hàn Quốc", "Trọng lượng": "1.5g", "Hạn sử dụng": "3 năm" }
    },
    // COMBO PRODUCTS
    {
        id: 101,
        brand: "Laneige",
        name: "Bộ Sản Phẩm Chăm Sóc Da Toàn Diện Water Bank Blue Hyaluronic Set",
        price: 1250000,
        oldPrice: 1850000,
        discount: "32%",
        category: "combo",
        image: "https://picsum.photos/seed/laneige-set/400/400",
        sold: 45,
        isNew: true,
        details: "Bộ sản phẩm dưỡng ẩm chuyên sâu gồm Kem dưỡng, Serum và Nước cân bằng dòng Water Bank Blue Hyaluronic.",
        specs: { "Thương hiệu": "Laneige", "Xuất xứ": "Hàn Quốc", "Loại da": "Mọi loại da" }
    },
    {
        id: 102,
        brand: "Angel's Liquid",
        name: "Combo Dưỡng Trắng Da Mờ Thâm Nám Glutathione + Niacinamide",
        price: 890000,
        oldPrice: 1200000,
        discount: "26%",
        category: "combo",
        image: "https://picsum.photos/seed/angels-liquid/400/400",
        sold: 120,
        details: "Sự kết hợp hoàn hảo giữa Glutathione và Niacinamide giúp dưỡng trắng da bật tông và mờ thâm nám hiệu quả.",
        specs: { "Thương hiệu": "Angel's Liquid", "Xuất xứ": "Hàn Quốc", "Dung tích": "Set 2 món" }
    },
    {
        id: 103,
        brand: "Cosrx",
        name: "Bộ Đôi Làm Sạch Sâu Và Cân Bằng Da Low pH Gel + Toner",
        price: 450000,
        oldPrice: 650000,
        discount: "31%",
        category: "combo",
        image: "https://picsum.photos/seed/cosrx-set/400/400",
        sold: 210,
        isNew: true,
        details: "Combo làm sạch dịu nhẹ cho buổi sáng, giúp da luôn tươi tắn và cân bằng độ pH.",
        specs: { "Thương hiệu": "Cosrx", "Xuất xứ": "Hàn Quốc", "Dung tích": "Set 2 món" }
    },
    {
        id: 104,
        brand: "Estee Lauder",
        name: "Combo Chống Lão Hóa Chuyên Sâu Advanced Night Repair Set",
        price: 3500000,
        oldPrice: 4800000,
        discount: "27%",
        category: "combo",
        image: "https://picsum.photos/seed/estee-lauder/400/400",
        sold: 30,
        details: "Bộ sản phẩm huyền thoại giúp phục hồi da ban đêm, giảm nếp nhăn và trẻ hóa làn da.",
        specs: { "Thương hiệu": "Estee Lauder", "Xuất xứ": "Mỹ", "Dung tích": "Set 3 món" }
    },
    {
        id: 105,
        brand: "Some By Mi",
        name: "Bộ Sản Phẩm Trị Mụn Thần Tốc AHA-BHA-PHA 30 Days Miracle",
        price: 650000,
        oldPrice: 950000,
        discount: "32%",
        category: "combo",
        image: "https://picsum.photos/seed/somebymi/400/400",
        sold: 540,
        details: "Giải pháp hoàn hảo cho làn da mụn với bộ 4 sản phẩm: Xà phòng, Toner, Serum và Kem dưỡng.",
        specs: { "Thương hiệu": "Some By Mi", "Xuất xứ": "Hàn Quốc", "Dung tích": "Set 4 món" }
    },
    {
        id: 106,
        brand: "Klairs",
        name: "Combo Dưỡng Ẩm Phục Hồi Da Supple Preparation + Rich Moist",
        price: 720000,
        oldPrice: 980000,
        discount: "27%",
        category: "combo",
        image: "https://picsum.photos/seed/klairs/400/400",
        sold: 180,
        isNew: true,
        details: "Bộ đôi làm dịu và cấp ẩm sâu cho làn da nhạy cảm, giúp da luôn mềm mại.",
        specs: { "Thương hiệu": "Klairs", "Xuất xứ": "Hàn Quốc", "Dung tích": "Set 2 món" }
    },
    {
        id: 107,
        brand: "Dior",
        name: "Bộ Quà Tặng Nước Hoa Và Dưỡng Thể J'adore Gift Set",
        price: 4200000,
        oldPrice: 5500000,
        discount: "24%",
        category: "combo",
        image: "https://picsum.photos/seed/dior/400/400",
        sold: 15,
        details: "Món quà sang trọng với hương thơm quyến rũ từ Dior J'adore và sữa dưỡng thể cùng dòng.",
        specs: { "Thương hiệu": "Dior", "Xuất xứ": "Pháp", "Dung tích": "Set 2 món" }
    },
    {
        id: 108,
        brand: "3CE",
        name: "Combo Trang Điểm Cơ Bản Stylenanda Makeup Kit",
        price: 1150000,
        oldPrice: 1600000,
        discount: "28%",
        category: "combo",
        image: "https://picsum.photos/seed/3ce-makeup/400/400",
        sold: 85,
        isNew: true,
        details: "Bộ trang điểm gồm Phấn mắt, Son môi và Phấn má hồng tông màu trendy từ 3CE.",
        specs: { "Thương hiệu": "3CE", "Xuất xứ": "Hàn Quốc", "Dung tích": "Set 3 món" }
    },
    {
        id: 109,
        brand: "Tsubaki",
        name: "Bộ Sản Phẩm Chăm Sóc Tóc Hư Tổn Premium Repair Set",
        price: 350000,
        oldPrice: 500000,
        discount: "30%",
        category: "combo",
        image: "https://picsum.photos/seed/tsubaki/400/400",
        sold: 320,
        details: "Phục hồi tóc hư tổn ngay tại nhà với bộ đôi Gội - Xả cao cấp từ Tsubaki Nhật Bản.",
        specs: { "Thương hiệu": "Tsubaki", "Xuất xứ": "Nhật Bản", "Dung tích": "Set 2 món" }
    },
    {
        id: 110,
        brand: "L'Occitane",
        name: "Combo Dưỡng Da Tay Và Môi Shea Butter Duo",
        price: 550000,
        oldPrice: 750000,
        discount: "27%",
        category: "combo",
        image: "https://picsum.photos/seed/loccitane/400/400",
        sold: 150,
        details: "Bảo vệ đôi tay và làn môi trong mùa hanh khô với chiết xuất bơ hạt mỡ trứ danh.",
        specs: { "Thương hiệu": "L'Occitane", "Xuất xứ": "Pháp", "Dung tích": "Set 2 món" }
    },
    {
        id: 111,
        brand: "Bioderma",
        name: "Bộ Sản Phẩm Làm Sạch Da Sensibio H2O + Gel Moussant",
        price: 580000,
        oldPrice: 820000,
        discount: "29%",
        category: "combo",
        image: "https://picsum.photos/seed/bioderma-set/400/400",
        sold: 410,
        isNew: true,
        details: "Làm sạch kép hoàn hảo cho da nhạy cảm với nước tẩy trang và sữa rửa mặt Bioderma.",
        specs: { "Thương hiệu": "Bioderma", "Xuất xứ": "Pháp", "Dung tích": "Set 2 món" }
    },
    {
        id: 112,
        brand: "Anessa",
        name: "Combo Chống Nắng Và Phục Hồi Da Perfect UV + Skin Milk",
        price: 690000,
        oldPrice: 950000,
        discount: "27%",
        category: "combo",
        image: "https://picsum.photos/seed/anessa-set/400/400",
        sold: 290,
        details: "Bảo vệ da tối ưu dưới ánh nắng và phục hồi độ ẩm tức thì với bộ đôi Anessa.",
        specs: { "Thương hiệu": "Anessa", "Xuất xứ": "Nhật Bản", "Dung tích": "Set 2 món" }
    },
    {
        id: 113,
        brand: "Innisfree",
        name: "Bộ Sản Phẩm Dưỡng Da Trà Xanh Green Tea Special Kit",
        price: 420000,
        oldPrice: 600000,
        discount: "30%",
        category: "combo",
        image: "https://picsum.photos/seed/innisfree-set/400/400",
        sold: 670,
        isNew: true,
        details: "Trải nghiệm trọn bộ dưỡng ẩm trà xanh Jeju nổi tiếng với kích thước dùng thử tiện lợi.",
        specs: { "Thương hiệu": "Innisfree", "Xuất xứ": "Hàn Quốc", "Dung tích": "Set 4 món mini" }
    },
    {
        id: 114,
        brand: "Laneige",
        name: "Combo Mặt Nạ Ngủ Môi Và Mặt Lip + Water Sleeping Mask",
        price: 750000,
        oldPrice: 1050000,
        discount: "29%",
        category: "combo",
        image: "https://picsum.photos/seed/laneige-sleeping/400/400",
        sold: 890,
        details: "Thức dậy với làn da và đôi môi căng mọng nhờ bộ đôi mặt nạ ngủ bán chạy nhất của Laneige.",
        specs: { "Thương hiệu": "Laneige", "Xuất xứ": "Hàn Quốc", "Dung tích": "Set 2 món" }
    },
    {
        id: 115,
        brand: "The Body Shop",
        name: "Bộ Quà Tặng Chăm Sóc Cơ Thể British Rose Gift Box",
        price: 850000,
        oldPrice: 1200000,
        discount: "29%",
        category: "combo",
        image: "https://picsum.photos/seed/bodyshop/400/400",
        sold: 140,
        isNew: true,
        details: "Hương hoa hồng Anh Quốc tinh tế trong bộ sản phẩm tắm và dưỡng thể cao cấp.",
        specs: { "Thương hiệu": "The Body Shop", "Xuất xứ": "Anh", "Dung tích": "Set 3 món" }
    }
];

// --- SYNC PRODUCTS WITH LOCALSTORAGE ---
const ALL_DEFAULT_PRODUCTS = [...DEFAULT_PRODUCTS, ...PRODUCTS_EXTENDED];
let products = JSON.parse(localStorage.getItem('qh_products')) || ALL_DEFAULT_PRODUCTS;
if (!localStorage.getItem('qh_products')) {
    localStorage.setItem('qh_products', JSON.stringify(products));
}

const magazinePosts = [
    {
        id: 1,
        title: "Bí quyết trang điểm tự nhiên như không cho nàng công sở",
        category: "makeup-tips",
        categoryName: "Bí quyết trang điểm",
        date: "06/04/2026",
        description: "Làm thế nào để có một lớp nền mỏng nhẹ, tự nhiên nhưng vẫn che được khuyết điểm? Hãy cùng khám phá các bước trang điểm đơn giản nhất.",
        thumbnail: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
        content: "Nội dung chi tiết về bí quyết trang điểm tự nhiên... <br><br> Bước 1: Làm sạch da... <br> Bước 2: Kem lót... <br> Bước 3: Phấn nước mỏng nhẹ..."
    },
    {
        id: 2,
        title: "Quy trình chăm sóc da chuyên sâu cho da dầu mụn",
        category: "skincare-tips",
        categoryName: "Chăm sóc da chuyên sâu",
        date: "05/04/2026",
        description: "Da dầu mụn cần một chế độ chăm sóc đặc biệt để kiểm soát dầu thừa và ngăn ngừa vi khuẩn gây mụn phát triển.",
        thumbnail: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
        content: "Nội dung chi tiết về chăm sóc da dầu mụn... <br><br> Sử dụng sữa rửa mặt chứa Salicylic Acid... <br> Toner không cồn... <br> Serum trị mụn..."
    },
    {
        id: 3,
        title: "Review chi tiết bộ sản phẩm dưỡng trắng da Laneige",
        category: "review",
        categoryName: "Review mỹ phẩm",
        date: "04/04/2026",
        description: "Cùng xem thử bộ sản phẩm dưỡng trắng đình đám của Laneige có thực sự hiệu quả như lời đồn hay không nhé.",
        thumbnail: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
        content: "Đánh giá chi tiết về Laneige Radian-C... <br><br> Ưu điểm: Thấm nhanh, mùi thơm nhẹ... <br> Nhược điểm: Giá hơi cao..."
    },
    {
        id: 4,
        title: "Top 5 kem chống nắng được yêu thích nhất mùa hè 2026",
        category: "top-products",
        categoryName: "Top mỹ phẩm",
        date: "03/04/2026",
        description: "Mùa hè nắng gắt, việc chọn một loại kem chống nắng phù hợp là vô cùng quan trọng để bảo vệ làn da của bạn.",
        thumbnail: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80",
        content: "Danh sách 5 kem chống nắng tốt nhất... <br><br> 1. La Roche-Posay Anthelios... <br> 2. Anessa Perfect UV..."
    }
];

// 2. STATE
let cart = JSON.parse(localStorage.getItem('qh_cart')) || [];
let filteredProducts = [...products];
let currentSlide = 0;
let currentCheckoutItems = []; // To track what's being checked out
let isDirectCheckout = false;

function removeAccents(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
}

// 3. INIT
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderFlashSale();
    renderMerzyProducts();
    renderMakeupProducts();
    renderSunCareProducts();
    renderMaskProducts();
    renderLocalBrandProducts();
    renderSkinCareSectionProducts();
    renderBodyCareProducts();
    renderHairCareProducts();
    renderMakeupSectionProducts();
    updateCartUI();
    startSlider();
    startCountdown();
    initEvents();
    
    // Check if already logged in
    if (isLoggedIn && currentUserName) {
        updateUserDisplay(currentUserName);
    }
    
    // Category Page Logic
    if (window.location.pathname.includes('category.html')) {
        handleCategoryPage();
    }
    
    // Magazine Page Logic
    if (window.location.pathname.includes('magazine.html')) {
        handleMagazinePage();
    }

    // Magazine Detail Logic
    if (window.location.pathname.includes('magazine-detail.html')) {
        handleMagazineDetailPage();
    }
});

// 3.1 CATEGORY PAGE LOGIC
function handleCategoryPage() {
    const params = new URLSearchParams(window.location.search);
    const type = params.get('type') || 'all';
    const q = params.get('q') || '';
    const brandParam = params.get('brand') || '';
    
    const categoryMap = {
        'trang-diem': { title: 'TRANG ĐIỂM', banner: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80' },
        'skincare': { title: 'CHĂM SÓC DA', banner: 'https://images.unsplash.com/photo-1570172619384-210fa1de8bd8?auto=format&fit=crop&w=1200&q=80' },
        'bodycare': { title: 'CHĂM SÓC CƠ THỂ', banner: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=80' },
        'haircare': { title: 'CHĂM SÓC TÓC', banner: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80' },
        'perfume': { title: 'NƯỚC HOA', banner: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=80' },
        'brands': { title: 'THƯƠNG HIỆU', banner: 'https://images.unsplash.com/photo-1596462502278-27bfad450526?auto=format&fit=crop&w=1200&q=80' },
        'magazine': { title: 'TẠP CHÍ LÀM ĐẸP', banner: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80' },
        'new': { title: 'SẢN PHẨM MỚI', banner: 'https://images.unsplash.com/photo-1596462502278-27bfad450526?auto=format&fit=crop&w=1200&q=80' },
        'combo': { title: 'COMBO CHĂM DA', banner: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=80' }
    };

    let config = categoryMap[type] || { title: 'TẤT CẢ SẢN PHẨM', banner: 'https://images.unsplash.com/photo-1596462502278-27bfad450526?auto=format&fit=crop&w=1200&q=80' };

    if (q) {
        config = { title: `KẾT QUẢ TÌM KIẾM: "${q}"`, banner: 'https://images.unsplash.com/photo-1596462502278-27bfad450526?auto=format&fit=crop&w=1200&q=80' };
    } else if (brandParam) {
        config = { title: `THƯƠNG HIỆU: ${brandParam.toUpperCase()}`, banner: 'https://images.unsplash.com/photo-1596462502278-27bfad450526?auto=format&fit=crop&w=1200&q=80' };
    }

    // Update UI
    const titleEl = document.getElementById('categoryTitle');
    const bannerEl = document.getElementById('categoryBanner');
    const breadcrumbEl = document.getElementById('breadcrumbCategory');
    const breadcrumbContainer = document.querySelector('.breadcrumb');
    const gridEl = document.getElementById('categoryProductGrid');
    const countEl = document.getElementById('productCount');

    if (titleEl) titleEl.innerText = config.title;
    if (bannerEl) bannerEl.style.backgroundImage = `url('${config.banner}')`;
    if (breadcrumbEl) breadcrumbEl.innerText = config.title;

    const sidebarEl = document.querySelector('.category-sidebar');
    const layoutEl = document.querySelector('.category-layout');

    // Hide breadcrumbs and banner if searching
    if (q) {
        if (breadcrumbContainer) breadcrumbContainer.style.display = 'none';
        if (bannerEl) bannerEl.style.display = 'none';
        if (sidebarEl) sidebarEl.style.display = 'none';
        if (layoutEl) layoutEl.style.gridTemplateColumns = '1fr';
        if (gridEl) gridEl.style.gridTemplateColumns = 'repeat(5, 1fr)';
    } else {
        if (breadcrumbContainer) breadcrumbContainer.style.display = 'block';
        if (bannerEl) bannerEl.style.display = 'flex';
        if (sidebarEl) sidebarEl.style.display = 'block';
        if (layoutEl) layoutEl.style.gridTemplateColumns = '280px 1fr';
        if (gridEl) gridEl.style.gridTemplateColumns = 'repeat(4, 1fr)';
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput && q) {
        searchInput.value = q;
    }

    // Filter Products (Base list for sidebar to work on)
    let filtered = products;
    if (q) {
        const query = q.toLowerCase().trim();
        const queryNoAccent = removeAccents(query);
        filtered = products.filter(p => {
            const name = p.name.toLowerCase();
            const brand = p.brand.toLowerCase();
            const category = p.category.toLowerCase();
            const details = (p.details || "").toLowerCase();
            
            if (name.includes(query) || brand.includes(query) || category.includes(query) || details.includes(query)) return true;
            if (removeAccents(name).includes(queryNoAccent) || removeAccents(brand).includes(queryNoAccent) || removeAccents(category).includes(queryNoAccent) || removeAccents(details).includes(queryNoAccent)) return true;
            return false;
        });
    } else if (type === 'new') {
        filtered = products.filter(p => p.isNew);
    } else if (type === 'combo') {
        filtered = products.filter(p => p.category === 'combo');
    } else if (type !== 'all' && type !== 'brands' && type !== 'magazine') {
        filtered = products.filter(p => p.category === type || p.category.startsWith(type + '-'));
    }

    // Initial render
    if (gridEl) {
        gridEl.innerHTML = filtered.map(p => createProductCard(p)).join('');
    }
    if (countEl) countEl.innerText = filtered.length;

    // SIDEBAR FILTER LOGIC
    const brandCheckboxes = document.querySelectorAll('.brand-checkbox');
    const priceCheckboxes = document.querySelectorAll('.price-checkbox');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const applyPriceBtn = document.getElementById('applyPriceBtn');

    // Sync brandParam with checkboxes
    if (brandParam) {
        brandCheckboxes.forEach(cb => {
            if (cb.value.toLowerCase() === brandParam.toLowerCase()) {
                cb.checked = true;
            }
        });
    }

    function applySidebarFilters() {
        const selectedBrands = Array.from(brandCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value.toLowerCase());
        
        const selectedPriceRanges = Array.from(priceCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value.split('-').map(Number));

        const minPrice = parseInt(minPriceInput.value) || 0;
        const maxPrice = parseInt(maxPriceInput.value) || 999999999;

        let sidebarFiltered = filtered;

        // Filter by Brand
        if (selectedBrands.length > 0) {
            sidebarFiltered = sidebarFiltered.filter(p => selectedBrands.includes(p.brand.toLowerCase()));
        }

        // Filter by Price Range (Checkboxes)
        if (selectedPriceRanges.length > 0) {
            sidebarFiltered = sidebarFiltered.filter(p => {
                return selectedPriceRanges.some(range => p.price >= range[0] && p.price <= range[1]);
            });
        }

        // Filter by Custom Price Range (Inputs) - only if inputs are used
        if (minPriceInput.value || maxPriceInput.value) {
            sidebarFiltered = sidebarFiltered.filter(p => p.price >= minPrice && p.price <= maxPrice);
        }

        if (gridEl) {
            gridEl.innerHTML = sidebarFiltered.map(p => createProductCard(p)).join('');
        }
        if (countEl) countEl.innerText = sidebarFiltered.length;
    }

    brandCheckboxes.forEach(cb => cb.addEventListener('change', applySidebarFilters));
    priceCheckboxes.forEach(cb => cb.addEventListener('change', applySidebarFilters));
    if (applyPriceBtn) {
        applyPriceBtn.addEventListener('click', applySidebarFilters);
    }

    const clearFiltersBtn = document.getElementById('clearFiltersBtn');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            brandCheckboxes.forEach(cb => cb.checked = false);
            priceCheckboxes.forEach(cb => cb.checked = false);
            minPriceInput.value = '';
            maxPriceInput.value = '';
            applySidebarFilters();
        });
    }

    // Apply filters initially (in case brandParam is present)
    applySidebarFilters();
}

// 3.2 MAGAZINE PAGE LOGIC
function handleMagazinePage() {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get('topic') || 'all';
    
    renderMagazinePosts(topic);
    
    // Sidebar active state
    const sidebarItems = document.querySelectorAll('.mag-sidebar-item');
    sidebarItems.forEach(item => {
        if (item.dataset.topic === topic) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
        
        item.addEventListener('click', () => {
            const newTopic = item.dataset.topic;
            window.history.pushState({}, '', `magazine.html?topic=${newTopic}`);
            
            sidebarItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            renderMagazinePosts(newTopic);
        });
    });
}

function renderMagazinePosts(topic) {
    const grid = document.getElementById('magazineGrid');
    const titleEl = document.getElementById('magazineTitle');
    const breadcrumbEl = document.getElementById('breadcrumbTopic');
    
    if (!grid) return;
    
    let filtered = magazinePosts;
    let title = "TẤT CẢ BÀI VIẾT";
    
    if (topic !== 'all') {
        filtered = magazinePosts.filter(p => p.category === topic);
        if (filtered.length > 0) {
            title = filtered[0].categoryName.toUpperCase();
        }
    }
    
    if (titleEl) titleEl.innerText = title;
    if (breadcrumbEl) breadcrumbEl.innerText = topic === 'all' ? 'Tất cả' : title;
    
    grid.innerHTML = filtered.map(post => `
        <div class="magazine-card" onclick="location.href='magazine-detail.html?id=${post.id}'">
            <div class="mag-card-img">
                <img src="${post.thumbnail}" alt="${post.title}" referrerPolicy="no-referrer">
            </div>
            <div class="mag-card-body">
                <div class="mag-card-date">${post.date}</div>
                <h3 class="mag-card-title">${post.title}</h3>
                <p class="mag-card-desc">${post.description}</p>
                <span class="mag-card-more">Xem chi tiết &rarr;</span>
            </div>
        </div>
    `).join('');
}

function handleMagazineDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const post = magazinePosts.find(p => p.id === id);
    
    if (!post) {
        document.getElementById('magazineDetailContent').innerHTML = "<h3>Không tìm thấy bài viết</h3>";
        return;
    }
    
    document.getElementById('magDetailTitle').innerText = post.title;
    document.getElementById('magDetailDate').innerText = post.date;
    document.getElementById('magDetailCategory').innerText = post.categoryName;
    document.getElementById('magDetailThumbnail').src = post.thumbnail;
    document.getElementById('magDetailBody').innerHTML = post.content;
    document.getElementById('breadcrumbPostTitle').innerText = post.title;
}

// 4. RENDER
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.innerHTML = filteredProducts.map(p => createProductCard(p)).join('');
}

function renderFlashSale() {
    const grid = document.getElementById('flashSaleGrid');
    if (!grid) return;

    // Show products with high discount for flash sale
    const flashSaleItems = products.filter(p => parseInt(p.discount) > 30).slice(0, 5);
    grid.innerHTML = flashSaleItems.map(p => createProductCard(p, true)).join('');
}

function renderMerzyProducts() {
    const grid = document.getElementById('merzyProductsGrid');
    if (!grid) return;

    const merzyItems = products.filter(p => p.brand === 'Merzy').slice(0, 8);
    grid.innerHTML = merzyItems.map(p => createProductCard(p)).join('');
}

function renderMakeupProducts() {
    const grid = document.getElementById('makeupGrid');
    if (!grid) return;

    const makeupItems = products.filter(p => p.category.startsWith('trang-diem')).slice(0, 5);
    grid.innerHTML = makeupItems.map(p => createProductCard(p)).join('');
}

function renderSunCareProducts() {
    const grid = document.getElementById('sunCareGrid');
    if (!grid) return;
    
    const sunCareItems = products.filter(p => p.name.toLowerCase().includes('sun') || p.name.toLowerCase().includes('chống nắng')).slice(0, 5);
    grid.innerHTML = sunCareItems.map(p => createProductCard(p)).join('');
}

function renderMaskProducts() {
    const grid = document.getElementById('maskGrid');
    if (!grid) return;
    
    const maskItems = products.filter(p => p.name.toLowerCase().includes('mask') || p.name.toLowerCase().includes('mặt nạ')).slice(0, 5);
    grid.innerHTML = maskItems.map(p => createProductCard(p)).join('');
}

function renderLocalBrandProducts() {
    const grid = document.getElementById('localBrandGrid');
    if (!grid) return;
    
    // Mocking local brands for now
    const localItems = products.filter(p => ['Lemonade', 'Cocoon'].includes(p.brand)).slice(0, 5);
    grid.innerHTML = localItems.map(p => createProductCard(p)).join('');
}

function renderSkinCareSectionProducts() {
    const grid = document.getElementById('skinCareSectionGrid');
    if (!grid) return;
    
    const skincareItems = products.filter(p => p.category === 'skincare').slice(0, 5);
    grid.innerHTML = skincareItems.map(p => createProductCard(p)).join('');
}

function renderBodyCareProducts() {
    const grid = document.getElementById('bodyCareGrid');
    if (!grid) return;
    const items = products.filter(p => p.category === 'bodycare').slice(0, 5);
    grid.innerHTML = items.map(p => createProductCard(p)).join('');
}

function renderHairCareProducts() {
    const grid = document.getElementById('hairCareGrid');
    if (!grid) return;
    const items = products.filter(p => p.category === 'haircare').slice(0, 5);
    grid.innerHTML = items.map(p => createProductCard(p)).join('');
}

function renderMakeupSectionProducts() {
    const grid = document.getElementById('makeupSectionGrid');
    if (!grid) return;
    const items = products.filter(p => p.category.startsWith('trang-diem')).slice(0, 5);
    grid.innerHTML = items.map(p => createProductCard(p)).join('');
}

function createProductCard(p, isFlashSale = false) {
    const progress = Math.min(100, Math.floor((p.sold / 1000) * 100));
    return `
        <div class="product-card" onclick="goToDetail(${p.id})">
            ${isFlashSale ? `<div class="badge-discount">-${p.discount}</div>` : ''}
            <div class="product-img-wrap">
                <img src="${p.image}" alt="${p.name}" referrerPolicy="no-referrer">
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                </button>
            </div>
            <p class="product-brand">${p.brand}</p>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-price-wrap">
                <span class="price-current">${p.price.toLocaleString()}đ</span>
                ${isFlashSale ? `<span class="price-old">${p.oldPrice.toLocaleString()}đ</span>` : ''}
            </div>
            ${isFlashSale ? `
                <div class="flash-progress">
                    <div class="progress-bar" style="width: ${progress}%"></div>
                    <div class="progress-text">Đã bán ${p.sold}</div>
                </div>
            ` : ''}
        </div>
    `;
}

window.goToDetail = function(id) {
    const p = products.find(item => item.id === id);
    if (p) {
        localStorage.setItem('selectedProductId', p.id);
        localStorage.setItem('selectedProductName', p.name);
        localStorage.setItem('selectedProductImage', p.image);
        window.location.href = 'product-detail.html';
    }
};

// 5. CART LOGIC
window.addToCart = function(id, quantity) {
    // If quantity is not provided, check for qtyInput (for product detail page)
    if (quantity === undefined) {
        const qtyInput = document.getElementById('qtyInput');
        quantity = qtyInput ? parseInt(qtyInput.value) : 1;
    }

    const product = products.find(p => p.id == id);
    const existing = cart.find(item => item.id == id);

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ ...product, quantity: quantity });
    }

    saveCart();
    updateCartUI();
    showToast(`Đã thêm ${product.name} vào giỏ hàng!`);
    openCart();
};

window.buyNow = function(id) {
    const qtyInput = document.getElementById('qtyInput');
    const quantity = qtyInput ? parseInt(qtyInput.value) : 1;
    
    const product = products.find(p => p.id == id);
    if (!product) return;

    // Set as direct checkout (don't add to cart)
    currentCheckoutItems = [{ ...product, quantity: quantity }];
    isDirectCheckout = true;

    // Trigger checkout
    closeCart();
    renderCheckoutSummary();
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutSuccess = document.getElementById('checkoutSuccess');
    const checkoutQR = document.getElementById('checkoutQR');
    
    if (checkoutOverlay) {
        checkoutOverlay.classList.add('active');
        if (checkoutForm) checkoutForm.style.display = 'block';
        if (checkoutSuccess) checkoutSuccess.style.display = 'none';
        if (checkoutQR) checkoutQR.style.display = 'none';
    }
};

window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
};

function saveCart() {
    localStorage.setItem('qh_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const itemsList = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');

    const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
    badge.innerText = totalQty;

    if (itemsList) {
        itemsList.innerHTML = cart.map(item => `
            <div class="cart-item" style="display:flex; gap:15px; margin-bottom:20px; border-bottom:1px solid var(--border); padding-bottom:15px;">
                <img src="${item.image}" style="width:60px; height:60px; object-fit:contain; border-radius:4px;" referrerPolicy="no-referrer">
                <div style="flex:1;">
                    <p style="font-size:13px; font-weight:600; margin-bottom:5px;">${item.name}</p>
                    <p style="font-size:12px; color:var(--red); font-weight:800;">${item.price.toLocaleString()}đ x ${item.quantity}</p>
                    <span style="font-size:11px; color:#999; cursor:pointer;" onclick="removeFromCart(${item.id})">Xóa khỏi giỏ</span>
                </div>
            </div>
        `).join('');
    }

    const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    if (totalEl) totalEl.innerText = total.toLocaleString() + 'đ';
}

// 6. SLIDER
function startSlider() {
    const slides = document.querySelectorAll('.slide-item');
    if (slides.length === 0) return;
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 4000);
}

// 7. COUNTDOWN
function startCountdown() {
    const target = new Date().getTime() + (3 * 60 * 60 * 1000); // 3h from now
    
    setInterval(() => {
        const now = new Date().getTime();
        const diff = target - now;

        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        const hEl = document.getElementById('hours');
        const mEl = document.getElementById('mins');
        const sEl = document.getElementById('secs');

        if (hEl) hEl.innerText = h.toString().padStart(2, '0');
        if (mEl) mEl.innerText = m.toString().padStart(2, '0');
        if (sEl) sEl.innerText = s.toString().padStart(2, '0');
    }, 1000);
}

// 8. EVENTS
function initEvents() {
    // Sticky Header Logic
    const stickyHeader = document.getElementById('stickyHeader');
    if (stickyHeader) {
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                // Scrolling down (Swiping up) -> Hide
                stickyHeader.classList.add('header-hidden');
                stickyHeader.classList.remove('header-visible');
            } else {
                // Scrolling up (Pulling down) -> Show
                stickyHeader.classList.remove('header-hidden');
                stickyHeader.classList.add('header-visible');
            }
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        }, false);
    }

    // Search
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput && searchResults) {
        const performSearch = () => {
            const q = searchInput.value.trim();
            if (q) {
                if (searchResults) searchResults.style.display = 'none';
                window.location.href = `category.html?q=${encodeURIComponent(q)}`;
            }
        };

        if (searchBtn) {
            searchBtn.addEventListener('click', (e) => {
                const q = searchInput.value.trim();
                if (!q) {
                    searchInput.focus();
                    searchInput.dispatchEvent(new Event('input'));
                } else {
                    performSearch();
                }
            });
        }

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        searchInput.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase().trim();
            const qNoAccent = removeAccents(q);
            
            if (q.length < 1) {
                searchResults.style.display = 'none';
                return;
            }

            const matches = products.filter(p => {
                const name = p.name.toLowerCase();
                const nameNoAccent = removeAccents(name);
                const brand = p.brand.toLowerCase();
                const brandNoAccent = removeAccents(brand);
                const category = p.category.toLowerCase();
                const categoryNoAccent = removeAccents(category);
                const details = (p.details || "").toLowerCase();
                const detailsNoAccent = removeAccents(details);
                
                // Check with accents
                if (name.includes(q) || brand.includes(q) || category.includes(q) || details.includes(q)) return true;
                
                // Check without accents
                if (nameNoAccent.includes(qNoAccent) || brandNoAccent.includes(qNoAccent) || categoryNoAccent.includes(qNoAccent) || detailsNoAccent.includes(qNoAccent)) return true;

                return false;
            }).slice(0, 10);

            if (matches.length > 0) {
                searchResults.innerHTML = matches.map(p => `
                    <div class="search-result-item" onclick="goToDetail(${p.id})">
                        <img src="${p.image}" alt="${p.name}" referrerPolicy="no-referrer">
                        <div class="search-result-info">
                            <div class="search-result-name">${p.name}</div>
                            <div class="search-result-price">${p.price.toLocaleString()}đ</div>
                        </div>
                    </div>
                `).join('');
                searchResults.style.display = 'block';
            } else {
                searchResults.innerHTML = '<div style="padding: 15px; font-size: 13px; color: #999; text-align: center;">Không tìm thấy sản phẩm</div>';
                searchResults.style.display = 'block';
            }
        });

        // Hide search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    // Cart Drawer
    const cartTrigger = document.getElementById('cartTrigger');
    const closeCartBtn = document.getElementById('closeCart');
    if (cartTrigger) cartTrigger.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);

    // Login Modal
    const accountTrigger = document.getElementById('accountTrigger');
    const loginModal = document.getElementById('loginModalOverlay');
    const closeLogin = document.getElementById('closeLogin');
    const cartDrawer = document.getElementById('cartDrawer');

    const loginView = document.getElementById('loginView');
    const registerView = document.getElementById('registerView');
    const toRegister = document.getElementById('toRegister');
    const toLogin = document.getElementById('toLogin');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (accountTrigger) {
        accountTrigger.addEventListener('click', () => {
            if (isLoggedIn) {
                const profileOverlay = document.getElementById('profileOverlay');
                if (profileOverlay) {
                    profileOverlay.style.display = 'flex';
                    profileOverlay.classList.add('active');
                    // Reset to first tab
                    if (window.switchProfileTab) window.switchProfileTab('info');
                }
            } else {
                if (loginModal) {
                    // Reset to login view when opening
                    if (loginView) loginView.style.display = 'block';
                    if (registerView) registerView.style.display = 'none';
                    loginModal.classList.add('active');
                }
            }
        });
    }

    if (loginModal) {
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });
    }

    if (closeLogin) {
        closeLogin.addEventListener('click', () => {
            if (loginModal) loginModal.classList.remove('active');
        });
    }

    if (toRegister) {
        toRegister.addEventListener('click', () => {
            if (loginView) loginView.style.display = 'none';
            if (registerView) registerView.style.display = 'block';
        });
    }

    if (toLogin) {
        toLogin.addEventListener('click', () => {
            if (loginView) loginView.style.display = 'block';
            if (registerView) registerView.style.display = 'none';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userInput = loginForm.querySelector('input[type="text"]');
            const passInput = loginForm.querySelector('input[type="password"]');
            
            const user = userInput.value;
            const pass = passInput ? passInput.value : '';

            // ADMIN LOGIN CHECK
            const adminPass = localStorage.getItem('adminPass') || '123456';
            if (user === 'admin' && pass === adminPass) {
                sessionStorage.setItem('adminLoggedIn', 'true');
                updateUserDisplay('admin');
                showToast('Chào mừng Admin trở lại!');
                if (loginModal) loginModal.classList.remove('active');
                return;
            }

            const name = user.split('@')[0];
            updateUserDisplay(name);
            showToast('Chào mừng bạn đã trở lại với Q&H SKINLAB!');
            if (loginModal) loginModal.classList.remove('active');
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = registerForm.querySelector('input[type="text"]');
            const name = nameInput.value;
            updateUserDisplay(name);
            showToast('Đăng ký thành công! Hãy kiểm tra email để xác nhận');
            if (loginModal) loginModal.classList.remove('active');
        });
    }

    // PROFILE TAB LOGIC
    window.switchProfileTab = function(tabId) {
        // Update menu items
        const menuItems = document.querySelectorAll('.profile-menu-item');
        menuItems.forEach(item => {
            if (item.getAttribute('data-tab') === tabId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update tab panes
        const panes = document.querySelectorAll('.profile-tab-pane');
        panes.forEach(pane => {
            if (pane.id === 'tab-' + tabId) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });

        // Special logic for orders
        if (tabId === 'orders') {
            renderProfileOrders();
        }
    };

    window.logoutUser = function() {
        isLoggedIn = false;
        currentUserName = '';
        localStorage.removeItem('qh_isLoggedIn');
        localStorage.removeItem('qh_userName');
        sessionStorage.removeItem('adminLoggedIn');
        
        const display = document.getElementById('userNameDisplay');
        const adminBtn = document.getElementById('adminPanelBtn');
        const profileOverlay = document.getElementById('profileOverlay');
        
        if (display) display.style.display = 'none';
        if (adminBtn) adminBtn.style.display = 'none';
        if (profileOverlay) {
            profileOverlay.classList.remove('active');
            profileOverlay.style.display = 'none';
        }
        
        showToast('Đã đăng xuất thành công');
        location.reload(); // Reload to reset state
    };

    window.switchOrderTab = function(el, status) {
        document.querySelectorAll('.order-tab').forEach(tab => tab.classList.remove('active'));
        el.classList.add('active');
        renderProfileOrders(status);
    };

    function renderProfileOrders(statusFilter = 'Chờ xác nhận') {
        const ordersList = document.getElementById('profileOrdersList');
        if (!ordersList) return;

        let orders = JSON.parse(localStorage.getItem('qh_orders') || '[]');
        
        // Filter by status
        orders = orders.filter(o => (o.status || 'Chờ xác nhận') === statusFilter);
        
        if (orders.length === 0) {
            ordersList.innerHTML = '<div style="color: #888; text-align: center; padding: 60px 20px;">' +
                                   '<svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ddd" stroke-width="1.5" style="margin-bottom: 15px;"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>' +
                                   '<div style="font-size: 15px; font-weight: 500;">Bạn chưa đặt mua sản phẩm nào!</div>' +
                                   '</div>';
            return;
        }

        let html = '<div style="display: flex; flex-direction: column; gap: 15px;">';
        orders.forEach(order => {
            const statusColor = order.status === 'Đã huỷ' ? '#e74c3c' : (order.status === 'Đã giao' ? '#27ae60' : '#f39c12');
            
            html += `
                <div style="border: 1px solid #eee; border-radius: 8px; padding: 20px; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.02);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 15px; border-bottom: 1px solid #f9f9f9; padding-bottom: 12px; align-items: center;">
                        <span style="font-weight: 700; color: #333; font-size: 15px;">Đơn hàng #${order.id}</span>
                        <span style="color: ${statusColor}; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">${order.status || 'Chờ xác nhận'}</span>
                    </div>
                    
                    <!-- Order Items -->
                    <div style="margin-bottom: 15px;">
                        ${(order.items || []).map(item => `
                            <div style="display: flex; gap: 12px; margin-bottom: 10px; align-items: center;">
                                <img src="${item.image}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px; border: 1px solid #f0f0f0;" referrerPolicy="no-referrer">
                                <div style="flex: 1;">
                                    <div style="font-size: 14px; font-weight: 600; color: #444;">${item.name}</div>
                                    <div style="font-size: 12px; color: #888;">x${item.quantity} - ${item.price.toLocaleString()}đ</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: flex-end; padding-top: 12px; border-top: 1px dotted #eee;">
                        <div style="font-size: 12px; color: #999;">Ngày đặt: ${order.date}</div>
                        <div style="text-align: right;">
                            <span style="font-size: 13px; color: #666;">Thành tiền: </span>
                            <b style="color: var(--red); font-size: 18px;">${order.total}</b>
                        </div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        ordersList.innerHTML = html;
    }

    // ADMIN REDIRECT
    const adminPanelBtn = document.getElementById('adminPanelBtn');
    if (adminPanelBtn) {
        adminPanelBtn.addEventListener('click', () => {
            window.location.href = 'admin.html';
        });
    }

    // WEB CONFIG & THEME
    function applyWebConfig() {
        const hotline = localStorage.getItem('qh_hotline') || '1900 636 510';
        const email = localStorage.getItem('qh_email') || 'contact@qhskinlab.com';
        
        const hHeader = document.getElementById('headerHotline');
        const hFooter = document.getElementById('footerHotline');
        const eFooter = document.getElementById('footerEmail');

        if (hHeader) hHeader.textContent = `Hotline: ${hotline}`;
        if (hFooter) hFooter.textContent = hotline;
        if (eFooter) eFooter.textContent = email;
    }

    function applyTheme(theme) {
        document.body.className = '';
        if (theme !== 'default') {
            document.body.classList.add(theme);
        }
    }

    applyWebConfig();
    applyTheme(localStorage.getItem('qh_theme') || 'default');

    // CHECKOUT LOGIC
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutSummaryItems = document.getElementById('checkoutSummaryItems');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Giỏ hàng của bạn đang trống!');
                return;
            }
            currentCheckoutItems = [...cart];
            isDirectCheckout = false;
            closeCart();
            renderCheckoutSummary();
            checkoutOverlay.classList.add('active');
            if (checkoutForm) checkoutForm.style.display = 'block';
            const checkoutSuccess = document.getElementById('checkoutSuccess');
            const checkoutQR = document.getElementById('checkoutQR');
            if (checkoutSuccess) checkoutSuccess.style.display = 'none';
            if (checkoutQR) checkoutQR.style.display = 'none';
        });
    }

    // Initialize Checkout Form Listeners
    function initCheckoutListeners() {
        const checkoutForm = document.getElementById('checkoutForm');
        const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
        const checkoutOverlay = document.getElementById('checkoutOverlay');

        if (closeCheckoutBtn && checkoutOverlay) {
            closeCheckoutBtn.addEventListener('click', () => {
                checkoutOverlay.classList.remove('active');
            });
        }

        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('orderName').value;
                const phone = document.getElementById('orderPhone').value;
                const email = document.getElementById('orderEmail').value;
                const address = document.getElementById('orderAddress').value;
                const note = document.getElementById('orderNote').value;
                const payment = document.getElementById('orderPaymentMethod').value;
                
                const total = currentCheckoutItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
                const orderId = Math.floor(Math.random() * 1000000);

                const completeOrder = () => {
                    const newOrder = {
                        id: orderId,
                        customer: name,
                        phone: phone,
                        email: email,
                        address: address,
                        note: note,
                        paymentMethod: payment,
                        items: currentCheckoutItems.map(i => ({ 
                            name: i.name, 
                            quantity: i.quantity, 
                            price: i.price,
                            image: i.image 
                        })),
                        date: new Date().toLocaleString(),
                        total: total.toLocaleString() + 'đ',
                        status: 'Chờ xác nhận'
                    };

                    // Save Order
                    const orders = JSON.parse(localStorage.getItem('qh_orders')) || [];
                    orders.push(newOrder);
                    localStorage.setItem('qh_orders', JSON.stringify(orders));

                    // Clear Cart only if it was a cart checkout
                    if (!isDirectCheckout) {
                        cart = [];
                        localStorage.setItem('qh_cart', JSON.stringify(cart));
                        updateCartUI();
                    }

                    // Success View
                    const checkoutSuccess = document.getElementById('checkoutSuccess');
                    const checkoutQR = document.getElementById('checkoutQR');
                    if (checkoutSuccess) {
                        checkoutForm.style.display = 'none';
                        if (checkoutQR) checkoutQR.style.display = 'none';
                        checkoutSuccess.style.display = 'block';
                        
                        document.getElementById('successOrderId').textContent = newOrder.id;
                        document.getElementById('successOrderTotal').textContent = newOrder.total;
                        document.getElementById('successOrderItems').innerHTML = newOrder.items.map(item => `
                            <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:14px;">
                                <span>${item.name} x${item.quantity}</span>
                                <span>${(item.price * item.quantity).toLocaleString()}đ</span>
                            </div>
                        `).join('');
                    } else {
                        checkoutOverlay.classList.remove('active');
                        showToast('Đặt hàng thành công!');
                    }
                    checkoutForm.reset();
                };

                if (payment === 'BANK') {
                    const checkoutQR = document.getElementById('checkoutQR');
                    const qrCodeImg = document.getElementById('qrCodeImg');
                    const qrAmount = document.getElementById('qrAmount');
                    const qrNote = document.getElementById('qrNote');
                    const confirmQRBtn = document.getElementById('confirmQRBtn');
                    const cancelQRBtn = document.getElementById('cancelQRBtn');

                    if (checkoutQR) {
                        checkoutForm.style.display = 'none';
                        checkoutQR.style.display = 'block';
                        
                        if (qrAmount) qrAmount.textContent = total.toLocaleString() + 'đ';
                        if (qrNote) qrNote.textContent = 'QH' + orderId;
                        if (qrCodeImg) {
                            qrCodeImg.src = `https://api.vietqr.io/image/vietcombank/0011004123456/qr_only.jpg?amount=${total}&addInfo=QH${orderId}&accountName=NGUYEN THI THANH HIEN`;
                        }

                        confirmQRBtn.onclick = () => {
                            completeOrder();
                        };

                        cancelQRBtn.onclick = () => {
                            checkoutQR.style.display = 'none';
                            checkoutForm.style.display = 'block';
                        };
                    } else {
                        completeOrder();
                    }
                } else {
                    completeOrder();
                }
            });
        }
    }

    // Call init on DOMContentLoaded to ensure elements exist
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCheckoutListeners);
    } else {
        initCheckoutListeners();
    }


    // Back to Top
    const btt = document.getElementById('backToTop');
    if (btt) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) btt.classList.add('active');
            else btt.classList.remove('active');
        });
        btt.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    window.onclick = (e) => {
        if (loginModal && e.target === loginModal) loginModal.classList.remove('active');
        if (cartDrawer && e.target === cartDrawer) cartDrawer.classList.remove('active');
        if (checkoutOverlay && e.target === checkoutOverlay) checkoutOverlay.classList.remove('active');
        const profileOverlay = document.getElementById('profileOverlay');
        if (profileOverlay && e.target === profileOverlay) {
            profileOverlay.classList.remove('active');
            profileOverlay.style.display = 'none';
        }
    };
}

function renderCheckoutSummary() {
    const checkoutSummaryItems = document.getElementById('checkoutSummaryItems');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (!checkoutSummaryItems) return;
    
    checkoutSummaryItems.innerHTML = currentCheckoutItems.map(item => `
        <div style="display: flex; gap: 15px; margin-bottom: 20px; align-items: center;">
            <div style="width: 60px; height: 60px; border: 1px solid #eee; border-radius: 4px; overflow: hidden; flex-shrink: 0;">
                <img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover;" referrerPolicy="no-referrer">
            </div>
            <div style="flex: 1;">
                <div style="font-weight: 700; font-size: 14px; color: #333; margin-bottom: 4px; line-height: 1.4;">${item.name}</div>
                <div style="font-size: 13px; color: #666;">Số lượng: ${item.quantity}</div>
            </div>
            <div style="font-weight: 800; font-size: 15px; color: #333;">${(item.price * item.quantity).toLocaleString()}đ</div>
        </div>
    `).join('');

    const total = currentCheckoutItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    if (checkoutSubtotal) checkoutSubtotal.textContent = total.toLocaleString() + 'đ';
    if (checkoutTotal) checkoutTotal.textContent = total.toLocaleString() + 'đ';
}

function updateUserDisplay(name) {
    isLoggedIn = true;
    currentUserName = name;
    localStorage.setItem('qh_isLoggedIn', 'true');
    localStorage.setItem('qh_userName', name);
    
    const display = document.getElementById('userNameDisplay');
    const adminBtn = document.getElementById('adminPanelBtn');
    if (display) {
        display.textContent = name;
        display.style.display = 'inline-block';
    }
    if (name === 'admin' && adminBtn) {
        adminBtn.style.display = 'flex';
    }

    // Update Profile Overlay Info
    const profileUserName = document.getElementById('profileUserName');
    const profileUserEmail = document.getElementById('profileUserEmail');
    const profileAvatar = document.getElementById('profileAvatar');
    const infoName = document.getElementById('infoName');
    const infoEmail = document.getElementById('infoEmail');

    if (profileUserName) profileUserName.textContent = name;
    if (profileUserEmail) profileUserEmail.textContent = name.toLowerCase().replace(/\s/g, '') + '@gmail.com';
    if (infoName) infoName.textContent = name;
    if (infoEmail) infoEmail.textContent = name.toLowerCase().replace(/\s/g, '') + '@gmail.com';
    if (profileAvatar) {
        profileAvatar.textContent = name.substring(0, 2).toUpperCase();
    }
}

function openCart() { 
    const drawer = document.getElementById('cartDrawer');
    if (drawer) drawer.classList.add('active'); 
}
function closeCart() { 
    const drawer = document.getElementById('cartDrawer');
    if (drawer) drawer.classList.remove('active'); 
}

function showToast(msg) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        <span>${msg}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
