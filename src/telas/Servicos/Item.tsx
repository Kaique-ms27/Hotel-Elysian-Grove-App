import React, { useState } from "react";
import {
  View,
  Modal,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
} from "react-native";
import { Card } from "react-native-paper";
import Ionicons from "react-native-vector-icons/Ionicons";
 
import Texto from "../../componentes/Texto";
 
const { width: SCREEN_WIDTH } = Dimensions.get("window");
 
export default function ItemServico({
  servico: { nome, descricao, detalhe, imagem, slider },
}: any) {
  const [statusModal, setStatusModal] = useState(false);
  const [indiceAtivo, setIndiceAtivo] = useState(0);
 
  return (
    <View>
      {/* ── Service Card ── */}
      <Card mode="elevated" style={estilos.card}>
        <Card.Cover source={imagem} style={estilos.cardImagem} />
        <Card.Content style={estilos.cardConteudo}>
          <Texto style={estilos.nomeServico}>{nome}</Texto>
          <Texto style={estilos.descricaoServico}>{descricao}</Texto>
        </Card.Content>
        <Card.Actions style={estilos.cardAcoes}>
          <TouchableOpacity
            style={estilos.botaoDetalhes}
            onPress={() => {
              setIndiceAtivo(0);
              setStatusModal(true);
            }}
          >
            <Texto style={estilos.textoBotao}>
              <Ionicons name="information-circle" size={14} color="#2A4F3D" />{" "}
              Ver Detalhes
            </Texto>
          </TouchableOpacity>
        </Card.Actions>
      </Card>
 
      {/* ── Details Modal with image slider ── */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={statusModal}
        onRequestClose={() => setStatusModal(false)}
      >
        <View style={estilos.modalContainer}>
          <View style={estilos.modal}>
 
            {/* Close button */}
            <TouchableOpacity
              style={estilos.botaoFechar}
              onPress={() => setStatusModal(false)}
            >
              <Ionicons name="close-circle" size={32} color="#2A4F3D" />
            </TouchableOpacity>
 
            {/* Image slider */}
            <View style={estilos.sliderContainer}>
              <FlatList
                data={slider}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_, index) => String(index)}
                onMomentumScrollEnd={(e) => {
                  const index = Math.round(
                    e.nativeEvent.contentOffset.x / (SCREEN_WIDTH * 0.9)
                  );
                  setIndiceAtivo(index);
                }}
                renderItem={({ item }) => (
                  <Image
                    source={item}
                    style={estilos.imagemSlider}
                    resizeMode="cover"
                  />
                )}
              />
 
              {/* Dots indicator */}
              <View style={estilos.dots}>
                {slider.map((_: any, i: number) => (
                  <View
                    key={i}
                    style={[estilos.dot, i === indiceAtivo && estilos.dotAtivo]}
                  />
                ))}
              </View>
            </View>
 
            {/* Text content */}
            <View style={estilos.modalConteudo}>
              <Texto style={estilos.modalNome}>{nome}</Texto>
              <Texto style={estilos.modalDescricao}>{descricao}</Texto>
 
              <View style={estilos.separador} />
 
              <View style={estilos.detalheContainer}>
                <Ionicons
                  name="calendar-outline"
                  size={16}
                  color="#D4AF37"
                  style={{ marginTop: 2 }}
                />
                <Texto style={estilos.modalDetalhe}> {detalhe}</Texto>
              </View>
            </View>
 
          </View>
        </View>
      </Modal>
    </View>
  );
}
 
const estilos = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#2A4F3D",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 6,
  },
  cardImagem: {
    height: 200,
    borderRadius: 0,
  },
  cardConteudo: {
    paddingTop: 14,
    paddingBottom: 8,
  },
  nomeServico: {
    fontFamily: "FonteBold",
    color: "#D4AF37",
    fontSize: 18,
    marginBottom: 6,
    lineHeight: 24,
  },
  descricaoServico: {
    color: "#FFF0DD",
    fontSize: 14,
    lineHeight: 22,
    fontStyle: "italic",
  },
  cardAcoes: {
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  botaoDetalhes: {
    backgroundColor: "#D4AF37",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
  textoBotao: {
    fontFamily: "FonteBold",
    color: "#2A4F3D",
    fontSize: 14,
  },
  // Modal
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  modal: {
    backgroundColor: "#FFF0DD",
    width: "90%",
    maxHeight: "88%",
    borderRadius: 20,
    overflow: "hidden",
  },
  botaoFechar: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 10,
    backgroundColor: "rgba(255,240,221,0.85)",
    borderRadius: 16,
  },
  // Slider
  sliderContainer: {
    width: "100%",
  },
  imagemSlider: {
    width: SCREEN_WIDTH * 0.9,
    height: 200,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 8,
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#BFA88A",
  },
  dotAtivo: {
    backgroundColor: "#D4AF37",
    width: 10,
    height: 10,
  },
  // Text
  modalConteudo: {
    padding: 18,
  },
  modalNome: {
    fontFamily: "FonteBold",
    fontSize: 19,
    color: "#2A4F3D",
    marginBottom: 8,
    lineHeight: 26,
  },
  modalDescricao: {
    fontSize: 14,
    color: "#8B6B4D",
    lineHeight: 22,
    fontStyle: "italic",
    marginBottom: 10,
  },
  separador: {
    height: 1,
    backgroundColor: "#D4AF37",
    marginVertical: 10,
  },
  detalheContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  modalDetalhe: {
    fontSize: 13,
    color: "#2A4F3D",
    lineHeight: 21,
    flex: 1,
  },
});
