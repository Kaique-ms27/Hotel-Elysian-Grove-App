# 🏨 Hotel Elysian Grove — App Mobile

Aplicativo mobile do **Hotel Elysian Grove** desenvolvido com **React Native + Expo (TypeScript)**.

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado na sua máquina:

- [Node.js](https://nodejs.org/) versão **18 ou superior**
- [Git](https://git-scm.com/)
- **Expo Go** no seu celular — disponível na [App Store](https://apps.apple.com/app/expo-go/id982107779) ou [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

Para verificar se o Node está instalado, rode no terminal:
```bash
node -v
```

---

## 🚀 Como rodar o projeto

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/hotelElysianGrove.git
cd hotelElysianGrove
```

### 2. Instale as dependências

O projeto já possui um arquivo `.npmrc` que evita conflitos de versão automaticamente.
Basta rodar:

```bash
npm install
```

> Se aparecer algum erro de dependência, tente:
> ```bash
> npm install --legacy-peer-deps
> ```

### 3. Instale os módulos nativos do Expo

```bash
npx expo install expo-font expo-video expo-camera expo-status-bar
```

### 4. Inicie o projeto

```bash
npm start
```

O terminal vai exibir um **QR Code**. Abra o aplicativo **Expo Go** no seu celular e escaneie o QR Code para visualizar o app.

> **Dica:** O celular e o computador precisam estar na **mesma rede Wi-Fi**.

---

## 📁 Estrutura do Projeto

```
hotelElysianGrove/
│
├── assets/
│   └── images/
│       └── servicos/          ← Imagens dos serviços do hotel
│           ├── spa1.jpeg
│           ├── spa2.jpeg
│           ├── spa3.jpeg
│           └── ... (3 fotos por serviço)
│
├── src/
│   ├── componentes/
│   │   └── Texto.tsx          ← Componente de texto padrão (fonte Montserrat)
│   │
│   ├── mocks/
│   │   └── servicos.tsx       ← Dados dos 10 serviços do hotel
│   │
│   └── telas/
│       ├── Home/
│       │   └── index.tsx      ← Tela inicial: banner, sobre nós, vídeo tour
│       │
│       ├── Servicos/
│       │   ├── index.tsx      ← Lista de serviços (FlatList)
│       │   └── Item.tsx       ← Card de cada serviço + Modal com slider de fotos
│       │
│       └── Perfil/
│           └── index.tsx      ← Perfil do hóspede: câmera + formulário
│
├── App.tsx                    ← Configuração principal: fontes + navegação
├── app.json                   ← Configuração do Expo (splash screen, plugins)
├── index.ts                   ← Ponto de entrada do app
├── package.json               ← Dependências do projeto
├── tsconfig.json              ← Configuração do TypeScript
└── .npmrc                     ← Evita conflitos de dependências (legacy-peer-deps)
```

---

## 📱 Telas do App

| Tela | O que faz |
|---|---|
| **Início** | Exibe banner do hotel, seção "Sobre Nós", lista de serviços em destaque e vídeo tour com reprodução automática em loop |
| **Serviços** | Lista completa dos 10 serviços em Cards. Ao clicar em "Ver Detalhes", abre um Modal com slider de 3 fotos e informações de reserva |
| **Meu Perfil** | Formulário com Nome, E-mail e WhatsApp. Permite tirar foto com a câmera do dispositivo. Dados salvos localmente no aparelho |

---

## 🖼️ Imagens dos Serviços

As imagens devem estar em `assets/images/servicos/` com a seguinte nomenclatura:

| Serviço | Arquivos esperados |
|---|---|
| Spa na Natureza | `spa1.jpeg`, `spa2.jpeg`, `spa3.jpeg` |
| Trilhas com Piquenique | `trilha1.jpeg`, `trilha2.jpeg`, `trilha3.jpeg` |
| Jantar Sob as Estrelas | `jantar1.jpeg`, `jantar2.jpeg`, `jantar3.jpeg` |
| Suite com Piscina | `suite1.jpeg`, `suite2.jpeg`, `suite3.jpeg` |
| Yoga ao Amanhecer | `yoga1.jpeg`, `yoga2.jpeg`, `yoga3.jpeg` |
| Degustação de Vinhos | `vinho1.jpeg`, `vinho2.jpeg`, `vinho3.jpeg` |
| Cinema sob as Árvores | `cine1.jpeg`, `cine2.jpeg`, `cine3.jpeg` |
| Passeio de Barco | `barco1.jpeg`, `barco2.jpeg`, `barco3.jpeg` |
| Workshop Sustentabilidade | `work1.jpeg`, `work2.jpeg`, `work3.jpeg` |
| Churrasco na Floresta | `churras1.jpeg`, `churras2.jpeg`, `churras3.jpeg` |

---

## 🎨 Identidade Visual

| Elemento | Cor |
|---|---|
| Verde principal | `#2A4F3D` |
| Dourado | `#D4AF37` |
| Fundo creme | `#FFF0DD` |
| Marrom texto | `#8B6B4D` |

Fonte: **Montserrat** (Google Fonts via `@expo-google-fonts/montserrat`)

---

## ❓ Problemas Comuns

**Erro `ERESOLVE` ao instalar dependências:**
```bash
npm install --legacy-peer-deps
```

**App não aparece no Expo Go:**
Verifique se o celular e o computador estão na mesma rede Wi-Fi. Se ainda não funcionar, pressione `s` no terminal para alternar para o modo **Expo Go**.

**Erro de câmera no perfil:**
Aceite a permissão de câmera quando o app solicitar. Se negou anteriormente, vá em Configurações do celular > Apps > Expo Go > Permissões > Câmera.

---

## 🛠️ Tecnologias Utilizadas

- [Expo SDK 55](https://expo.dev/)
- [React Native 0.83](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/) — Bottom Tabs
- [React Native Paper](https://reactnativepaper.com/) — Cards
- [expo-video](https://docs.expo.dev/versions/latest/sdk/video/) — Vídeo tour
- [expo-camera](https://docs.expo.dev/versions/latest/sdk/camera/) — Foto de perfil
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) — Persistência local
