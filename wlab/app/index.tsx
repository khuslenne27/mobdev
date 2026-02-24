import { useState } from "react";
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { datas } from "./data/babydata";

export default function Page() {
  const [selectedCatId, setSelectedCatId] = useState(1);

  const selectedCategory = datas.find(cat => cat.cid === selectedCatId);

  return (
    <View style={{ flex: 1, paddingTop: 60 }}>
      <FlatList
        data={datas}
        keyExtractor={item => item.cid.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedCatId(item.cid)} style={{ margin: 10 }}>
            <View style={{
              height: 140,
              width: 120,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 10,
              backgroundColor: selectedCatId === item.cid ? "#2036f8" : "#f0f0f0"
            }}>
              <FontAwesome5 name={item.cicon} size={30} color={selectedCatId === item.cid ? "#fff" : "#000"} />
              <Text style={{ marginTop: 10, color: selectedCatId === item.cid ? "#fff" : "#000" }}>
                {item.cname}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
   
    </View>
  );
}