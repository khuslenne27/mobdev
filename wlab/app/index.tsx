import { StyleSheet, Text, View } from "react-native";
import { datas } from "./data/babydata";
export default function Page() {
  const first = datas[0];
  const firstsub = datas[0].subcat[0]
  const firstitem = datas[0].subcat[0].item[0]
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.title}>Hello World</Text>
        <Text style={styles.subtitle}>{first.cname}</Text>
        <Text style={styles.subtitle}>{firstsub.sname}</Text>
        <Text style={styles.subtitle}>{firstitem.iname}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
});
