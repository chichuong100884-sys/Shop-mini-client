export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    stock: number;
    description?: string;
};

// Ảnh nằm trong public/fileuploads, tên file trùng tên sản phẩm
const img = (file: string) => `/fileuploads/${encodeURIComponent(file)}.jpg`;

export const products: Product[] = [
    { id: 1, name: "Hồng Trà Đài Loan", price: 21000, image: img("Hồng Trà Đài Loan"), category: "Hồng Trà", stock: 30 },
    { id: 2, name: "Trà Bí Đao Ngô Gia", price: 24000, image: img("Trà Bí Đao Ngô Gia"), category: "Trà Bí Đao", stock: 25 },
    { id: 3, name: "Hồng Trà Bí Đao", price: 24000, image: img("Hồng Trà Bí Đao"), category: "Hồng Trà", stock: 18 },
    { id: 4, name: "Hồng Trà Vải Thiều", price: 24000, image: img("Hồng Trà Vải Thiều"), category: "Hồng Trà", stock: 20 },
    { id: 5, name: "Trà Xanh Hoa Nhài", price: 24000, image: img("Trà Xanh Hoa Nhài"), category: "Trà Xanh", stock: 22 },
    { id: 6, name: "Trà Ô Long Bạch Đào", price: 24000, image: img("Trà Ô Long Bạch Đào"), category: "Trà Ô Long", stock: 15 },
    { id: 7, name: "Trà Xanh Bí Đao", price: 24000, image: img("Trà Xanh Bí Đao"), category: "Trà Xanh", stock: 0 },
    { id: 8, name: "Trà Sữa Đài Loan", price: 26000, image: img("Trà Sữa Đài Loan"), category: "Trà Sữa", stock: 40 },
    { id: 9, name: "Trà Sữa Uyên Ương", price: 26000, image: img("Trà Sữa Uyên Ương"), category: "Trà Sữa", stock: 35 },
    { id: 10, name: "Trà Xanh Sữa", price: 29000, image: img("Trà Xanh Sữa"), category: "Trà Xanh", stock: 28 },
    { id: 11, name: "Trà Sữa Ô Long", price: 29000, image: img("Trà Sữa Ô Long"), category: "Trà Sữa", stock: 26 },
    { id: 12, name: "Trà Sữa Vải Thiều", price: 29000, image: img("Trà Sữa Vải Thiều"), category: "Trà Sữa", stock: 24 },
    { id: 13, name: "Trà Sữa Trân Châu Đường Đen", price: 31000, image: img("Trà Sữa Trân Châu Đường Đen"), category: "Trà Sữa", stock: 50 },
    { id: 14, name: "Trà Sữa Socola", price: 33000, image: img("Trà Sữa Socola"), category: "Trà Sữa", stock: 12 },
    { id: 15, name: "Trà Sữa Khoai Môn Nghiền", price: 35000, image: img("Trà Sữa Khoai Môn Nghiền"), category: "Trà Sữa", stock: 10 },
];