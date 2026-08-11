# DeviceResourceApp

Aplicativo em **React Native + Expo** que acessa recursos nativos do dispositivo:
solicita permissões ao usuário, abre a **galeria de fotos** para selecionar e exibir
uma imagem, e lê a **lista de contatos** exibindo-a em uma `FlatList`.

Atividade desenvolvida a partir do guia *"Guia Passo a Passo: Manipulando galeria de
imagens e contatos em React Native"* (Etec Bento Quirino).

## Requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- Aplicativo **Expo Go** instalado no celular (Android ou iOS), ou um emulador
  Android / simulador iOS configurado

## Como executar

```bash
git clone https://github.com/<usuario>/DeviceResourceApp.git
cd DeviceResourceApp
npm install
npx expo start
```

Com o servidor rodando, escaneie o QR Code exibido no terminal com o aplicativo
**Expo Go** (Android) ou com a câmera do iPhone (iOS). Também é possível pressionar
`a` para abrir no emulador Android ou `i` para o simulador iOS.

> **Importante:** a galeria e os contatos são recursos nativos e **não funcionam no
> navegador** (`npx expo start --web`). Use um dispositivo físico ou emulador.

## Estrutura do projeto

```
DeviceResourceApp/
├── App.js                                  # Componente principal
├── app.json                                # Configuração do Expo e permissões
└── src/
    └── components/
        ├── ImagePickerComponent.js         # Permissão + galeria de imagens
        └── ContactsComponent.js            # Permissão + lista de contatos
```

## Permissões configuradas

As permissões ficam declaradas em [`app.json`](app.json):

| Plataforma | Chave | Permissões |
| --- | --- | --- |
| iOS | `ios.infoPlist` | `NSPhotoLibraryUsageDescription`, `NSContactsUsageDescription` |
| Android | `android.permissions` | `READ_CONTACTS`, `WRITE_CONTACTS`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE` |

Além disso, os *config plugins* de `expo-image-picker` e `expo-contacts` estão
registrados em `plugins`, definindo as mensagens exibidas ao usuário no momento em
que o sistema operacional solicita a autorização.

## Bibliotecas utilizadas

| Biblioteca | Função |
| --- | --- |
| `expo-image-picker` | Solicitar permissão e abrir a galeria de fotos |
| `expo-contacts` | Solicitar permissão e ler os contatos do dispositivo |
| `@expo/vector-icons` | Ícones (`FontAwesome`) de telefone e e-mail na lista |

## Funcionamento

### 1. Galeria de imagens (`ImagePickerComponent.js`)

1. O botão **"Selecionar Imagem"** chama `ImagePicker.requestMediaLibraryPermissionsAsync()`.
2. Se o `status` for diferente de `granted`, o app exibe um `Alert` **e** uma mensagem
   fixa na tela, sem quebrar a aplicação.
3. Com a permissão concedida, `launchImageLibraryAsync()` abre a galeria.
4. O cancelamento do usuário é tratado separadamente da recusa de permissão.
5. A URI da imagem é guardada em estado (`useState`) e renderizada em um `<Image>`.

### 2. Contatos (`ContactsComponent.js`)

1. `Contacts.requestPermissionsAsync()` é chamado ao montar o componente
   (`useEffect`) e novamente pelo botão **"Recarregar Contatos"**.
2. Recusa de permissão gera `Alert` + mensagem na tela e mantém a lista vazia.
3. `getContactsAsync()` busca os contatos pedindo apenas os campos necessários
   (`Emails` e `PhoneNumbers`), dentro de um `try/catch`.
4. Os contatos são renderizados em uma **`FlatList`**, que faz renderização
   preguiçosa e mantém o desempenho mesmo com muitos registros.

### 3. Tratamento de permissão negada

Os dois componentes cobrem os três cenários possíveis:

- **Permissão concedida** → o recurso nativo é executado normalmente.
- **Permissão negada** → `Alert` explicativo + mensagem persistente na interface.
- **Permissão negada permanentemente** (`canAskAgain === false`) → mensagem
  orientando o usuário a liberar o acesso nas configurações do sistema, já que o
  app não pode mais exibir o diálogo nativo.

## Observações sobre o código do guia

O guia foi escrito para uma versão anterior do Expo SDK. Este projeto usa o
**Expo SDK 57**, onde a API do `expo-image-picker` mudou. As adaptações foram:

| Guia (SDK antigo) | Este projeto (SDK 57) |
| --- | --- |
| `mediaTypes: ImagePicker.MediaTypeOptions.Images` | `mediaTypes: ['images']` (`MediaTypeOptions` está descontinuado) |
| `result.cancelled` | `result.canceled` |
| `result.uri` | `result.assets[0].uri` |

O guia também sugere envolver o `ContactsComponent` em um `ScrollView`. Isso foi
evitado de propósito: uma `FlatList` dentro de um `ScrollView` perde a
virtualização e gera o aviso *"VirtualizedLists should never be nested inside
plain ScrollViews"*. A própria `FlatList` já cuida da rolagem da lista.

## Autor

Miguel Carriscar — Etec Bento Quirino
