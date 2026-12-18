import ProductInfo from "./components/ProductInfo";

let products = [
  {
    id: 101,
    name: "Mobile",
    price: 5000,
    stock: true,
  },
  {
    id: 102,
    name: "Laptop",
    price: 50000,
    stock: true,
  },
  {
    id: 103,
    name: "PS5",
    price: 7000,
    stock: false,
  },
  {
    id: 104,
    name: "GTA 6",
    price: 30000,
    stock: false,
  },
  {
    id: 105,
    name: "Apple Iphone",
    price: 60000,
    stock: true,
  },
];

// 1) Show all products by sorting on price (low high)
// 2) Show only those products whose price is greater than 45000, sorted by price (high to low)
// 3) Show all products after increasing their price by 10%.
// 4) Show all products whose name starts with ‘a’ or ‘A’
// 5) Show top 3 most expensive products
// 6) Show all products with price labeled as (Below average or Above average)

function App() {
  return (
    <div>
      {products.map((product) => (
        <ProductInfo
          key={product.id}
          product={{ ...product, price: product.price * 1.1 }}
        />
      ))}
    </div>
  );
}

export default App;

// ------------------------------------------------------------
// function App() {
//   let copyArr = products.map((product) => {
//     if (product.stock) {
//       return (
//         <div>
//           <h3>Name: {product.name}</h3>
//           <h3>Price: {product.price}</h3>
//           <h3>Stock: {product.stock ? "Available" : "Out of stock"}</h3>
//           <hr />
//         </div>
//       );
//     }
//   });

//   console.log(copyArr);
//   return (
//     <div>
//       {products.map((product) => {
//         if (product.stock) {
//           return (
//             <div>
//               <h3>Name: {product.name}</h3>
//               <h3>Price: {product.price}</h3>
//               <h3>Stock: {product.stock ? "Available" : "Out of stock"}</h3>
//               <hr />
//             </div>
//           );
//         }
//       })}
//     </div>
//   );
// }

// export default App;

// ------------------------------------------------------------
// let products = [
//   {
//     id: 101,
//     name: "Mobile",
//     price: 5000,
//     stock: true,
//   },
//   {
//     id: 102,
//     name: "Laptop",
//     price: 10000,
//     stock: true,
//   },
//   {
//     id: 103,
//     name: "PS5",
//     price: 7000,
//     stock: false,
//   },
//   {
//     id: 103,
//     name: "PS5",
//     price: 7000,
//     stock: false,
//   },
// ];

// function App() {
//   return (
//     <div>
//       {products
//         .filter((p) => p.stock)
//         .map((product) => (
//           <div>
//             <h3>Name: {product.name}</h3>
//             <h3>Price: {product.price}</h3>
//             <h3>Stock: {product.stock ? "Available" : "Out of stock"}</h3>
//             <hr />
//           </div>
//         ))}
//     </div>
//   );
// }

// export default App;

// function App() {
//   return (
//     <div>
//       {products.map((product) => (
//         <div>
//           <h3>Name: {product.name}</h3>
//           <h3>Price: {product.price}</h3>
//           <h3>Stock: {product.stock ? "Available" : "Out of stock"}</h3>
//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

// function App() {
//   return (
//     <div>
//       {products.map((product) => (
//         <div>
//           <h3>Name: {product.name}</h3>
//           <h3>Price: {product.price}</h3>
//           <h3>Stock: {product.stock ? "Available" : "Out of stock"}</h3>
//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;

// let products = [
//   {
//     id: 101,
//     name: "Mobile",
//     price: 5000,
//     stock: true,
//   },
//   {
//     id: 102,
//     name: "Laptop",
//     price: 10000,
//     stock: true,
//   },
//   {
//     id: 103,
//     name: "PS5",
//     price: 7000,
//     stock: false,
//   },
//   {
//     id: 103,
//     name: "PS5",
//     price: 7000,
//     stock: false,
//   },
// ];

// function App() {
//   return (
//     <div>
//       {products.map((product) => {
//         return (
//           <div>
//             <h3>Name: {product.name}</h3>
//             <h3>Price: {product.price}</h3>
//             <h3>Stock: {product.stock ? "Available" : "Out of stock"}</h3>
//             <hr />
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export default App;

// --------------------------------------------------------
// function App() {
//   let stocks = [true, false, true];

//   return (
//     <ul>
//       {stocks.map((stock, index) => (
//         <li key={index}>{stock ? "Available" : "Out of Stock"}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;

// function App() {
//   let prices = [900, 1500, 2500];

//   return (
//     <ul>
//       {prices.map((name, index) => (
//         <li key={index}>{name}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;

// function App() {
//   let names = ["Ahmed", "Ali", "Zubair"];

//   return (
//     <ul>
//       {names.map((name, index) => (
//         <li key={index}>{name}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;

// function App() {
//   let names = ["Ahmed", "Ali", "Zubair"];

//   let renderNames = [];

//   for (let i = 0; i < names.length; i++) {
//     console.log(i);
//     renderNames[i] = <li key={i}>{names[i]}</li>;
//     // renderNames.push(<h1>{}</h1>)
//   }

//   return <ul>{renderNames}</ul>;
// }

// export default App;
