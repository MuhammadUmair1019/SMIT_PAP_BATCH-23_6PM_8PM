export default function Pass({ name = "Unkown", color = "green" }) {
  return (
    <div>
      <h1 style={{ color: color }}> Pass</h1>
      <p>Congrats! Mr. {name}</p>
    </div>
  );
}

// export default function Pass(props) {
//   const { name = "Unkown", color = "green" } = props;

//   console.log(name);
//   console.log(color);
//   return (
//     <div>
//       <h1 style={{ color: color }}> Pass</h1>
//       <p>Congrats! Mr. {name}</p>
//     </div>
//   );
// }

// export default function Pass(props) {
//   const { name, color } = props;

//   console.log(name);
//   console.log(color);
//   return (
//     <div>
//       <h1 style={{ color: color || "green" }}> Pass</h1>
//       <p>Congrats! Mr. {name || "Unkown"}</p>
//     </div>
//   );
// }

// -----------------------------------------------
// export default function Pass(props) {
//   console.log(props);
//   return (
//     <div>
//       <h1 style={{ color: props.color ? props.color : "green" }}> Pass</h1>
//       <p>Congrats! Mr. {props.name ? props.name : "Unkown"}</p>
//     </div>
//   );
// }
