import Result from "./components/Result";

let students = [
  {
    name: "ALi",
    marks: 40,
    color: "brown",
  },
  {
    name: "Ahmed",
    marks: 60,
    color: "blue",
  },
  {
    name: "Zubair",
    marks: 80,
    color: "gold",
  },
];

function App() {
  return (
    <>
      {students.map((student, index) => (
        <Result
          key={index}
          name={student.name}
          color={student.color}
          marks={student.marks}
        />
      ))}
    </>
  );
}

// import Pass from "./components/Pass";
// import Fail from "./components/Fail";

// function Result(props) {
//   if (props.marks > 50) {
//     return <Pass marks={props.marks} />;
//   } else {
//     return <Fail marks={props.marks} />;
//   }
// }

// function App() {
//   let marks = [40, 60, 80];

//   let transformMarks = marks.map((m) => <Result marks={m} />);

//   return <>{transformMarks}</>;
// }

// ----------------------------------------------------------
// function App() {
//   let marks = [40, 60, 80];
//   // let names = ["Ali", "Zubair", "Ahmed"]

//   let x = [<h1>Hello</h1>, <h1>World</h1>];

//   return (
//     <>
//       {x}
//       <Result marks={marks[0]} />
//       <Result marks={marks[1]} />
//       <Result marks={marks[2]} />
//     </>
//   );
// }

export default App;

// import Pass from "./components/Pass";
// import Fail from "./components/Fail";

// function App() {
//   let marks = [40, 60, 80];
//   // let names = ["Ali", "Zubair", "Ahmed"]

//   console.log(marks.length);
//   for (let i = 0; i < marks.length; i++) {
//     console.log(marks[i]);
//     if (marks[i] > 50) {
//       return <Pass color="gray" marks={marks[i]} />;
//     } else {
//       return <Fail marks={marks[i]} />;
//     }
//   }
// }

// export default App;

// ----------------------------------------------------
// import Pass from "./components/Pass";
// import Fail from "./components/Fail";

// function App() {
//   let marks = 0;

//   if (marks > 50) {
//     return <Pass name="Ali" color="gray" marks={marks} />;
//   } else {
//     return <Fail name="Ali" marks={marks} />;
//   }
// }

// export default App;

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
