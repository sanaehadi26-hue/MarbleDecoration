import prisma from "../../prisma/lib/prisma";
export default async function AdminPage() {
  const products = await prisma.product.findMany();

  return (
    <main style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>Back Office - المنتجات الحالية</h1>
      <p>العدد الإجمالي: {products.length}</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px", textAlign: "right" }}>
              الاسم
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{product.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}