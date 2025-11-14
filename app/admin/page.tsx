
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  stock: number;
};

export default function AdminPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [newProduct, setNewProduct] = useState<Product>({
    id: '',
    name: '',
    price: 0,
    image: '',
    stock: 0
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isAdmin = localStorage.getItem('isAdmin');
      if (isAdmin !== 'true') {
        router.push('/admin/login');
      }
    }

    fetch('/shop/products.json')
      .then(res => res.json())
      .then(setProducts);
  }, [router]);

  const handleAddProduct = () => {
    if (!newProduct.id || !newProduct.name) return;
    setProducts([...products, newProduct]);
    setNewProduct({ id: '', name: '', price: 0, image: '', stock: 0 });
  };

  const handleRemoveProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin – Gestion Produits</h1>
      <div className="mb-6 space-y-2">
        <input type="text" placeholder="ID" className="border px-2 py-1 rounded mr-2"
          value={newProduct.id} onChange={e => setNewProduct({ ...newProduct, id: e.target.value })} />
        <input type="text" placeholder="Nom" className="border px-2 py-1 rounded mr-2"
          value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
        <input type="number" placeholder="Prix (centimes)" className="border px-2 py-1 rounded mr-2"
          value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: Number(e.target.value) })} />
        <input type="text" placeholder="Image URL" className="border px-2 py-1 rounded mr-2"
          value={newProduct.image} onChange={e => setNewProduct({ ...newProduct, image: e.target.value })} />
        <input type="number" placeholder="Stock" className="border px-2 py-1 rounded mr-2"
          value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: Number(e.target.value) })} />
        <button onClick={handleAddProduct} className="bg-green-600 text-white px-4 py-2 rounded">Ajouter</button>
      </div>
      <ul className="space-y-4">
        {products.map(p => (
          <li key={p.id} className="border p-4 rounded shadow flex justify-between items-center">
            <div>
              <p className="font-semibold">{p.name}</p>
              <p>{(p.price / 100).toFixed(2)} € – Stock: {p.stock}</p>
              <p className="text-sm text-gray-500">{p.id}</p>
            </div>
            <button onClick={() => handleRemoveProduct(p.id)} className="bg-red-600 text-white px-4 py-2 rounded">Supprimer</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
