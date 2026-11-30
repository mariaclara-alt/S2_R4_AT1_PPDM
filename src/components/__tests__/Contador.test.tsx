import React from "react";
// importando as ferramentas da testing library
// render --> desenha o componente em uma tela virtual
// fireEvent --> simula ações reais do usuário
// screen --> represneta a tela virtual para buscarmos os elementos
import { render, fireEvent, screen } from "@testing-library/react-native";
import { Contador } from "../Contador";

// cria um grupo para organizar os testes, todos os testes que pertencem ao mesmo componente
describe("Componente Contador", () => {
  //it() --> define um caso de teste
  it("1. deve exibir o título personalizado enviado via props", async () => {
    // renderiza o componente na tela
    await render(<Contador titulo="Pontuação do Jogo" />);

    // procura na tela virtual um element <Text> com esse texto exato
    expect(screen.getByText("Pontuação do Jogo")).toBeTruthy();
  });

  it("2. deve atualizar o valor corretamente após somar e subtrair em sequência", async () => {
    await render(<Contador />);

    // captura os elementos através do testID
    const botaoMais = screen.getByTestId("btn-incrementar");
    const botaoMenos = screen.getByTestId("btn-decrementar");
    const visor = screen.getByTestId("valor-contador");

    //simula 3 toque no botão 1+ e 1 toque no botão -1
    await fireEvent.press(botaoMais); // 1
    await fireEvent.press(botaoMais); // 2
    await fireEvent.press(botaoMais); // 3
    await fireEvent.press(botaoMenos); // 2

    //verifica se o conteudo exibido dentro do <Text testID="valor-contador"> é exatamenteigual a 2
    expect(visor.props.children).toBe(2);
  });

  it("3. deve manter o valor em 0 se o usuário clicar em -1 logo ao abrir o app", async () => {
    await render(<Contador />);

    const botaoMenos = screen.getByTestId("btn-decrementar");
    const visor = screen.getByTestId("valor-contador");

    await fireEvent.press(botaoMenos);
    await fireEvent.press(botaoMenos);

    expect(visor.props.children).toBe(0);
  });
});
