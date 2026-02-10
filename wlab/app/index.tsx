import { StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";
import { datas } from "./data/babydata";
import { FontAwesome5 } from "@expo/vector-icons";
import { useState } from "react";

export default function Page() {
  const [selectedCatId, setSelectedCatId] = useState(1);

  return (
    <View style={styles.container}>
      <FlatList
        data={datas}
        keyExtractor={(item) => item.cid.toString()}
        horizontal
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setSelectedCatId(item.cid);
              console.log("Selected Category ID:", item.cid);
            }}
            style={{ margin: 10 }}
          >
            <View
              style={{
                height: 140,
                width: 120,
                padding: 10,
                backgroundColor:
                  selectedCatId === item.cid ? "#2036f8" : "#f0f0f0",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 10,
              }}
            >
              <FontAwesome5
                name={item.cicon}
                size={30}
                color={selectedCatId === item.cid ? "#fff" : "#000"}
              />
              <Text
                style={{
                  fontSize: 16,
                  marginTop: 10,
                  color: selectedCatId === item.cid ? "#fff" : "#000",
                }}
              >
                {item.cname}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <View style={styles.main}>
        <Text style={styles.title}>Hello World</Text>
        <Text style={styles.subtitle}>Төрөл: {datas[0].cname}</Text>
        <Text style={styles.subtitle}>Дэд төрөл: {datas[0].subcat[0].sname}</Text>
        <Text style={styles.subtitle}>Зүйл: {datas[0].subcat[0].item[0].iname}</Text>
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
