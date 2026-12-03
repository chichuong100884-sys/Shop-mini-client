import { Link } from "react-router";

const stats = [
    { value: "50+", label: "Món đồ uống" },
    { value: "10.000+", label: "Khách hàng hài lòng" },
    { value: "100%", label: "Nguyên liệu tự nhiên" },
    { value: "30'", label: "Giao hàng nhanh" },
];

const drinkGroups = [
    {
        icon: "🍵",
        title: "Trà truyền thống",
        desc: "Những loại trà nguyên chất, giữ trọn hương vị mộc mạc, thanh mát và dễ uống.",
        items: [
            { name: "Trà đen", note: "Vị đậm, hậu chát nhẹ, là nền của nhiều loại trà sữa." },
            { name: "Trà xanh", note: "Thanh mát, giàu chất chống oxy hóa, hậu ngọt." },
            { name: "Trà ô long", note: "Hương rang nhẹ, thơm nồng, vị cân bằng giữa đắng và ngọt." },
            { name: "Trà lài", note: "Hương hoa nhài dịu nhẹ, rất dễ uống." },
        ],
    },
    {
        icon: "🧋",
        title: "Trà sữa",
        desc: "Sự kết hợp giữa trà thơm và sữa béo ngậy, ăn kèm topping dai ngon.",
        items: [
            { name: "Trà sữa trân châu đen", note: "Món kinh điển, trân châu dai mềm nấu từ đường đen." },
            { name: "Trà sữa Thái", note: "Màu cam đặc trưng, vị đậm đà, thơm hương trà Thái." },
            { name: "Trà sữa matcha", note: "Bột matcha Nhật Bản, vị đắng nhẹ hòa với sữa béo." },
            { name: "Trà sữa khoai môn", note: "Thơm bùi khoai môn, béo ngọt, màu tím bắt mắt." },
        ],
    },
    {
        icon: "🍓",
        title: "Trà trái cây",
        desc: "Trà kết hợp trái cây tươi, chua ngọt hài hòa, giải nhiệt cực tốt.",
        items: [
            { name: "Trà đào cam sả", note: "Đào miếng giòn, cam tươi, thơm hương sả." },
            { name: "Trà vải", note: "Ngọt thanh, thơm mùi vải, kèm thịt vải nguyên miếng." },
            { name: "Trà dâu tằm", note: "Chua nhẹ, màu đỏ đẹp mắt, giàu vitamin." },
            { name: "Trà chanh mật ong", note: "Chua dịu, giúp tỉnh táo và dễ chịu cổ họng." },
        ],
    },
    {
        icon: "🍮",
        title: "Topping",
        desc: "Tự do kết hợp để tạo nên ly đồ uống mang đậm phong cách của riêng bạn.",
        items: [
            { name: "Trân châu", note: "Dai mềm, ngọt nhẹ vị đường đen." },
            { name: "Pudding trứng", note: "Mịn màng, béo thơm vị trứng sữa." },
            { name: "Thạch trái cây", note: "Giòn sần sật, nhiều hương vị." },
            { name: "Kem cheese", note: "Lớp kem béo mặn nhẹ, phủ trên mặt ly." },
        ],
    },
];

const values = [
    { icon: "🌿", title: "Nguyên liệu sạch", text: "Trà và trái cây được chọn lọc kỹ từ nhà cung cấp uy tín, không chất bảo quản." },
    { icon: "👩‍🍳", title: "Pha chế tươi mới", text: "Mỗi ly được pha ngay khi bạn đặt, đảm bảo hương vị tươi ngon nhất." },
    { icon: "💰", title: "Giá hợp lý", text: "Chất lượng cao nhưng mức giá thân thiện với học sinh, sinh viên." },
    { icon: "🚚", title: "Giao hàng nhanh", text: "Đặt hàng online dễ dàng, giao tận nơi chỉ trong thời gian ngắn." },
];

const features = [
    { icon: "🔎", title: "Tìm kiếm & lọc", text: "Tìm đồ uống theo tên, danh mục hoặc lọc theo tình trạng còn hàng." },
    { icon: "📄", title: "Chi tiết sản phẩm", text: "Xem hình ảnh, mô tả, giá và chọn số lượng ngay trên trang chi tiết." },
    { icon: "🛒", title: "Giỏ hàng thông minh", text: "Thêm, bớt, xóa món và tự động tính tổng tiền theo thời gian thực." },
    { icon: "📱", title: "Giao diện responsive", text: "Hiển thị đẹp trên cả máy tính, máy tính bảng và điện thoại." },
];

const techs = ["React", "TypeScript", "React Router", "Context API", "Vite", "CSS thuần"];

const steps = [
    { n: 1, title: "Chọn món", text: "Duyệt danh mục hoặc tìm món bạn thích." },
    { n: 2, title: "Thêm vào giỏ", text: "Chọn số lượng và thêm vào giỏ hàng." },
    { n: 3, title: "Kiểm tra giỏ", text: "Xem lại đơn, chỉnh sửa số lượng nếu cần." },
    { n: 4, title: "Thưởng thức", text: "Nhận đồ uống tươi ngon và tận hưởng." },
];

export default function AboutPage() {
    return (
        <div className="container about">
            {/* ===== Hero ===== */}
            <section className="about-hero">
                <span className="about-tag">Về chúng tôi</span>
                <h1>
                    Chào mừng đến với <span>TraSuaShop</span>
                </h1>
                <p>
                    Nơi mỗi ly trà là một câu chuyện: từ lá trà thơm, sữa béo ngậy đến những
                    topping dai ngon, tất cả được pha chế bằng sự tận tâm để mang đến cho bạn
                    những phút giây thư giãn trọn vẹn.
                </p>
                <div className="about-hero-actions">
                    <Link to="/" className="about-btn">Xem thực đơn</Link>
                    <Link to="/cart" className="about-btn about-btn-outline">Giỏ hàng</Link>
                </div>
            </section>

            {/* ===== Thống kê ===== */}
            <section className="about-stats">
                {stats.map((s) => (
                    <div className="about-stat" key={s.label}>
                        <strong>{s.value}</strong>
                        <span>{s.label}</span>
                    </div>
                ))}
            </section>

            {/* ===== Câu chuyện ===== */}
            <section className="about-story">
                <div className="about-story-text">
                    <h2 className="section-title">Câu chuyện của chúng tôi</h2>
                    <p>
                        TraSuaShop bắt đầu từ niềm đam mê với trà và mong muốn mang đến một ly
                        trà sữa thật sự chất lượng: ít ngọt vừa phải, nhiều hương vị tự nhiên và
                        không dùng nguyên liệu kém chất lượng.
                    </p>
                    <p>
                        Chúng tôi tin rằng một ly trà ngon không cần quá cầu kỳ. Chỉ cần nguyên
                        liệu tốt, công thức chuẩn và sự chăm chút trong từng khâu pha chế. Đó là
                        lý do mỗi thức uống tại đây đều được làm tươi ngay khi bạn gọi món.
                    </p>
                    <p>
                        Website này được xây dựng để việc chọn và đặt đồ uống trở nên nhanh
                        chóng, tiện lợi và thú vị hơn bao giờ hết.
                    </p>
                </div>
                <div className="about-story-card">
                    <div className="about-emoji">🧋</div>
                    <h3>Sứ mệnh</h3>
                    <p>Mang đến thức uống ngon, sạch và đầy cảm xúc cho mọi khách hàng.</p>
                </div>
            </section>

            {/* ===== Các loại trà ===== */}
            <section>
                <h2 className="section-title">
                    Khám phá thực đơn <small>các loại trà &amp; trà sữa</small>
                </h2>
                <div className="drink-grid">
                    {drinkGroups.map((g) => (
                        <article className="drink-card" key={g.title}>
                            <div className="drink-head">
                                <span className="drink-icon">{g.icon}</span>
                                <h3>{g.title}</h3>
                            </div>
                            <p className="drink-desc">{g.desc}</p>
                            <ul>
                                {g.items.map((i) => (
                                    <li key={i.name}>
                                        <strong>{i.name}</strong>
                                        <span>{i.note}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            {/* ===== Giá trị cốt lõi ===== */}
            <section>
                <h2 className="section-title">Vì sao chọn chúng tôi?</h2>
                <div className="about-grid">
                    {values.map((v) => (
                        <div className="about-card" key={v.title}>
                            <div className="about-card-icon">{v.icon}</div>
                            <h3>{v.title}</h3>
                            <p>{v.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== Giới thiệu website ===== */}
            <section>
                <h2 className="section-title">Về website TraSuaShop</h2>
                <p className="about-lead">
                    Đây là ứng dụng thương mại điện tử mẫu của môn <strong>Công nghệ lập
                        trình hiện đại</strong>, được xây dựng bằng React và TypeScript với các
                    chức năng chính như sau:
                </p>
                <div className="about-grid">
                    {features.map((f) => (
                        <div className="about-card" key={f.title}>
                            <div className="about-card-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p>{f.text}</p>
                        </div>
                    ))}
                </div>
                <div className="tech-list">
                    <span className="tech-label">Công nghệ sử dụng:</span>
                    {techs.map((t) => (
                        <span className="tech-chip" key={t}>{t}</span>
                    ))}
                </div>
            </section>

            {/* ===== Hướng dẫn đặt hàng ===== */}
            <section>
                <h2 className="section-title">Cách đặt hàng</h2>
                <div className="steps">
                    {steps.map((s) => (
                        <div className="step" key={s.n}>
                            <div className="step-num">{s.n}</div>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== Liên hệ ===== */}
            <section className="about-contact">
                <h2>Ghé thăm hoặc liên hệ với chúng tôi</h2>
                <div className="contact-list">
                    <div>📍 123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</div>
                    <div>📞 0123 456 789</div>
                    <div>✉️ hello@trasuashop.vn</div>
                    <div>🕒 Mở cửa: 8:00 - 22:00 mỗi ngày</div>
                </div>
                <Link to="/" className="about-btn about-btn-light">Đặt đồ uống ngay</Link>
            </section>
        </div>
    );
}