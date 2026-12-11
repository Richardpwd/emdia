# EmDia

App de autocuidado para registrar o consumo de água e os remédios do dia. *Um cuidado de cada vez.*

Projeto da AP3 de **Webmobile** (ADS, FPO), prof. Esp. Wellington Menezes.

> O EmDia **não recomenda** remédios, doses nem metas. Ele apenas registra o que a pessoa informa. Todos os dados do protótipo são fictícios.

## Tecnologias

- React Native + Expo (**SDK 58**) + TypeScript
- Expo Router (abas + modal)
- lucide-react-native + react-native-svg (ícones de traço fino)
- react-native-safe-area-context
- AsyncStorage (persistência local, funciona sem internet)

## Como executar

```bash
npm install
npx expo start
```

Abra com o **Expo Go** no celular (a versão do Expo Go precisa ser compatível com o SDK 58) ou use um emulador Android (`a` no terminal do Expo).

Outros comandos: `npm run typecheck`, `npm run lint`.

## Estrutura

```
src/
  app/            rotas: (tabs)/ início, água, remédios + modal novo-remedio
  components/     PrimaryButton, WaterCard, MedicineItem, WaterLogItem
  contexts/       EmDiaContext (estado compartilhado entre telas)
  data/           dados de teste do roteiro
  theme/          cores, espaçamentos e tipografia
  types/          tipos TypeScript
  utils/          formatação de data e ml
```

## Andamento por etapa

- [x] 1. Preparação: projeto, tema e três abas
- [x] 2. Interface: componentes e telas com dados de teste (conferir com o Figma)
- [x] 3. Água: atalhos, histórico, total e progresso (RF01 a RF04)
- [x] 4. Remédios: cadastro, lista, marcação e próximo remédio (RF05 a RF08)
- [x] 5. Persistência: salvar, carregar e reiniciar o dia (RF09 e RF10)
- [X] 6. Acabamento: estados vazios e acessibilidade prontos; faltam testes no aparelho, capturas e vídeo

## Persistência (RF09 e RF10)

Os dados ficam salvos no aparelho com AsyncStorage (chave `@emdia:state`), então o app funciona sem internet.

- **Primeira abertura:** começa com os dados de teste do roteiro.
- **Salvar:** a cada mudança em água ou remédios.
- **Carregar:** ao abrir o app.
- **Reiniciar o dia:** apaga os registros de água e volta os remédios para pendente (os remédios cadastrados continuam). Acontece sozinho quando a data muda (ao abrir ou voltar ao app) e também pelo botão **Reiniciar o dia** na tela Início.

## Integrantes

Domingos Guilherme Silva Gomes,
Joel Rodrigo Benchimol Antero,
Luiz Fernando Martins Oliveira,
Felipe Lima Cavalcante,
Richard de Souza Siqueira
