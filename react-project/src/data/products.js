import laptop from '../assets/laptop.jpg'
import ps5 from '../assets/ps5.jpg'
import iphone from '../assets/iphone.jpg'
import beats from '../assets/beats.avif'
import fifa from '../assets/fifa.jpg'
import spiderman from '../assets/spiderman.png'
import gta6 from '../assets/gta6.webp'
import lfc from '../assets/lfc.webp'
import gufc from '../assets/gufc.webp'
import samsung from '../assets/samsung.webp'

export const products = [
  { id: 1, name: "DELL Latitude 5420", price: 599.99, stock: 1,category: "Electronics", image: laptop },
  { id: 2, name: "PS5", price: 649.99, stock: 3,category: "Electronics", image: ps5 },
  { id: 3, name: "iPhone", price: 799.99, stock: 15,category: "Electronics", image: iphone },
  { id: 4, name: "Samsung", price: 699.99, stock: 15, category: "Electronics", image: samsung },
  { id: 5, name: "Beats Studio Pro", price: 199.99, stock: 7,category: "Electronics", image: beats },
  { id: 6, name: "Liverpool FC Jersey", price: 99.99, stock: 100, category: "Clothing", image: lfc },
  { id: 7, name: "Galway United Jersey", price: 69.99, stock: 10, category: "Clothing", image: gufc },
  { id: 8, name: "GTA 6", price: 99.99, stock: 0, category: "Games", image: gta6 }, // leaving gta6 out of stock
  { id: 9, name: "Spiderman 2", price: 59.99, stock: 2,category: "Games", image: spiderman },
  { id: 10, name: "FC27", price: 59.99, stock: 8, category: "Games", image: fifa },
]

export const categories = ["Electronics", "Games", "Clothing"]