import Pass from "./components/Pass";
import Fail from "./components/Fail";

function App() {
  let marks = 70;

  if (marks > 50) {
    return <Pass name="Ali" marks={marks} />;
  } else {
    return <Fail />;
  }
}

export default App;

// --------------------------------------------------------------
// import React from "react";

// function App() {
//   let marks = 70;

//   if (marks > 50) {
//     return (
//       <>
//         <h1 style={{ color: "green" }}> Pass</h1>
//         <p>Congrats! Muhammad Ali</p>
//       </>
//     );
//   } else {
//     return (
//       <React.Fragment>
//         <h1 style={{ color: "red" }}>Fail </h1>
//         <p>Better luck next time :)</p>
//       </React.Fragment>
//     );
//   }
// }

// export default App;

// function App() {
//   let marks = 40;

//   if (marks > 50) {
//     return <h1 style={{ color: "green" }}> Pass</h1>;
//   } else {
//     return <h1 style={{ color: "red" }}>Fail </h1>;
//   }
// }

// export default App;

// import sum, { mul, sub } from "./utils/calc";

// function App() {
//   let x = 10;
//   console.log(x);

//   return (
//     <div>
//       <h1>Hello, React</h1>
//       <h3>x = {x + 10}</h3>
//       <h3>sum = {sum(2, 10)}</h3>
//       <h3>mul = {mul(2, 10)}</h3>
//       <h3>sub = {sub(20, 10)}</h3>
//     </div>
//   );
// }

// export default App;

// -----------------------------------------------------------
// import sum from "./utils/calc";
// import { mul, sub } from "./utils/calc";

// function App() {
//   let x = 10;
//   console.log(x);

//   return (
//     <div>
//       <h1>Hello, React</h1>
//       <h3>x = {x + 10}</h3>
//       <h3>sum = {sum(2, 10)}</h3>
//       <h3>mul = {mul(2, 10)}</h3>
//       <h3>sub = {sub(20, 10)}</h3>
//     </div>
//   );
// }

// export default App;

// ---------------------------------------------------------------
// function sum(a, b) {
//   return a + b;
// }

// function mul(a, b) {
//   return a * b;
// }

// function sub(a, b) {
//   return a - b;
// }

// function App() {
//   let x = 10;
//   console.log(x);

//   return (
//     <div>
//       <h1>Hello, React</h1>
//       <h3>x = {x + 10}</h3>
//       <h3>sum = {sum(2, 10)}</h3>
//       <h3>sum = {sum(2, 11) > 12 ? 15 : 20}</h3>
//     </div>
//   );
// }

// export default App;

// function App() {
//   let x = 10;
//   console.log(x);

//   return <div>
//     <h1>Hello, React</h1>
//     <h3>Welcome to Batch-23</h3>
//   </div>
// }

// export default App;

// import React from "react";

// function sum(a, b) {
//   return a + b;
// }

// function App() {
//   // return <h1>Hello, React</h1>;

//   return React.createElement("h1", null, "Hello, React");
// }

// console.log(sum(2, 2));

// {
//   /* <img /> */
// }
// {
//   /* <App /> */
// }

// export default App;
