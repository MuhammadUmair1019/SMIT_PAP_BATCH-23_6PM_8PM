export default function Fail({ name = "Unkown", color = "red", marks }) {
  if (marks !== 0 && !marks) {
    return <h1>Marks are not uploaded yet!</h1>;
  }

  return (
    <div>
      <h1 style={{ color: color }}>Fail </h1>
      <p>
        Mr. {name} Better luck next time :) Your marks is {marks}
      </p>
    </div>
  );
}
// export default function Fail(props) {
//   const { name = "Unkown", color = "red", marks } = props;
//   return (
//     <div>
//       <h1 style={{ color: color }}>Fail </h1>
//       <p>
//         Mr. {name} Better luck next time :) Your marks is {marks}
//       </p>
//     </div>
//   );
// }
