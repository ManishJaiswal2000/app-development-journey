// ⚛️ Phase 3C :- React Concepts, Day 44: Components + JSX

// KEY IDEA: A component is a function that returns JSX, and its name starts with a capital letter.



// How to Run the code:
// Step 1: Go the folder path in file explorer -> type CMD -> Entry
// Step 2 : Run this command - npx expo start
// Step 3 : Open the expoGo on mobile scan the QR code (Make sure your laptop and phone both are connect to same wifi)



import { View, Text } from "react-native";

// function ExpenseRow() {
//   return <Text style={{ color: "white" }}>Coffee: 30</Text>;
// }


function ExpenseRow() {
  const title = "Coffee";
  const amount = 30;
  return (
    <Text style={{ color: "white" }}>{title}: {amount}</Text>
  );
}


export default function Index() {
  return (
    <View>
      <ExpenseRow />
      <ExpenseRow />
      <ExpenseRow />
    </View>
  );
}



