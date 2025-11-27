# Site de Perfil Discord

Um site pessoal moderno e elegante que exibe seu perfil do Discord em tempo real usando a API Lanyard.

**Autor:** [brunno47](https://github.com/brunno47)

## 🎨 Características

- **Design Moderno**: Card central transparente com efeitos 3D e animações fluidas
- **Fundo Preto**: Design minimalista com fundo totalmente preto
- **Chuva de Pétalas**: Animação de pétalas brancas caindo no fundo
- **Efeitos 3D**: Card interativo com rotação 3D ao mover o mouse
- **Tempo Real**: Atualização automática do status do Discord a cada 5 segundos
- **API Lanyard**: Integração completa com a API Lanyard
- **Responsivo**: Funciona perfeitamente em dispositivos móveis e desktop

## 🚀 Como Usar

### Opção 1: Configurar no código

1. Abra o arquivo `script.js`
2. Encontre a linha: `let DISCORD_ID = 'YOUR_DISCORD_ID';`
3. Substitua `YOUR_DISCORD_ID` pelo seu ID do Discord
4. (Opcional) Edite o texto "Sobre mim" na variável `ABOUT_TEXT`
5. Abra o arquivo `index.html` no navegador ou hospede em um servidor web

### Opção 2: Usar parâmetro na URL

1. Abra o arquivo `index.html` no navegador ou hospede em um servidor web
2. Adicione `?id=SEU_ID_DO_DISCORD` na URL
   - Exemplo: `index.html?id=123456789012345678`

## 📋 Como Obter seu ID do Discord

1. Ative o **Modo Desenvolvedor** no Discord:
   - Vá em Configurações → Avançado → Ativar Modo Desenvolvedor
2. Clique com o botão direito no seu perfil
3. Selecione **Copiar ID**

## 🎯 Funcionalidades

- **Avatar do Discord**: Exibe sua foto de perfil com efeito 3D
- **Nome de Exibição**: Mostra o display name (global_name) quando disponível
- **Status em Tempo Real**: Badge de status colorido (Online, Ausente, Ocupado, Offline)
- **Badges**: Exibe todas as badges do Discord (Staff, Partner, Hypesquad, etc.)
- **Spotify**: Seção dedicada mostrando música atual com capa do álbum e barra de progresso
- **Atividades**: Exibe suas atividades atuais (jogos, aplicativos, etc.)
- **Sobre Mim**: Seção personalizável para descrição
- **Informações do Perfil**: Mostra seu username e ID do Discord

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3 (com animações 3D e efeitos visuais)
- JavaScript (ES6+)
- API Lanyard (https://lanyard.rest)

## 📝 Notas

- O site atualiza automaticamente a cada 5 segundos
- Você precisa ter o Lanyard ativado no seu servidor Discord para que funcione
- Para ativar o Lanyard, adicione o bot Lanyard ao seu servidor Discord
- O site funciona melhor quando hospedado em um servidor web (GitHub Pages, Vercel, Netlify, etc.)

## 🔗 Links Úteis

- [API Lanyard](https://lanyard.rest)
- [Documentação Lanyard](https://github.com/Phineas/lanyard)

## 👤 Autor

**brunno47**

- GitHub: [@brunno47](https://github.com/brunno47)

## 📄 Licença

Este projeto é de código aberto e está disponível para uso pessoal.
