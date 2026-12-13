import Fail from "./Fail";
import Pass from "./Pass";

export default function Result(props) {
  if (props.marks > 50) {
    return <Pass {...props} />;
  } else {
    return <Fail {...props} />;
  }
}



// export default function Result(props) {
//   if (props.marks > 50) {
//     return <Pass name={props.name} color={props.color} marks={props.marks} />;
//   } else {
//     return <Fail name={props.name} color={props.color} marks={props.marks} />;
//   }
// }
