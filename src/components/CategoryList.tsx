import { Link } from "react-router";
import type { Product } from "../data/products";
import { getCategories } from "../utils/product";

type Props = {
    items: Product[];
};

export default function CategoryList({ items }: Props) {
    const categories = getCategories(items);

    return (
        <section className="container">
            <h2 className="section-title">Danh mục</h2>
            <div className="category-list">
                {categories.map((c) => (
                    <Link key={c} to={`/category/${encodeURIComponent(c)}`} className="category-chip">
                        {c}
                    </Link>
                ))}
            </div>
        </section>
    );
}