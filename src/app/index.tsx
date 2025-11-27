import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import AntDesign from "@expo/vector-icons/AntDesign";
import {colors} from "./../../assets/colors"

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function Index() {
  const carData = [
    {
      id: 1,
      image: require("../../assets/images/card/01.png"),
      name: "Barber Bravos",
      address: "Rua Paulista N° 222",
      rating: 5.0,
    },
    {
      id: 2,
      image: require("../../assets/images/card/20.png"),
      name: "Barber Ricos",
      address: "Rua Monte Belos Qd 18, Lote 99",
      rating: 4.8,
    },
    {
      id: 3,
      image: require("../../assets/images/card/20.png"),
      name: "Barber Vikins",
      address: "Rua Monte Belos N° 225",
      rating: 5.0,
    },
    {
      id: 4,
      image: require("../../assets/images/card/20.png"),
      name: "Barber Maximos",
      address: "Rua Monte Belos N° 225",
      rating: 4.7,
    },
    {
      id: 5,
      image: require("../../assets/images/card/20.png"),
      name: "Barber Maximos",
      address: "Rua Monte Belos N° 225",
      rating: 4.7,
    },
  ];

  const [cards] = useState(carData);

  return (
    <View style={styles.container}>
      {/* 1 HEADER top*/}
      <View style={styles.header}>
        <View style={styles.logo}>
          <MaterialCommunityIcons name="content-cut" size={30} color="#5511dd  " />
          <Text style={styles.cutText}>TDW</Text>
          <Text style={styles.cutText1}>BARBER</Text>
        </View>

        <Pressable style={styles.btnHeader}>
          <MaterialCommunityIcons name="menu" size={30} color="white" />
        </Pressable>
      </View>

      {/* 2 SAUDAÇAO E PESQUISAR*/}
      <View style={styles.searchContainer}>
        <Text style={styles.searchText}>Olá, Antonio</Text>
        <Text style={styles.searchText1}>Quinta, 30 de abril</Text>

        <View style={styles.searchInputContainer}>
          <TextInput
            placeholder="Faça sua busca..."
            placeholderTextColor={"#ffffff"}
            style={styles.searchInput}
          />

          <Pressable style={styles.btnSearch}>
            <FontAwesome name="search" size={20} color="#ffffff" />
          </Pressable>
        </View>
      </View>

      {/* 3 CATEGORIAS*/}
      <View style={styles.speciality}>
        <View style={styles.specialityText}>
          <MaterialCommunityIcons name="content-cut" size={22} color="#ffffff" />
          <Text style={styles.specialityText1}>Cabelo</Text>
        </View>

        <View style={styles.specialityText}>
          <MaterialCommunityIcons name="mustache" size={22} color="#ffffff" />
          <Text style={styles.specialityText1}>Barba</Text>
        </View>

        <View style={styles.specialityText}>
          <MaterialCommunityIcons
            name="razor-double-edge"
            size={22}
            color="#ffffff"
          />
          <Text style={styles.specialityText1}>Acabamento</Text>
        </View>
      </View>

      <Text style={styles.specialityText2}>Escolha sua barbearia</Text>

      {/* 4 CARDS - ScrollView para rolar verticalmente */}
      <ScrollView
        contentContainerStyle={styles.card}
        showsVerticalScrollIndicator={true}
      >
        {cards.map((card) => (
          <View style={styles.cardItem} key={card.id}>
            <View style={styles.cardItemImage}>
              <Image source={card.image} style={styles.image} resizeMode="cover" />
              <View style={styles.cardItemStar}>
                <AntDesign name="star" size={14} color="#ffffff" />
                <Text style={styles.cardStarText}>{card.rating}</Text>
              </View>
            </View>

            <View style={styles.cardItemItemDescription}>
              <Text style={styles.cardItemTitulo}>{card.name}</Text>
              <Text style={styles.cardItemEndereco}>{card.address}</Text>
            </View>

            <Pressable style={styles.cardBtn}>
              <Text style={styles.cardBtnText}>Reservar</Text>
            </Pressable>
          </View>
        ))}

        {/* Se quiser cards estáticos extra, mantenha abaixo - mas já tem map acima */}
      </ScrollView>
    </View>
  );
}

// estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
    alignItems: "center",
    width: "100%",
  },
  // header
  header: {
    width: "100%",
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.header,
  },
  logo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  cutText: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.blue[300],
    marginLeft: 8,
  },
  cutText1: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.gray[200],
    marginLeft: 6,
  },
  btnHeader: {
    padding: 10,
    borderRadius: 10,
  },

  // saudacçao e pesquisa
  searchContainer: {
    width: "100%",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  searchText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ccc",
  },
  searchText1: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.gray[200],
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  searchInput: {
    width: "90%",
    padding: 9,
    fontSize: 16,
    borderRadius: 10,
    letterSpacing: 2,
    borderWidth: 1,
    borderColor: colors.blue[300],
    color: colors.white,
    backgroundColor: colors.black,
  },
  btnSearch: {
    padding: 8,
    marginLeft: 8,
    borderRadius: 7,
    backgroundColor:  colors.blue[300],
    justifyContent: "center",
    alignItems: "center",
  },

  // categoria
  speciality: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  specialityText: {
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    backgroundColor:colors.header,
  },
  specialityText1: {
    paddingLeft: 8,
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
    color: colors.gray[200],
  },
  specialityText2: {
    paddingLeft: 20,
    paddingBottom: 8,
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
    color: colors.gray[200],
    width: "100%",
  },

  // cards (container do contentContainerStyle do ScrollView)
  card: {
    width: "100%",
    paddingHorizontal: 20,
    paddingBottom: 40,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10, // não é suportado em RN em todas as versões, mas mantive (se der problema, remova)
    // use flexGrow para permitir que o conteúdo cresça e o ScrollView role
    flexGrow: 1,
  },
  cardItem: {
    width: "48%", // duas colunas responsivas
    marginBottom: 20,
    backgroundColor: "transparent",
  },
  cardItemImage: {
    width: "100%",
    height: 140,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
    backgroundColor: colors.black,
  },
  image: {
    width: "100%",
    height: "100%",
  },

  cardItemStar: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor:  colors.blue[300],
  },
  cardStarText: {
    color: colors.white,
    marginLeft: 6,
    fontSize: 12,
  },

  cardItemItemDescription: {
    marginTop: 10,
  },
  cardItemTitulo: {
    fontSize: 16,
    color: colors.gray[200],
  },
  cardItemEndereco: {
    fontSize: 12,
    color: colors.gray[100],
    marginTop: 4,
  },

  cardBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 10,
    backgroundColor: colors.header,
    alignSelf: "flex-start",
  },
  cardBtnText: {
    color: colors.gray[200],
  },
});
