import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProductsByCategory } from "../services/productService";

export default function CategoryPage() {
    const { name = "" } = useParams(); // React Router đã tự giải mã %20...
    const [items, setItems] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        getProductsByCategory(name)
            .then((data) => setItems(data))
            .catch((err: Error) => setError(err.message))
            .finally(() => setLoading(false));
    }, [name]);

    if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
    if (error) return <p className="container status error">{error}</p>;

    return (
        <>
            <ProductList title={`Danh mục: ${name}`} items={items} />
            <div className="container">
                <Link to="/">← Về trang chủ</Link>
            </div>
        </>
    );
}