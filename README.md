# Fokus 🎯

> Produtividade e utilitários em um só lugar.

O **Fokus** é uma aplicação mobile desenvolvida em **React Native** (utilizando JSX) que combina ferramentas essenciais para o dia a dia: gestão de tempo, localização e organização de tarefas. O projeto foi construído com foco na prática de componentes funcionais, manipulação de estado e consumo de APIs externas.

---

## 📱 Funcionalidades

O aplicativo é dividido em três módulos principais:

### 1. Timer Pomodoro 🍅
Uma ferramenta completa para gestão de tempo baseada na técnica Pomodoro.
- **Foco:** Timer padrão para períodos de concentração.
- **Descanso Curto:** Timer para pausas rápidas.
- **Descanso Longo:** Timer para pausas maiores após ciclos de foco.

### 2. Busca de CEP 📍
Integração direta com a API **ViaCEP**.
- O usuário digita o CEP e o app preenche automaticamente o endereço (Logradouro, Bairro, Cidade, UF).
- Tratamento de erros para CEPs inválidos ou inexistentes.

### 3. Lista de Tarefas (To-Do List) ✅
Um gerenciador de tarefas com operações CRUD completas, interface construída puramente em JSX.
- **Create:** Adicionar novas tarefas.
- **Read:** Visualização listada das tarefas.
- **Update:** Marcar tarefas como concluídas ou editar o texto.
- **Delete:** Remover tarefas da lista.

---

## 🛠️ Tecnologias Utilizadas

* **[React Native](https://reactnative.dev/)**: Framework principal.
* **JSX**: Estrutura declarativa de interface.
* **JavaScript (ES6+)**: Lógica da aplicação.
* **React Hooks**: `useState`, `useEffect` e `useFocusEffect` para gerenciamento de estado e ciclo de vida.
* **Fetch API**: Para requisições HTTP (ViaCEP).

## 🚀 Como rodar o projeto

Siga os passos abaixo para executar o projeto em sua máquina local.

### Pré-requisitos
Antes de começar, certifique-se de ter instalado em sua máquina:
* [Node.js](https://nodejs.org/en/) (versão LTS recomendada).
* Gerenciador de pacotes (NPM ou Yarn).
* Ambiente React Native configurado (Expo Go no celular ou Emulador Android/iOS).

### Passo a passo

1. **Clone o repositório**
   Abra o terminal e execute:
   ```bash
   git clone [https://github.com/ogabrielsilvaa/fokus_v2.git](https://github.com/ogabrielsilvaa/fokus_v2.git)
   
2. **Entre na pasta do projeto**
   cd fokus

3. **Instale as dependências Execute um dos comandos abaixo:**
   npm install
   # ou, se preferir yarn:
   yarn install

4. **Execute o projeto Para iniciar o servidor de desenvolvimento (Metro Bundler):**
   npx expo start
