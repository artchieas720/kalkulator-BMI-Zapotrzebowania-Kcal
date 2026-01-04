export default class HealthApi {
    static async searchProduct(query) {
        const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1`;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("Problem z API");

            const data = await res.json();
            if (!data.products?.length) return null;

            const p = data.products[0];

            return {
                nazwa: p.product_name || "Nieznany produkt",
                kcal: p.nutriments?.["energy-kcal_100g"] ?? "brak danych",
                bialko: p.nutriments?.["proteins_100g"] ?? "brak danych",
                tluszcze: p.nutriments?.["fat_100g"] ?? "brak danych",
                wegle: p.nutriments?.["carbohydrates_100g"] ?? "brak danych"
            };
        } catch (e) {
            console.error(e);
            return null;
        }
    }
}
