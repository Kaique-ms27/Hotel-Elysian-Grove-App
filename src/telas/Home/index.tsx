import React from "react";
import {
  ScrollView,
  View,
  Image,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import type { VideoViewProps } from "expo-video";

import Texto from "../../componentes/Texto";

// Cast necessário pois VideoView é uma classe nativa — sem isso o TS
// emite ts(2607): "does not have a 'props' property"
const VideoViewComponent = VideoView as React.ComponentType<VideoViewProps>;

export default function Home() {
  // Tour video with loop and autoplay as per project spec
  const player = useVideoPlayer(
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    (player) => {
      player.loop = true;
      player.play();
    }
  );

  return (
    <ScrollView style={estilos.fundo}>
      <StatusBar barStyle="light-content" backgroundColor="#2A4F3D" />

      {/* Header Banner */}
      <View style={estilos.banner}>
        <Texto style={estilos.bannerTitulo}>Hotel Elysian Grove</Texto>
        <Texto style={estilos.bannerSubtitulo}>Beatus Ille</Texto>
      </View>

      {/* About Section */}
      <View style={estilos.secao}>
        <Texto style={estilos.tituloSecao}>Sobre Nós</Texto>
        <Texto style={estilos.subtituloSecao}>
          Conheça um pouco sobre a gente
        </Texto>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
          }}
          style={estilos.imagemSobre}
          resizeMode="cover"
        />

        <Texto style={estilos.textoSobre}>
          Bem-vindo ao{" "}
          <Texto style={estilos.negrito}>Hotel Elysian Grove</Texto>. Descubra
          o conforto, a elegância e a hospitalidade que só nós podemos oferecer.
          Localizado em um ponto estratégico e acolhedor, nosso hotel é ideal
          para quem busca uma estadia tranquila, com atendimento personalizado e
          estrutura completa para descanso ou negócios.{"\n\n"}No{" "}
          <Texto style={estilos.negrito}>Hotel Elysian Grove</Texto>, cada
          detalhe é pensado para proporcionar uma experiência inesquecível!
        </Texto>
      </View>

      {/* Services Highlights */}
      <View style={estilos.secaoEscura}>
        <Texto style={estilos.tituloSecaoClaro}>Nossos Serviços</Texto>
        <Texto style={estilos.subtituloSecaoClaro}>
          Venha ver o que temos a oferecer
        </Texto>

        <View style={estilos.listaServicos}>
          {[
            "Concierge Personalizado",
            "Jantar Sob as Estrelas",
            "Trilhas Guiadas com Piquenique",
            "Suite com Piscina Privativa de Bordas Infinitas",
            "Spa na Natureza",
            "Yoga ao Amanhecer no Lago",
          ].map((servico, index) => (
            <View key={index} style={estilos.itemServico}>
              <Texto style={estilos.estrela}>★ </Texto>
              <Texto style={estilos.textoServico}>{servico}</Texto>
            </View>
          ))}
        </View>
      </View>

      {/* Video Tour Section */}
      <View style={estilos.secao}>
        <Texto style={estilos.tituloSecao}>Tour Virtual</Texto>
        <Texto style={estilos.subtituloSecao}>
          Conheça nossas instalações
        </Texto>

        <VideoViewComponent
          player={player}
          style={estilos.video}
          allowsFullscreen
          allowsPictureInPicture
        />
      </View>

      {/* Location Section */}
      <View style={estilos.secaoEscura}>
        <Texto style={estilos.tituloSecaoClaro}>Localização</Texto>
        <Texto style={estilos.subtituloSecaoClaro}>
          Av. Pedro Mendes, 1742 – São Bernardo do Campo, SP
        </Texto>
        <View style={estilos.mapaPlaceholder}>
          <Texto style={estilos.mapaTexto}>📍 Ver no Mapa</Texto>
        </View>
      </View>

      {/* Contact Footer */}
      <View style={estilos.footer}>
        <Texto style={estilos.footerTitulo}>Venha nos Conhecer</Texto>
        <View style={estilos.contatoRow}>
          <Texto style={estilos.contatoItem}>📱 WhatsApp: (11) 93776-0281</Texto>
        </View>
        <View style={estilos.contatoRow}>
          <Texto style={estilos.contatoItem}>
            📸 Instagram: @hotelElysianGrove
          </Texto>
        </View>
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "#FFF0DD",
  },
  banner: {
    backgroundColor: "#2A4F3D",
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
  },
  bannerTitulo: {
    fontFamily: "FonteBold",
    fontSize: 32,
    color: "#D4AF37",
    textAlign: "center",
    letterSpacing: 2,
  },
  bannerSubtitulo: {
    fontSize: 18,
    color: "#FFF0DD",
    textAlign: "center",
    fontStyle: "italic",
    marginTop: 8,
  },
  secao: {
    padding: 20,
    backgroundColor: "#FFF0DD",
  },
  secaoEscura: {
    padding: 20,
    backgroundColor: "#2A4F3D",
  },
  tituloSecao: {
    fontFamily: "FonteBold",
    fontSize: 26,
    color: "#2A4F3D",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 4,
  },
  subtituloSecao: {
    fontSize: 16,
    color: "#D4AF37",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 16,
  },
  tituloSecaoClaro: {
    fontFamily: "FonteBold",
    fontSize: 26,
    color: "#D4AF37",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 4,
  },
  subtituloSecaoClaro: {
    fontSize: 16,
    color: "#FFF0DD",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 16,
  },
  imagemSobre: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    marginBottom: 16,
  },
  textSobre: {
    color: "#8B6B4D",
    fontSize: 16,
    lineHeight: 26,
    textAlign: "justify",
  },
  textSobreNegrito: {
    fontFamily: "FonteBold",
    color: "#2A4F3D",
  },
  textoSobre: {
    color: "#8B6B4D",
    fontSize: 16,
    lineHeight: 26,
    textAlign: "justify",
  },
  negrito: {
    fontFamily: "FonteBold",
    color: "#2A4F3D",
  },
  listaServicos: {
    marginTop: 8,
  },
  itemServico: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
    paddingHorizontal: 8,
  },
  estrela: {
    color: "#D4AF37",
    fontSize: 18,
    lineHeight: 26,
  },
  textoServico: {
    color: "#FFF0DD",
    fontSize: 16,
    flex: 1,
    lineHeight: 26,
    letterSpacing: 1,
  },
  video: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    backgroundColor: "#000",
  },
  mapaPlaceholder: {
    backgroundColor: "#1a3d2e",
    borderRadius: 12,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  mapaTexto: {
    color: "#D4AF37",
    fontSize: 18,
    fontStyle: "italic",
  },
  footer: {
    backgroundColor: "#2A4F3D",
    padding: 24,
    paddingBottom: 40,
  },
  footerTitulo: {
    fontFamily: "FonteBold",
    fontSize: 22,
    color: "#D4AF37",
    textAlign: "center",
    marginBottom: 16,
  },
  contatoRow: {
    marginBottom: 8,
  },
  contatoItem: {
    color: "#FFF0DD",
    fontSize: 15,
    textAlign: "center",
  },
});
