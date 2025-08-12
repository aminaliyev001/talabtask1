import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "#111111",
    padding: 10,
  },
  container: { 
    flex: 1,
    padding: 10, 
  },
  search: {
    borderWidth: 1,
    borderColor: "#c39d2e",
    padding: 8,
    color: "#000",
    backgroundColor: "#f9f9f9",
    marginBottom: 10,
    borderRadius: 5,
  },
  item: { 
    padding: 10, 
    borderBottomWidth: 1, 
    borderBottomColor: "#c39d2e" 
  },
  title: { 
    fontWeight: "bold",
    color: "#c39d2e"
  },
  description: {
    color: "#727272"
  },
  price: {
    color: "#bf962a",
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 10,
    textAlign: "right"
  },
  logo: {
    width: 400,
    height: 80,
    marginBottom: 20,
    alignSelf: "center"
  }
});