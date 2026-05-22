const listaServicos = {
  itens: {
    titulo: "Nossos Serviços Exclusivos",
    lista: [
      {
        id: 1,
        nome: "Spa na Natureza",
        descricao:
          "Massagens com óleos orgânicos em cabines de vidro com vista para a floresta. Uma experiência de relaxamento profundo em meio à natureza exuberante.",
        detalhe:
          "Duração: 90 min por R$ 450 | Pacote casal 120 min por R$ 700. Disponível todos os dias das 9h às 20h. Reserva antecipada obrigatória.",
        imagem: require("../../assets/images/servicos/spa1.jpeg"),
        slider: [
          require("../../assets/images/servicos/spa1.jpeg"),
          require("../../assets/images/servicos/spa2.jpeg"),
          require("../../assets/images/servicos/spa3.jpeg"),
        ],
      },
      {
        id: 2,
        nome: "Trilhas Guiadas com Piquenique Gourmet",
        descricao:
          "Caminhada exclusiva com guia especializado + cesta com queijos finos, frutas selecionadas e espumante premium.",
        detalhe:
          "R$ 300 por pessoa (experiência de 3 horas). Saídas às 8h e 14h. Equipamentos de trilha fornecidos. Máximo 8 pessoas por grupo.",
        imagem: require("../../assets/images/servicos/trilha1.jpeg"),
        slider: [
          require("../../assets/images/servicos/trilha1.jpeg"),
          require("../../assets/images/servicos/trilha2.jpeg"),
          require("../../assets/images/servicos/trilha3.jpeg"),
        ],
      },
      {
        id: 3,
        nome: "Jantar Sob as Estrelas",
        descricao:
          "Menu degustação de 5 pratos elaborado pelo chef + vinhos selecionados em deck privativo com vista panorâmica.",
        detalhe:
          "R$ 600 por pessoa com harmonização completa. Jantar servido das 19h às 23h. Dresscode: traje passeio. Reserva com 48h de antecedência.",
        imagem: require("../../assets/images/servicos/jantar1.jpeg"),
        slider: [
          require("../../assets/images/servicos/jantar1.jpeg"),
          require("../../assets/images/servicos/jantar2.jpeg"),
          require("../../assets/images/servicos/jantar3.jpeg"),
        ],
      },
      {
        id: 4,
        nome: "Suite com Piscina Privativa",
        descricao:
          "Diária completa com mordomo 24h, café da manhã gourmet servido na varanda e acesso à piscina de borda infinita exclusiva.",
        detalhe:
          "A partir de R$ 2.800 por noite. Promoção lua de mel: R$ 2.300 com decoração especial incluída. Check-in: 15h | Check-out: 12h.",
        imagem: require("../../assets/images/servicos/suite1.jpeg"),
        slider: [
          require("../../assets/images/servicos/suite1.jpeg"),
          require("../../assets/images/servicos/suite2.jpeg"),
          require("../../assets/images/servicos/suite3.jpeg"),
        ],
      },
      {
        id: 5,
        nome: "Yoga ao Amanhecer no Lago",
        descricao:
          "Aulas matinais com instrutores certificados à beira do lago, com vista privilegiada para o nascer do sol entre as montanhas.",
        detalhe:
          "R$ 120 aula avulsa | R$ 500 pacote 5 aulas. Sessões às 6h30 e 7h30. Tapetes e acessórios fornecidos. Todas as habilidades bem-vindas.",
        imagem: require("../../assets/images/servicos/yoga1.jpeg"),
        slider: [
          require("../../assets/images/servicos/yoga1.jpeg"),
          require("../../assets/images/servicos/yoga2.jpeg"),
          require("../../assets/images/servicos/yoga3.jpeg"),
        ],
      },
      {
        id: 6,
        nome: "Degustação de Vinhos Artesanais",
        descricao:
          "Seleção exclusiva de 4 vinhos raros nacionais e importados com acompanhamentos de queijos artesanais e embutidos selecionados.",
        detalhe:
          "R$ 250 por pessoa. Sessões às 16h e 19h. Sommelière certificada conduz a experiência. Grupo mínimo 2 pessoas.",
        imagem: require("../../assets/images/servicos/vinho1.jpeg"),
        slider: [
          require("../../assets/images/servicos/vinho1.jpeg"),
          require("../../assets/images/servicos/vinho2.jpeg"),
          require("../../assets/images/servicos/vinho3.jpeg"),
        ],
      },
      {
        id: 7,
        nome: "Noite de Cinema sob as Árvores",
        descricao:
          "Sessão privativa ao ar livre com projeção em tela gigante, pipoca trufada artesanal e cobertores de cashmere.",
        detalhe:
          "R$ 1.200 para até 6 pessoas. Disponível sexta, sábado e domingo. Escolha do filme pelo hóspede. Bebidas artesanais incluídas.",
        imagem: require("../../assets/images/servicos/cine1.jpeg"),
        slider: [
          require("../../assets/images/servicos/cine1.jpeg"),
          require("../../assets/images/servicos/cine2.jpeg"),
          require("../../assets/images/servicos/cine3.jpeg"),
        ],
      },
      {
        id: 8,
        nome: "Passeio de Barco com Champanhe",
        descricao:
          "Caiaque ou barco a remos pelo lago sereno do hotel com taça de Veuve Clicquot e petiscos gourmet.",
        detalhe:
          "R$ 400 para o casal (1h30). Disponível das 7h às 18h. Equipamentos de segurança fornecidos. Instrutor acompanha iniciantes.",
        imagem: require("../../assets/images/servicos/barco1.jpeg"),
        slider: [
          require("../../assets/images/servicos/barco1.jpeg"),
          require("../../assets/images/servicos/barco2.jpeg"),
          require("../../assets/images/servicos/barco3.jpeg"),
        ],
      },
      {
        id: 9,
        nome: "Workshop de Sustentabilidade",
        descricao:
          "Oficina imersiva de cultivo de ervas medicinais e aromáticas com culinária zero waste guiada por especialista.",
        detalhe:
          "R$ 180 por pessoa (inclui kit de 3 mudas de plantas). Sábados e domingos às 10h. Duração 2h30. Avental e materiais fornecidos.",
        imagem: require("../../assets/images/servicos/work1.jpeg"),
        slider: [
          require("../../assets/images/servicos/work1.jpeg"),
          require("../../assets/images/servicos/work2.jpeg"),
          require("../../assets/images/servicos/work3.jpeg"),
        ],
      },
      {
        id: 10,
        nome: "Churrasco na Floresta",
        descricao:
          "Carnes nobres premium — Wagyu, cordeiro e cortes especiais — assadas em fogo de chão com técnica tradicional.",
        detalhe:
          "R$ 350 por pessoa com open bar de drinks artesanais. Disponível aos sábados às 13h. Máximo 20 pessoas. Reserva até quinta-feira.",
        imagem: require("../../assets/images/servicos/churras1.jpeg"),
        slider: [
          require("../../assets/images/servicos/churras1.jpeg"),
          require("../../assets/images/servicos/churras2.jpeg"),
          require("../../assets/images/servicos/churras3.jpeg"),
        ],
      },
    ],
  },
};

export default listaServicos;