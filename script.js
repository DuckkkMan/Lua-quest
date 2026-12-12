const lessons = [
{title:"Conhecendo a programação",category:"COMEÇO",intro:"Entenda o que é um programa, como as instruções funcionam e onde a linguagem Lua aparece.",sections:[
{heading:"Programar é dar instruções",text:"Um programa é uma sequência de instruções. O computador segue essas instruções na ordem definida. Programar é aprender a escrever instruções claras para resolver um problema."},
{heading:"O que é Lua?",text:"Lua é uma linguagem de programação leve, usada em jogos, aplicações e ferramentas. No Roblox usamos Luau, uma linguagem derivada de Lua com recursos próprios. Aprender a base de Lua ajuda a entender Luau."},
{heading:"Seu primeiro comando: print",text:"A função print mostra uma informação no console. Experimente observar cada parte do exemplo:",code:'print("Olá, mundo!")',explain:"print é o nome da função. Os parênteses agrupam o que será enviado a ela. As aspas marcam o texto que queremos exibir."},
{heading:"Código é escrito com precisão",text:"Aspas, parênteses e letras maiúsculas importam. print e Print não são a mesma coisa. Um símbolo fora do lugar pode mudar o resultado ou causar um erro."}],
activities:[
{type:"ESCREVA CÓDIGO",prompt:"Mostre exatamente a mensagem Lua é legal no console.",context:"Use a função print e coloque a mensagem entre aspas.",label:"CÓDIGO LUA",placeholder:"Escreva uma linha de Lua...",hint:"A estrutura é print( ... ). O texto precisa ficar entre aspas.",answers:['print("Lua é legal")',"print('Lua é legal')"],solution:'print("Lua é legal")',explain:"print recebe o texto entre parênteses e o exibe no console."},
{type:"ENTENDA O CÓDIGO",prompt:"O que este código faz?",context:'print("Bem-vindo")',label:"EXPLIQUE COM SUAS PALAVRAS",placeholder:"Digite o que acontece...",hint:"Pense no que a função print faz.",answers:["mostra bem-vindo no console","exibe bem-vindo no console","mostra o texto bem-vindo","exibe o texto bem-vindo"],solution:'print("Bem-vindo")',explain:"O código exibe o texto Bem-vindo no console. Ele não cria uma variável nem altera um objeto."},
{type:"CORRIJA O CÓDIGO",prompt:"Corrija o código para que ele funcione e mostre Oi.",context:'print("Oi"',label:"CÓDIGO CORRIGIDO",placeholder:"Reescreva o código corrigido...",hint:"Compare a abertura e o fechamento dos parênteses.",answers:['print("Oi")',"print('Oi')"],solution:'print("Oi")',explain:"Faltava fechar o parêntese da chamada de print."}]},
{title:"Comentários",category:"CÓDIGO LEGÍVEL",intro:"Aprenda a deixar anotações no código sem alterar o que o programa executa.",sections:[
{heading:"Comentários são para pessoas",text:"Comentários explicam uma intenção, registram uma observação ou ajudam alguém a entender uma parte do programa. O interpretador ignora comentários de uma linha."},
{heading:"O símbolo --",text:"Em Lua, dois sinais de menos iniciam um comentário de uma linha. Tudo depois deles, naquela linha, é ignorado:",code:'-- Mostra uma saudação\nprint("Olá!")',explain:"A primeira linha é uma anotação. A segunda é uma instrução executável."},
{heading:"Comente o motivo, não o óbvio",text:"Um comentário como -- soma 2 + 2 antes de uma soma pode não ajudar muito. Prefira explicar por que aquela operação é necessária ou registrar uma decisão importante."}],
activities:[
{type:"ESCREVA CÓDIGO",prompt:"Escreva o comentário Primeiro teste e, na linha seguinte, mostre Testando com print.",context:"O comentário deve estar sozinho na primeira linha.",label:"CÓDIGO LUA",placeholder:"Duas linhas de código...",hint:"Comece a primeira linha com -- e use print na segunda.",answers:['-- Primeiro teste\nprint("Testando")',"-- Primeiro teste\nprint('Testando')"],solution:'-- Primeiro teste\nprint("Testando")',explain:"O interpretador ignora a linha iniciada por -- e executa a chamada print."},
{type:"INTERPRETE",prompt:"Qual linha será executada como comando?",context:'-- print("A")\nprint("B")',label:"SUA RESPOSTA",placeholder:"Digite A ou B...",hint:"A linha que começa com -- é um comentário.",answers:["b","linha b","segunda","segunda linha"],solution:'print("B")',explain:"A primeira linha é comentário. Apenas a segunda chamada de print é executada."},
{type:"CORRIJA O CÓDIGO",prompt:"O texto abaixo deveria ter um comentário explicando que o código inicia o jogo. Corrija a primeira linha.",context:'- inicia o jogo\nprint("Começou")',label:"CÓDIGO CORRIGIDO",placeholder:"Escreva as duas linhas...",hint:"Um comentário de uma linha começa com dois sinais de menos.",answers:['-- inicia o jogo\nprint("Começou")',"-- inicia o jogo\nprint('Começou')"],solution:'-- inicia o jogo\nprint("Começou")',explain:"Um único sinal de menos não inicia um comentário. Em Lua usamos --."}]},
{title:"Variáveis",category:"ARMAZENAR DADOS",intro:"Guarde informações em nomes e reutilize esses valores em diferentes partes do programa.",sections:[
{heading:"Uma etiqueta para um valor",text:"Uma variável associa um nome a um valor. Imagine uma caixa etiquetada: em vez de repetir o conteúdo, você usa o nome para acessá-lo."},
{heading:"Criando com local",text:"A palavra local declara uma variável local. O sinal de igual atribui um valor:",code:'local jogador = "Mia"\nprint(jogador)',explain:'A variável jogador guarda o texto "Mia". Depois, print(jogador) acessa o valor guardado.'},
{heading:"Atribuir não é comparar",text:"Neste momento, = está atribuindo um valor. Mais adiante você verá ==, que é usado para comparar se dois valores são iguais."},
{heading:"Bons nomes",text:"Use nomes que indiquem o conteúdo: moedas, nomeDoJogador ou nivel. Lua diferencia maiúsculas de minúsculas: pontos e Pontos são nomes diferentes."}],
activities:[
{type:"ESCREVA CÓDIGO",prompt:"Crie uma variável local chamada moedas com o valor 25 e depois mostre o valor dela.",context:"Faça a atribuição na primeira linha e use print na segunda.",label:"CÓDIGO LUA",placeholder:"Duas linhas de código...",hint:"Use local moedas = 25 e depois print(moedas).",answers:["local moedas = 25\nprint(moedas)"],solution:"local moedas = 25\nprint(moedas)",explain:"A variável recebe 25. O segundo comando lê o valor armazenado e o exibe."},
{type:"ENTENDA O CÓDIGO",prompt:"Qual valor será mostrado no console?",context:'local nome = "Nina"\nprint(nome)',label:"VALOR EXIBIDO",placeholder:"Digite o valor...",hint:"print recebe o nome da variável, não o nome da variável como texto.",answers:["nina",'"nina"',"Nina"],solution:'"Nina"',explain:'A variável nome guarda a string "Nina", então esse é o valor exibido.'},
{type:"CORRIJA O CÓDIGO",prompt:"O código deveria criar uma variável local chamada pontos com valor 10. Corrija-o.",context:"local = pontos 10",label:"CÓDIGO CORRIGIDO",placeholder:"Escreva a declaração correta...",hint:"A ordem é local, nome da variável, = e valor.",answers:["local pontos = 10"],solution:"local pontos = 10",explain:"A declaração correta segue a estrutura local nome = valor."}]},
{title:"Tipos de dados",category:"VALORES",intro:"Diferencie textos, números e valores lógicos. O tipo determina como cada valor pode ser usado.",sections:[
{heading:"String: texto",text:"Uma string representa texto e fica entre aspas simples ou duplas.",code:'local nome = "Lua"\nlocal aviso = \'Bem-vindo\'',explain:'"Lua" e \'Bem-vindo\' são strings.'},
{heading:"Number: números",text:"O tipo number representa números inteiros ou decimais. Números não precisam de aspas:",code:"local vidas = 3\nlocal velocidade = 4.5",explain:"3 e 4.5 são números. Escrever \"3\" com aspas criaria uma string, não um number."},
{heading:"Boolean: verdadeiro ou falso",text:"Boolean possui apenas dois valores: true e false. Eles não usam aspas.",code:"local estaAtivo = true\nlocal portaAberta = false",explain:"true e false são valores lógicos que representam estados."},
{heading:"Descubra o tipo",text:"A função type informa o tipo de um valor. Isso é útil para investigar dados:",code:'print(type("Lua"))\nprint(type(10))\nprint(type(false))',explain:'O resultado será string, number e boolean, respectivamente.'}],
activities:[
{type:"CLASSIFIQUE",prompt:"Associe o tipo correto ao valor 42.",context:"Responda com o nome do tipo em Lua: string, number ou boolean.",label:"TIPO DO VALOR",placeholder:"Digite o tipo...",hint:"42 não tem aspas e não é true nem false.",answers:["number"],solution:"number",explain:"42 é um número. Sem aspas, Lua o interpreta como number."},
{type:"ESCREVA CÓDIGO",prompt:"Crie três variáveis: nome com texto Lua, nivel com número 4 e ativo com true.",context:"Use local em cada declaração. Não precisa usar print.",label:"CÓDIGO LUA",placeholder:"Escreva as três declarações...",hint:'Use aspas apenas em "Lua".',answers:['local nome = "Lua"\nlocal nivel = 4\nlocal ativo = true',"local nome = 'Lua'\nlocal nivel = 4\nlocal ativo = true"],solution:'local nome = "Lua"\nlocal nivel = 4\nlocal ativo = true',explain:"nome é string, nivel é number e ativo é boolean."},
{type:"IDENTIFIQUE O ERRO",prompt:"A intenção era guardar o número 100, mas a variável ficou como texto. Corrija.",context:'local moedas = "100"',label:"CÓDIGO CORRIGIDO",placeholder:"Reescreva a declaração...",hint:"Remova as aspas para que 100 seja um número.",answers:["local moedas = 100"],solution:"local moedas = 100",explain:"Aspas transformam o conteúdo em string. Sem aspas, 100 é number."}]},
{title:"Operações matemáticas",category:"CÁLCULOS",intro:"Faça cálculos, use operadores e guarde os resultados em variáveis.",sections:[
{heading:"Os operadores básicos",text:"Lua usa + para adição, - para subtração, * para multiplicação e / para divisão.",code:"local soma = 9 + 3\nlocal diferenca = 9 - 3\nlocal produto = 9 * 3\nlocal quociente = 9 / 3",explain:"As operações são calculadas e seus resultados são atribuídos às variáveis."},
{heading:"Resto da divisão",text:"O operador % retorna o resto de uma divisão. Ele é muito usado para verificar se um número é par ou ímpar.",code:"local resto = 10 % 3\nprint(resto)",explain:"10 dividido por 3 deixa resto 1, então o programa mostra 1."},
{heading:"Potência",text:"O operador ^ calcula potência:",code:"local resultado = 2 ^ 3\nprint(resultado)",explain:"2 elevado a 3 é 8."},
{heading:"Ordem das operações",text:"Parênteses ajudam a deixar a ordem explícita. Assim como na matemática, multiplicações e divisões são resolvidas antes de adições e subtrações.",code:"local resultado = (2 + 3) * 4",explain:"Primeiro 2 + 3 resulta em 5. Depois 5 * 4 resulta em 20."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"Qual número será exibido?",context:"local resultado = 7 * 3 - 2\nprint(resultado)",label:"RESULTADO",placeholder:"Digite o número...",hint:"Faça primeiro a multiplicação e depois a subtração.",answers:["19"],solution:"19",explain:"7 * 3 resulta em 21. Depois 21 - 2 resulta em 19."},
{type:"ESCREVA CÓDIGO",prompt:"Crie uma variável chamada resto que guarde o resto de 17 dividido por 5 e mostre o resultado.",context:"Use o operador de resto da divisão.",label:"CÓDIGO LUA",placeholder:"Escreva duas linhas...",hint:"O operador de resto em Lua é %.",answers:["local resto = 17 % 5\nprint(resto)"],solution:"local resto = 17 % 5\nprint(resto)",explain:"17 dividido por 5 deixa resto 2. O operador % retorna esse resto."},
{type:"RESOLVA",prompt:"Uma loja tem 12 moedas e recebe mais 8. Depois divide o total igualmente entre 4 jogadores. Escreva o cálculo em uma variável total.",context:"Use parênteses para deixar a ordem clara.",label:"CÓDIGO LUA",placeholder:"Declare a variável total...",hint:"Some 12 + 8 antes de dividir por 4.",answers:["local total = (12 + 8) / 4"],solution:"local total = (12 + 8) / 4",explain:"Primeiro a soma resulta em 20. Dividindo por 4, cada jogador recebe 5 moedas."}]},
{title:"Juntando textos",category:"STRINGS",intro:"Combine strings com o operador de concatenação e monte mensagens usando variáveis.",sections:[
{heading:"O operador ..",text:"Em Lua, dois pontos finais juntos (..) concatenam strings, ou seja, juntam textos.",code:'local nome = "Lia"\nprint("Olá, " .. nome)',explain:'O resultado é Olá, Lia. O operador .. junta a string fixa com o valor da variável.'},
{heading:"Espaços fazem parte do texto",text:"Lua não adiciona espaços automaticamente. Se precisar de espaço entre palavras, inclua-o em uma das strings.",code:'local item = "poção"\nlocal mensagem = "Você ganhou uma " .. item',explain:"O espaço depois de uma faz parte da primeira string."},
{heading:"Número e texto",text:"Para converter um número em texto, use tostring. Para converter texto numérico em número, existe tonumber. Só faça a conversão quando fizer sentido.",code:'local nivel = 5\nlocal texto = "Nível: " .. tostring(nivel)',explain:"tostring transforma o número em string para que ele seja concatenado."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"Qual mensagem será formada?",context:'local nome = "Bia"\nprint("Oi, " .. nome .. "!")',label:"MENSAGEM",placeholder:"Digite a mensagem...",hint:"Junte o texto inicial, o valor de nome e o ponto de exclamação.",answers:["oi, bia!","Oi, Bia!"],solution:'Oi, Bia!',explain:"O operador .. une os três pedaços de texto em uma única mensagem."},
{type:"ESCREVA CÓDIGO",prompt:"Crie uma variável mensagem que junte o texto Tenho e o valor da variável moedas, que vale 30, usando tostring.",context:"A mensagem final deve ser Tenho 30 moedas.",label:"CÓDIGO LUA",placeholder:"Declare moedas e mensagem...",hint:'Use .. para concatenar e tostring(moedas) para converter o número.',answers:['local moedas = 30\nlocal mensagem = "Tenho " .. tostring(moedas) .. " moedas"'],solution:'local moedas = 30\nlocal mensagem = "Tenho " .. tostring(moedas) .. " moedas"',explain:"tostring converte 30 em texto e .. junta as partes da mensagem."},
{type:"CORRIJA O CÓDIGO",prompt:"Corrija a expressão para juntar os dois textos corretamente.",context:'local nome = "Kai"\nlocal mensagem = "Olá, " + nome',label:"CÓDIGO CORRIGIDO",placeholder:"Escreva as duas linhas...",hint:"O operador + é para somar números. Para juntar strings, use dois pontos finais.",answers:['local nome = "Kai"\nlocal mensagem = "Olá, " .. nome'],solution:'local nome = "Kai"\nlocal mensagem = "Olá, " .. nome',explain:"Em Lua, .. concatena strings. O operador + não é usado para juntar textos."}]},
{title:"Comparações",category:"LÓGICA",intro:"Compare valores e produza resultados booleanos que podem ser usados em decisões.",sections:[
{heading:"Comparar valores",text:"Uma comparação resulta em true ou false. O operador == verifica igualdade. Já = continua sendo atribuição.",code:"print(5 == 5)\nprint(5 == 3)",explain:"A primeira comparação resulta em true; a segunda, em false."},
{heading:"Maior e menor",text:"Use > para maior, < para menor, >= para maior ou igual e <= para menor ou igual.",code:"print(10 > 4)\nprint(3 <= 3)",explain:"10 é maior que 4. E 3 é menor ou igual a 3."},
{heading:"Diferente",text:"O operador ~= verifica se dois valores são diferentes.",code:'print("Lua" ~= "Roblox")',explain:"Como os textos são diferentes, o resultado é true."},
{heading:"Comparações são expressões",text:"Você pode guardar o resultado de uma comparação em uma variável booleana e usar esse valor depois.",code:"local temAcesso = idade >= 13",explain:"temAcesso recebe true se idade for maior ou igual a 13; caso contrário, recebe false."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"O que será exibido?",context:"print(8 >= 10)",label:"RESULTADO",placeholder:"Digite true ou false...",hint:"8 não é maior nem igual a 10.",answers:["false"],solution:"false",explain:"A comparação é falsa porque 8 é menor que 10."},
{type:"ESCREVA CÓDIGO",prompt:"Crie uma variável local chamado podeEntrar que receba true se moedas for maior ou igual a 50.",context:"Considere que moedas já existe. Escreva apenas a declaração da variável.",label:"CÓDIGO LUA",placeholder:"Declare podeEntrar...",hint:"Use >= para maior ou igual.",answers:["local podeEntrar = moedas >= 50"],solution:"local podeEntrar = moedas >= 50",explain:"A comparação moedas >= 50 resulta em true ou false e esse valor é guardado na variável."},
{type:"CORRIJA O OPERADOR",prompt:"A intenção é verificar se pontos é igual a 100. Corrija o operador.",context:"local completou = pontos = 100",label:"CÓDIGO CORRIGIDO",placeholder:"Escreva a declaração...",hint:"Para comparar igualdade, use dois sinais de igual.",answers:["local completou = pontos == 100"],solution:"local completou = pontos == 100",explain:"== compara dois valores. Um único = é usado para atribuir valores."}]},
{title:"Tomando decisões: if e else",category:"CONTROLE DE FLUXO",intro:"Faça o programa escolher o que executar dependendo de uma condição.",sections:[
{heading:"A estrutura if",text:"if executa um bloco somente quando a condição é verdadeira. A condição precisa resultar em true ou false.",code:'local moedas = 80\nif moedas >= 50 then\n    print("Pode comprar")\nend',explain:"Se moedas for pelo menos 50, o texto será exibido. end marca o fim do bloco."},
{heading:"Adicionando else",text:"else define o que fazer quando a condição do if for falsa.",code:'if moedas >= 50 then\n    print("Pode comprar")\nelse\n    print("Moedas insuficientes")\nend',explain:"Apenas um dos dois blocos será executado: o do if ou o do else."},
{heading:"Mais de uma possibilidade com elseif",text:"elseif permite testar outra condição quando a primeira não foi verdadeira.",code:'if nota >= 7 then\n    print("Aprovado")\nelseif nota >= 5 then\n    print("Recuperação")\nelse\n    print("Reprovado")\nend',explain:"Lua verifica as condições de cima para baixo e executa o primeiro bloco cuja condição for verdadeira."},
{heading:"Indentação",text:"Os espaços no início das linhas não são o que define o bloco em Lua, mas manter a indentação ajuda a enxergar onde cada bloco começa e termina."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"Qual texto será exibido?",context:'local energia = 20\nif energia > 20 then\n    print("Cheia")\nelse\n    print("Baixa")\nend',label:"RESULTADO",placeholder:"Digite o texto exibido...",hint:"A condição usa >, não >=. 20 não é maior que 20.",answers:["baixa"],solution:'Baixa',explain:"A condição 20 > 20 é falsa, então o bloco else é executado."},
{type:"ESCREVA CÓDIGO",prompt:"Escreva uma estrutura que mostre Acesso permitido se nivel for maior ou igual a 5. Caso contrário, mostre Acesso negado.",context:"Use if, else e end.",label:"CÓDIGO LUA",placeholder:"Escreva a estrutura completa...",hint:"A condição é nivel >= 5. Coloque cada print no bloco correto.",answers:['if nivel >= 5 then\n    print("Acesso permitido")\nelse\n    print("Acesso negado")\nend'],solution:'if nivel >= 5 then\n    print("Acesso permitido")\nelse\n    print("Acesso negado")\nend',explain:"if testa a condição, else trata o caso contrário e end fecha a estrutura."},
{type:"ANALISE A LÓGICA",prompt:"Qual condição deve substituir o espaço para entrar no bloco quando vidas for zero?",context:'if ______ then\n    print("Fim de jogo")\nend',label:"CONDIÇÃO",placeholder:"Digite a condição...",hint:"Você quer verificar igualdade entre vidas e zero.",answers:["vidas == 0"],solution:"vidas == 0",explain:"== verifica igualdade. Quando vidas vale 0, a condição resulta em true."}]}

,{title:"Operadores lógicos",category:"LÓGICA",intro:"Combine condições com and, or e not para construir verificações mais completas.",sections:[
{heading:"and: as duas condições precisam ser verdadeiras",text:"O operador and só resulta em true quando os dois lados são verdadeiros. Ele é útil quando uma ação exige mais de um requisito.",code:"local temChave = true\nlocal portaAberta = false\nlocal podePassar = temChave and portaAberta",explain:"podePassar só será true se temChave e portaAberta forem true."},
{heading:"or: basta uma condição",text:"O operador or resulta em true quando pelo menos um dos lados é verdadeiro.",code:"local temPasse = false\nlocal eAdministrador = true\nlocal temAcesso = temPasse or eAdministrador",explain:"Como eAdministrador é true, temAcesso também será true."},
{heading:"not: inverte o valor",text:"not transforma true em false e false em true.",code:"local bloqueado = false\nlocal liberado = not bloqueado",explain:"Como bloqueado é false, not bloqueado resulta em true."},
{heading:"Agrupe condições",text:"Use parênteses quando quiser deixar clara a ordem de avaliação de uma expressão lógica."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"Qual será o valor de resultado?",context:"local resultado = true and false",label:"RESULTADO",placeholder:"Digite true ou false...",hint:"and só resulta em true quando os dois lados são true.",answers:["false"],solution:"false",explain:"Um dos lados é false, então a expressão inteira resulta em false."},
{type:"ESCREVA CÓDIGO",prompt:"Crie uma variável podeComprar que seja true quando moedas for pelo menos 20 E estoque for maior que zero.",context:"As variáveis moedas e estoque já existem.",label:"CÓDIGO LUA",placeholder:"Declare podeComprar...",hint:"Use >= para o valor mínimo, > para estoque e and para combinar.",answers:["local podeComprar = moedas >= 20 and estoque > 0"],solution:"local podeComprar = moedas >= 20 and estoque > 0",explain:"and exige que as duas comparações sejam verdadeiras."},
{type:"CORRIJA A EXPRESSÃO",prompt:"A variável precisa ser true quando o jogador NÃO estiver bloqueado. Corrija a expressão.",context:"local podeJogar = not bloqueado",label:"EXPRESSÃO",placeholder:"Escreva a expressão correta...",hint:"A palavra not inverte um boolean. A expressão já mostra a estrutura esperada.",answers:["local podeJogar = not bloqueado"],solution:"local podeJogar = not bloqueado",explain:"not bloqueado será true quando bloqueado for false."}]}
,{title:"Repetições: while e repeat",category:"LOOPS",intro:"Faça uma tarefa se repetir enquanto uma condição permitir, sem copiar a mesma linha várias vezes.",sections:[
{heading:"Por que usar loops?",text:"Imagine contar de 1 até 100. Escrever cem comandos print seria trabalhoso. Um loop repete um bloco de código de forma controlada."},
{heading:"while",text:"while verifica a condição antes de executar o bloco. Se ela for false desde o começo, o bloco não executa nenhuma vez.",code:"local contador = 1\nwhile contador <= 3 do\n    print(contador)\n    contador = contador + 1\nend",explain:"O contador começa em 1. A cada repetição, aumenta. Quando chega a 4, a condição fica falsa e o loop termina."},
{heading:"repeat ... until",text:"repeat executa o bloco primeiro e verifica a condição no final. Por isso, ele executa pelo menos uma vez.",code:"local contador = 1\nrepeat\n    print(contador)\n    contador = contador + 1\nuntil contador > 3",explain:"A condição de parada é verificada depois do bloco."},
{heading:"Evite loops infinitos",text:"Se a condição de um while nunca ficar falsa, o programa pode ficar preso repetindo. Garanta que algo dentro do bloco faça a condição avançar."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"Quais números serão mostrados?",context:"local n = 1\nwhile n <= 3 do\n    print(n)\n    n = n + 1\nend",label:"SEQUÊNCIA",placeholder:"Ex.: 1, 2, 3",hint:"O contador começa em 1 e aumenta 1 depois de cada print.",answers:["1, 2, 3","1 2 3","1\n2\n3"],solution:"1, 2, 3",explain:"O loop imprime 1, depois 2 e 3. Quando n passa a valer 4, ele para."},
{type:"ESCREVA CÓDIGO",prompt:"Complete um while que mostre os números de 1 até 5.",context:"Use contador como variável. Atualize o contador dentro do loop.",label:"CÓDIGO LUA",placeholder:"Escreva o while completo...",hint:"A condição pode ser contador <= 5. Não esqueça de incrementar e fechar com end.",answers:["local contador = 1\nwhile contador <= 5 do\n    print(contador)\n    contador = contador + 1\nend"],solution:"local contador = 1\nwhile contador <= 5 do\n    print(contador)\n    contador = contador + 1\nend",explain:"O contador aumenta a cada repetição, então a condição eventualmente se torna falsa."},
{type:"IDENTIFIQUE O PROBLEMA",prompt:"Por que este loop nunca termina?",context:"local n = 1\nwhile n <= 3 do\n    print(n)\nend",label:"EXPLICAÇÃO",placeholder:"Explique o que está faltando...",hint:"Observe o valor de n: ele muda dentro do loop?",answers:["n nunca muda","o contador não aumenta","falta incrementar n","a variável n não é atualizada"],solution:"n = n + 1",explain:"Como n permanece 1, a condição n <= 3 continua verdadeira para sempre. É necessário atualizar n."}]}
,{title:"Repetição: for",category:"LOOPS",intro:"Use o for numérico quando souber quantas vezes quer repetir uma ação ou qual intervalo percorrer.",sections:[
{heading:"for numérico",text:"O for numérico recebe um valor inicial, um valor final e, opcionalmente, um passo.",code:"for i = 1, 5 do\n    print(i)\nend",explain:"A variável i percorre 1, 2, 3, 4 e 5. O passo padrão é 1."},
{heading:"Definindo o passo",text:"O terceiro valor define quanto o contador muda a cada repetição. Pode ser positivo ou negativo.",code:"for i = 0, 10, 2 do\n    print(i)\nend",explain:"O loop mostra 0, 2, 4, 6, 8 e 10."},
{heading:"Contagem regressiva",text:"Um passo negativo permite contar para trás:",code:"for i = 5, 1, -1 do\n    print(i)\nend",explain:"O contador começa em 5 e diminui até chegar a 1."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"Quantas vezes o print será executado?",context:"for i = 1, 4 do\n    print(i)\nend",label:"QUANTIDADE",placeholder:"Digite um número...",hint:"Conte os valores de 1 até 4, incluindo os dois limites.",answers:["4","quatro"],solution:"4",explain:"O loop percorre 1, 2, 3 e 4: quatro repetições."},
{type:"ESCREVA CÓDIGO",prompt:"Escreva um for que mostre os números de 2 até 10, pulando de 2 em 2.",context:"Use o terceiro valor do for para definir o passo.",label:"CÓDIGO LUA",placeholder:"Escreva o loop...",hint:"O início é 2, o fim é 10 e o passo é 2.",answers:["for i = 2, 10, 2 do\n    print(i)\nend"],solution:"for i = 2, 10, 2 do\n    print(i)\nend",explain:"O passo 2 faz o contador avançar de dois em dois."},
{type:"CORRIJA O LOOP",prompt:"A intenção é contar de 5 até 1. Corrija o passo.",context:"for i = 5, 1, 1 do\n    print(i)\nend",label:"CÓDIGO CORRIGIDO",placeholder:"Reescreva o for...",hint:"Para diminuir o contador, o passo precisa ser negativo.",answers:["for i = 5, 1, -1 do\n    print(i)\nend"],solution:"for i = 5, 1, -1 do\n    print(i)\nend",explain:"O passo -1 diminui o contador a cada repetição."}]}
,{title:"Funções",category:"REUTILIZAÇÃO",intro:"Agrupe instruções em funções para organizar o programa e reutilizar comportamentos.",sections:[
{heading:"O que é uma função?",text:"Uma função é um bloco de código que pode ser chamado quando necessário. Em vez de copiar as mesmas instruções, você define o comportamento uma vez.",code:'local function cumprimentar()\n    print("Olá!")\nend\n\ncumprimentar()',explain:"A definição cria a função. A chamada cumprimentar() executa o bloco."},
{heading:"Parâmetros",text:"Parâmetros são informações recebidas pela função. Eles permitem que a mesma função trabalhe com valores diferentes.",code:'local function cumprimentar(nome)\n    print("Olá, " .. nome)\nend\n\ncumprimentar("Lia")',explain:"nome é um parâmetro. Na chamada, o argumento 'Lia' é recebido por ele."},
{heading:"return",text:"return envia um valor de volta para quem chamou a função. Isso permite calcular algo e guardar o resultado.",code:"local function dobrar(numero)\n    return numero * 2\nend\n\nlocal resultado = dobrar(4)",explain:"A função retorna 8, que é armazenado em resultado."},
{heading:"Função não é chamada sozinha",text:"Definir uma função não executa o conteúdo dela. É preciso chamá-la, usando o nome seguido de parênteses."}],
activities:[
{type:"ESCREVA CÓDIGO",prompt:"Crie uma função chamada avisar que mostre Pronto! e depois chame essa função.",context:"Use local function e finalize a definição com end.",label:"CÓDIGO LUA",placeholder:"Defina e chame a função...",hint:"Primeiro escreva local function avisar() ... end. Depois escreva avisar().",answers:['local function avisar()\n    print("Pronto!")\nend\n\navisar()'],solution:'local function avisar()\n    print("Pronto!")\nend\n\navisar()',explain:"A função é definida e, na última linha, chamada para executar o print."},
{type:"ENTENDA O CÓDIGO",prompt:"Qual valor a função retorna?",context:"local function somar(a, b)\n    return a + b\nend\n\nprint(somar(3, 4))",label:"RESULTADO",placeholder:"Digite o valor...",hint:"A função recebe 3 e 4 e retorna a soma.",answers:["7"],solution:"7",explain:"a recebe 3, b recebe 4 e return devolve 3 + 4, que é 7."},
{type:"ESCREVA CÓDIGO",prompt:"Crie uma função dobro que receba numero e retorne esse valor multiplicado por 2.",context:"Não precisa chamar a função.",label:"CÓDIGO LUA",placeholder:"Escreva a função...",hint:"Use return numero * 2 dentro da função.",answers:["local function dobro(numero)\n    return numero * 2\nend"],solution:"local function dobro(numero)\n    return numero * 2\nend",explain:"O parâmetro recebe o valor enviado e return devolve o dobro."}]}
,{title:"Tabelas",category:"ESTRUTURAS DE DADOS",intro:"Armazene vários valores em uma única estrutura e acesse cada informação usando chaves.",sections:[
{heading:"Criando uma tabela",text:"Tabelas são uma das estruturas mais importantes de Lua. Elas podem guardar listas, configurações e objetos organizados por chaves.",code:'local jogador = {nome = "Nina", moedas = 20}\nprint(jogador.nome)',explain:"A tabela jogador possui as chaves nome e moedas. A notação com ponto acessa a chave nome."},
{heading:"Acessando e alterando",text:"Você pode ler um valor com ponto ou colchetes e também atribuir um novo valor a uma chave.",code:'local item = {nome = "Chave"}\nitem.nome = "Mapa"\nprint(item["nome"])',explain:'A chave nome passa a guardar "Mapa". Colchetes permitem acessar a chave como expressão.'},
{heading:"Listas",text:"Uma tabela também pode funcionar como lista. Em Lua, os índices de listas normalmente começam em 1.",code:'local frutas = {"maçã", "pera", "uva"}\nprint(frutas[1])',explain:'frutas[1] acessa o primeiro item, "maçã".'},
{heading:"Cuidado com chaves inexistentes",text:"Se você tentar acessar uma chave que não existe, o resultado será nil. Isso não cria a chave automaticamente."}],
activities:[
{type:"ESCREVA CÓDIGO",prompt:"Crie uma tabela jogador com as chaves nome = Ana e nivel = 2.",context:"Use uma tabela com chaves nomeadas.",label:"CÓDIGO LUA",placeholder:"Declare a tabela...",hint:'Use chaves: {nome = "Ana", nivel = 2}.',answers:['local jogador = {nome = "Ana", nivel = 2}',"local jogador = {nome = 'Ana', nivel = 2}"],solution:'local jogador = {nome = "Ana", nivel = 2}',explain:"A tabela guarda dois campos: uma string em nome e um número em nivel."},
{type:"PREVEJA O RESULTADO",prompt:"Qual valor será exibido?",context:'local cores = {"azul", "verde", "roxo"}\nprint(cores[2])',label:"VALOR",placeholder:"Digite a cor...",hint:"Listas em Lua começam no índice 1.",answers:["verde"],solution:'"verde"',explain:"O índice 2 aponta para o segundo elemento da lista: verde."},
{type:"ALTERE UMA TABELA",prompt:"Altere a chave moedas da tabela jogador para 50.",context:"local jogador = {nome = \"Ivo\", moedas = 10}",label:"CÓDIGO LUA",placeholder:"Escreva a atribuição...",hint:"Use jogador.moedas = 50.",answers:["jogador.moedas = 50"],solution:"jogador.moedas = 50",explain:"A atribuição substitui o valor atual da chave moedas por 50."}]}
,{title:"Percorrendo tabelas",category:"ESTRUTURAS DE DADOS",intro:"Use loops para acessar vários itens de uma tabela sem precisar escrever cada índice manualmente.",sections:[
{heading:"ipairs para listas",text:"ipairs percorre os índices numéricos em sequência, começando em 1, até encontrar uma posição sem valor.",code:'local frutas = {"maçã", "pera", "uva"}\nfor indice, fruta in ipairs(frutas) do\n    print(indice, fruta)\nend',explain:"A cada repetição, indice recebe a posição e fruta recebe o valor daquela posição."},
{heading:"pairs para chaves",text:"pairs percorre os pares de chave e valor de uma tabela. A ordem não deve ser tratada como garantida.",code:'local dados = {nome = "Bia", nivel = 4}\nfor chave, valor in pairs(dados) do\n    print(chave, valor)\nend',explain:"A cada repetição, chave e valor recebem um par existente na tabela."},
{heading:"Qual usar?",text:"Para uma lista sequencial, ipairs costuma ser a escolha clara. Para percorrer todas as chaves de uma tabela, use pairs."}],
activities:[
{type:"INTERPRETE",prompt:"Quantas vezes o loop executa o print?",context:'local itens = {"A", "B", "C"}\nfor indice, item in ipairs(itens) do\n    print(item)\nend',label:"QUANTIDADE",placeholder:"Digite um número...",hint:"A lista tem três posições preenchidas em sequência.",answers:["3","três"],solution:"3",explain:"ipairs percorre as três posições da lista."},
{type:"ESCREVA CÓDIGO",prompt:"Escreva um loop que percorra a tabela nomes com ipairs e mostre cada nome.",context:'local nomes = {"Lia", "Noah"}',label:"CÓDIGO LUA",placeholder:"Escreva o for...",hint:"Use for indice, nome in ipairs(nomes) do ... end.",answers:["for indice, nome in ipairs(nomes) do\n    print(nome)\nend","for _, nome in ipairs(nomes) do\n    print(nome)\nend"],solution:"for indice, nome in ipairs(nomes) do\n    print(nome)\nend",explain:"ipairs fornece o índice e o valor de cada item da lista."},
{type:"ESCOLHA A FUNÇÃO",prompt:"Qual função é mais adequada para percorrer chaves nomeadas como nome, nivel e moedas?",context:"A tabela não é uma lista numérica sequencial.",label:"FUNÇÃO",placeholder:"Digite pairs ou ipairs...",hint:"Você quer percorrer todas as chaves da tabela, não uma sequência numérica.",answers:["pairs"],solution:"pairs",explain:"pairs percorre os pares de chave e valor de uma tabela."}]}
,{title:"nil e escopo",category:"FUNDAMENTOS",intro:"Entenda valores ausentes e onde uma variável pode ser acessada.",sections:[
{heading:"O que é nil?",text:"nil representa a ausência de um valor. Uma chave que não existe em uma tabela retorna nil.",code:'local jogador = {nome = "Lia"}\nprint(jogador.pontos)',explain:"Como a chave pontos não foi criada, o acesso retorna nil."},
{heading:"Variáveis locais",text:"Uma variável declarada com local só pode ser acessada dentro do escopo em que foi criada. Em geral, use local para evitar variáveis globais desnecessárias.",code:"local pontos = 10\ndo\n    local bonus = 5\n    print(pontos + bonus)\nend",explain:"pontos está disponível no bloco interno. bonus existe apenas dentro do bloco do do."},
{heading:"Verificando se existe",text:"Você pode comparar um valor com nil para verificar se ele está ausente.",code:'if jogador.pontos == nil then\n    print("Ainda sem pontos")\nend',explain:"A comparação verifica se a chave pontos ainda não possui valor."}],
activities:[
{type:"PREVEJA O RESULTADO",prompt:"O que jogador.idade retorna?",context:'local jogador = {nome = "Ivo"}\nprint(jogador.idade)',label:"VALOR",placeholder:"Digite o valor...",hint:"A tabela não possui uma chave idade.",answers:["nil"],solution:"nil",explain:"Chaves ausentes em uma tabela retornam nil."},
{type:"ESCREVA CÓDIGO",prompt:"Escreva uma condição que verifique se personagem.vida é nil.",context:"Use if e end. Não precisa adicionar um print.",label:"CÓDIGO LUA",placeholder:"Escreva a condição...",hint:"Compare com dois sinais de igual e o valor nil.",answers:["if personagem.vida == nil then\nend"],solution:"if personagem.vida == nil then\nend",explain:"A condição será verdadeira quando vida não tiver um valor definido."},
{type:"IDENTIFIQUE O ESCOPO",prompt:"A variável temporaria pode ser acessada fora do bloco do?",context:"do\n    local temporaria = 10\nend\nprint(temporaria)",label:"RESPOSTA",placeholder:"Responda sim ou não...",hint:"A variável foi declarada como local dentro do bloco do.",answers:["não","nao"],solution:"Não",explain:"Não. O escopo de temporaria termina no end do bloco do."}]}
,{title:"Primeiros passos no Roblox Luau",category:"ROBLOX",intro:"Conecte os fundamentos de Lua ao Luau, a linguagem usada para programar experiências no Roblox.",sections:[
{heading:"Lua e Luau",text:"Roblox usa Luau, uma linguagem derivada de Lua 5.1 com recursos e ferramentas próprios. Muitos fundamentos que você aprendeu continuam iguais, mas algumas APIs e recursos são específicos do Roblox."},
{heading:"Variáveis e serviços",text:"No Roblox, scripts usam serviços para acessar partes do jogo. game:GetService busca um serviço pelo nome.",code:'local Players = game:GetService("Players")\nlocal Workspace = game:GetService("Workspace")',explain:"As variáveis guardam referências aos serviços Players e Workspace."},
{heading:"Eventos",text:"Eventos permitem reagir a ações ou mudanças. Por exemplo, Players.PlayerAdded é disparado quando um jogador entra no servidor.",code:'local Players = game:GetService("Players")\n\nPlayers.PlayerAdded:Connect(function(player)\n    print(player.Name .. " entrou no jogo")\nend)',explain:"Connect registra uma função que será chamada quando o evento acontecer."},
{heading:"Servidor e cliente",text:"Scripts de servidor controlam regras importantes e dados confiáveis do jogo. LocalScripts cuidam de interações e interfaces locais. O servidor deve validar ações recebidas do cliente."}],
activities:[
{type:"IDENTIFIQUE",prompt:"Qual serviço contém os jogadores conectados à experiência?",context:'local Players = game:GetService("Players")',label:"SERVIÇO",placeholder:"Digite o nome do serviço...",hint:"O próprio nome da variável no exemplo indica o serviço.",answers:["players"],solution:"Players",explain:"O serviço Players permite acessar jogadores e eventos relacionados a eles."},
{type:"ESCREVA CÓDIGO",prompt:"Escreva a linha que obtém o serviço Workspace usando game:GetService.",context:"Guarde a referência em uma variável local chamada Workspace.",label:"CÓDIGO LUAU",placeholder:"Escreva a declaração...",hint:'Use local Workspace = game:GetService("Workspace").',answers:['local Workspace = game:GetService("Workspace")',"local Workspace = game:GetService('Workspace')"],solution:'local Workspace = game:GetService("Workspace")',explain:"GetService retorna a referência ao serviço Workspace."},
{type:"ENTENDA A SEGURANÇA",prompt:"Onde deve ficar a validação de uma compra importante enviada pelo jogador?",context:"O cliente pode ser modificado por quem está jogando.",label:"RESPOSTA",placeholder:"Responda servidor ou cliente...",hint:"Não confie em valores enviados pelo dispositivo do jogador.",answers:["servidor"],solution:"Servidor",explain:"O servidor precisa validar preço, saldo e permissões antes de concluir a compra."}]}
];

function readStore(key,fallback){try{const value=localStorage.getItem(key);return value===null?fallback:JSON.parse(value);}catch(error){console.warn("Dados locais inválidos:",key);return fallback;}}
const savedCompleted=readStore("lua-path-completed",[]);
const state={current:0,task:0,completed:Array.isArray(savedCompleted)?savedCompleted:[]};
const $=s=>document.querySelector(s);
const normalize=v=>v.trim().replace(/\r/g,"").replace(/[\t ]+/g," ").split("\n").map(x=>x.trim()).join("\n");
function save(){localStorage.setItem("lua-path-completed",JSON.stringify(state.completed));renderPath();}
function progress(){const n=state.completed.length;$("#top-progress-label").textContent=Math.round(n/lessons.length*100)+"% concluído";$("#top-progress-fill").style.width=(n/lessons.length*100)+"%";}
function renderPath(){
 const path=$("#path");let html="";
 lessons.forEach((lesson,i)=>{const done=state.completed.includes(i),unlocked=i===0||state.completed.includes(i-1);const status=done?"CONCLUÍDA":unlocked?"DISPONÍVEL":"BLOQUEADA";html+='<div class="path-node"><button class="node-button '+(done?"done":unlocked?"unlocked":"")+'" data-open="'+i+'" '+(!unlocked?"disabled":"")+' aria-label="'+lesson.title+'">'+(done?"✓":unlocked?"★":"·")+'</button><span class="node-badge '+(unlocked?"ready":"")+'">'+status+'</span><div class="node-label"><strong>'+String(i+1).padStart(2,"0")+'. '+lesson.title+'</strong><span>'+lesson.category+' · '+lesson.activities.length+' atividades</span></div></div>';});
 path.innerHTML=html+'<div class="path-end">FIM DO CAMINHO — POR ENQUANTO</div>';progress();
}
function show(id){["path-view","learn-view","activity-view","study-tool-view"].forEach(x=>{const el=$("#"+x);if(el)el.hidden=x!==id;});window.scrollTo({top:0,behavior:"smooth"});}
function escapeHtml(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");}
function renderLearn(i){state.current=i;const l=lessons[i];$("#learn-number").textContent="ETAPA "+String(i+1).padStart(2,"0");$("#learn-title").textContent=l.title;$("#learn-intro").textContent=l.intro;$("#learn-content").innerHTML=l.sections.map(s=>'<section><h2>'+s.heading+'</h2><p>'+s.text+'</p>'+(s.code?'<div class="example"><div class="example-head"><span>EXEMPLO EM LUA</span><button class="copy-button" data-copy="'+encodeURIComponent(s.code)+'">Copiar código</button></div><pre>'+escapeHtml(s.code)+'</pre></div>':'')+(s.explain?'<div class="explain-line">'+s.explain+'</div>':'')+'</section>').join("");show("learn-view");}
function renderTask(){const l=lessons[state.current],t=l.activities[state.task];$("#activity-unit").textContent="ETAPA "+String(state.current+1).padStart(2,"0");$("#activity-title").textContent=l.title;$("#activity-counter").textContent=(state.task+1)+" / "+l.activities.length;$("#activity-progress-fill").style.width=(state.task/l.activities.length*100)+"%";$("#task-type").textContent=t.type;$("#task-prompt").textContent=t.prompt;$("#task-context").textContent=t.context||"";$("#answer-label").textContent=t.label||"SUA RESPOSTA";$("#answer-code").placeholder=t.placeholder||"Escreva sua resposta...";$("#answer-code").value="";$("#hint-box").hidden=true;$("#feedback").hidden=true;$("#solution-button").hidden=true;$("#solution-box").hidden=true;$("#continue-button").hidden=true;show("activity-view");}
function check(){const t=lessons[state.current].activities[state.task],answer=normalize($("#answer-code").value).toLowerCase(),accepted=t.answers.map(x=>normalize(x).toLowerCase()),fb=$("#feedback");fb.hidden=false;if(accepted.includes(answer)){fb.className="feedback success";fb.textContent="Resposta correta! "+t.explain;$("#solution-button").hidden=true;$("#continue-button").hidden=false;$("#activity-progress-fill").style.width=((state.task+1)/lessons[state.current].activities.length*100)+"%";}else{fb.className="feedback error";fb.textContent="Ainda não. Revise a explicação, confira os operadores e tente novamente. Você pode pedir uma dica.";$("#solution-button").hidden=false;}}
function nextTask(){if(state.task<lessons[state.current].activities.length-1){state.task++;renderTask();return;}if(!state.completed.includes(state.current)){state.completed.push(state.current);save();}renderPath();show("path-view");}
document.addEventListener("click",async e=>{
 const open=e.target.closest("[data-open]");if(open){const i=Number(open.dataset.open);if(i===0||state.completed.includes(i-1))renderLearn(i);return;}
 const copy=e.target.closest("[data-copy]");if(copy){try{await navigator.clipboard.writeText(decodeURIComponent(copy.dataset.copy));copy.textContent="Copiado!";}catch{copy.textContent="Copie manualmente";}return;}
 const action=e.target.closest("[data-action]")?.dataset.action;if(!action)return;
 if(action==="home"||action==="path"){show("path-view");const search=document.querySelector("#sidebar-search");if(search)search.value="";document.querySelector("#study-sidebar")?.classList.remove("mobile-open");}
 if(action==="reset"&&confirm("Apagar todo o progresso e reiniciar o caminho?")){state.completed=[];state.current=0;state.task=0;localStorage.removeItem("lua-path-completed");renderPath();show("path-view");}
 if(action==="to-activities"){state.task=0;renderTask();}
 if(action==="back-learn")renderLearn(state.current);
 if(action==="check")check();
 if(action==="hint"){const box=$("#hint-box");box.textContent=lessons[state.current].activities[state.task].hint;box.hidden=false;}
 if(action==="solution"){const t=lessons[state.current].activities[state.task];$("#solution-box").textContent=t.solution+"\n\n"+t.explain;$("#solution-box").hidden=false;}
 if(action==="next-task")nextTask();
});
renderPath();


// Recursos extras: pesquisa, favoritos, anotações, revisão e preferências.
const extraState = {
  bookmarks: Array.isArray(readStore("lua-bookmarks", []))?readStore("lua-bookmarks", []):[],
  notes: readStore("lua-notes", {})&&typeof readStore("lua-notes", {})==="object"?readStore("lua-notes", {}):{},
  settings: readStore("lua-settings", {accent:"green",font:"normal",motion:true})&&typeof readStore("lua-settings", {accent:"green",font:"normal",motion:true})==="object"?readStore("lua-settings", {accent:"green",font:"normal",motion:true}):{accent:"green",font:"normal",motion:true},
  review: false
};
function safeStore(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch(error){console.warn("Não foi possível salvar:",error);}}
function applySettings(){
  document.documentElement.dataset.accent=extraState.settings.accent||"green";
  document.documentElement.dataset.font=extraState.settings.font||"normal";
  document.documentElement.dataset.motion=extraState.settings.motion===false?"off":"on";
  const accentNames={green:"Verde",blue:"Azul",purple:"Roxo"};
  const accent=$("#setting-accent");if(accent)accent.value=extraState.settings.accent||"green";
  const font=$("#setting-font");if(font)font.value=extraState.settings.font||"normal";
  const motion=$("#setting-motion");if(motion)motion.checked=extraState.settings.motion!==false;
  const name=$("#accent-name");if(name)name.textContent=accentNames[extraState.settings.accent||"green"];
}
function addPathTools(){
  const heading=document.querySelector(".path-heading");
  if(heading&&!$("#path-search")){
    const tools=document.createElement("div");tools.className="path-tools";
    tools.innerHTML='<label class="search-wrap"><span>⌕</span><input id="path-search" type="search" placeholder="Buscar etapa..." autocomplete="off"></label><button class="secondary-button" data-action="review">↻ Revisar etapas</button>';
    heading.append(tools);
    $("#path-search").addEventListener("input",filterPath);
  }
  if(!$("#path-stats")){
    const stats=document.createElement("div");stats.id="path-stats";stats.className="path-stats";
    stats.innerHTML='<div><strong id="stat-lessons">0</strong><span>etapas</span></div><div><strong id="stat-tasks">0</strong><span>atividades</span></div><div><strong id="stat-done">0%</strong><span>concluído</span></div>';
    $("#path").before(stats);
  }
  if(!$("#settings-dialog")){
    const dialog=document.createElement("div");dialog.id="settings-dialog";dialog.className="modal-backdrop";dialog.hidden=true;
    dialog.innerHTML='<section class="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title"><div class="modal-head"><div><p class="eyebrow">PREFERÊNCIAS</p><h2 id="settings-title">Personalizar o curso</h2></div><button class="icon-button" data-action="close-settings" aria-label="Fechar">×</button></div><label>Cor de destaque<select id="setting-accent"><option value="green">Verde</option><option value="blue">Azul</option><option value="purple">Roxo</option></select></label><label>Tamanho do texto<select id="setting-font"><option value="small">Pequeno</option><option value="normal">Normal</option><option value="large">Grande</option></select></label><label class="switch-row"><span>Reduzir animações</span><input id="setting-motion" type="checkbox" checked></label><p class="settings-note">As preferências e o progresso ficam salvos neste navegador.</p><button class="primary-button full-button" data-action="close-settings">Salvar e fechar</button></section>';
    document.body.append(dialog);
  }
  const topbar=document.querySelector(".topbar");
  if(topbar&&!$("#settings-open")){const b=document.createElement("button");b.id="settings-open";b.className="settings-open";b.dataset.action="settings";b.textContent="⚙ Opções";topbar.append(b);}
  const learnContent=$("#learn-content");
  if(learnContent&&!$("#lesson-notes")){
    const notes=document.createElement("section");notes.id="lesson-notes";notes.className="notes-panel";
    notes.innerHTML='<label for="lesson-note">MINHAS ANOTAÇÕES</label><textarea id="lesson-note" placeholder="Anote dúvidas, exemplos ou lembretes desta etapa..."></textarea><span>Salvo automaticamente neste navegador.</span>';
    learnContent.after(notes);
  }
}
function filterPath(){
  const q=($("#path-search")?.value||"").trim().toLocaleLowerCase("pt-BR");
  document.querySelectorAll(".path-node").forEach(node=>{node.hidden=!node.textContent.toLocaleLowerCase("pt-BR").includes(q);});
  const end=document.querySelector(".path-end");if(end)end.hidden=!!q;
}
function refreshExtraStats(){
  const tasks=lessons.reduce((sum,l)=>sum+l.activities.length,0);
  if($("#stat-lessons"))$("#stat-lessons").textContent=lessons.length;
  if($("#stat-tasks"))$("#stat-tasks").textContent=tasks;
  if($("#stat-done"))$("#stat-done").textContent=Math.round(state.completed.length/lessons.length*100)+"%";
  if($("#path-search"))filterPath();
}
const baseRenderPath=renderPath;
renderPath=function(){baseRenderPath();refreshExtraStats();};
function saveNote(){
  const field=$("#lesson-note");if(!field)return;
  extraState.notes[state.current]=field.value;
  safeStore("lua-notes",extraState.notes);
}
function renderBookmarkButton(){
  const heading=document.querySelector(".view-heading");
  if(!heading)return;
  let button=$("#bookmark-lesson");
  if(!button){button=document.createElement("button");button.id="bookmark-lesson";button.className="bookmark-button";heading.append(button);}
  const saved=extraState.bookmarks.includes(state.current);
  button.dataset.action="bookmark";button.textContent=saved?"★ Etapa salva":"☆ Salvar etapa";button.setAttribute("aria-pressed",String(saved));
}
const baseRenderLearn=renderLearn;
renderLearn=function(i){baseRenderLearn(i);renderBookmarkButton();if($("#lesson-note"))$("#lesson-note").value=extraState.notes[i]||"";};
function openSettings(){const modal=$("#settings-dialog");if(!modal)return;modal.hidden=false;applySettings();$("#setting-accent").focus();}
function closeSettings(){const modal=$("#settings-dialog");if(modal)modal.hidden=true;}
function startReview(){
  const available=state.completed.slice();
  if(!available.length){alert("Conclua pelo menos uma etapa para liberar a revisão.");return;}
  const index=available[Math.floor(Math.random()*available.length)];
  state.current=index;state.task=0;extraState.review=true;renderTask();
  const title=$("#activity-title");if(title)title.textContent="Revisão · "+lessons[index].title;
}
function onExtraAction(action){
 if(action==="settings")openSettings();
 if(action==="close-settings")closeSettings();
 if(action==="review")startReview();
 if(action==="bookmark"){
   const i=state.current;extraState.bookmarks=extraState.bookmarks.includes(i)?extraState.bookmarks.filter(x=>x!==i):[...extraState.bookmarks,i];
   safeStore("lua-bookmarks",extraState.bookmarks);renderBookmarkButton();
 }
}
document.addEventListener("click",e=>{
 const action=e.target.closest("[data-action]")?.dataset.action;
 if(action)onExtraAction(action);
 if(e.target.id==="settings-dialog")closeSettings();
});
document.addEventListener("input",e=>{
 if(e.target.id==="lesson-note")saveNote();
});
document.addEventListener("change",e=>{
 if(e.target.id==="setting-accent"){extraState.settings.accent=e.target.value;safeStore("lua-settings",extraState.settings);applySettings();}
 if(e.target.id==="setting-font"){extraState.settings.font=e.target.value;safeStore("lua-settings",extraState.settings);applySettings();}
 if(e.target.id==="setting-motion"){extraState.settings.motion=e.target.checked;safeStore("lua-settings",extraState.settings);applySettings();}
});
document.addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key==="Enter"&&!$("#activity-view").hidden){e.preventDefault();document.querySelector('[data-action="check"]').click();}
 if(e.key==="Escape"){closeSettings();if(!$("#learn-view").hidden||!$("#activity-view").hidden)show("path-view");}
 if(e.altKey&&e.key.toLowerCase()==="h"&&!$("#activity-view").hidden)document.querySelector('[data-action="hint"]').click();
});
applySettings();
addPathTools();
refreshExtraStats();

function naturalAnswer(value){
 return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt-BR").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
}
function codeAnswer(value){
 return String(value).replace(/\r/g,"").split("\n").map(line=>line.trim().replace(/\s+/g," ")).join("\n").trim();
}
function editDistance(a,b){
 const row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=old;}}
 return row[b.length];
}
function check(){
 const t=lessons[state.current].activities[state.task],raw=$("#answer-code").value;
 const isCode=/CÓDIGO|CODIGO/.test((t.label||"").toUpperCase())||/ESCREVA CÓDIGO|CORRIJA O CÓDIGO/.test(t.type.toUpperCase())||t.answers.some(x=>x.includes("\n")||/\b(local|print|if|for|while|function|game:GetService)\b/.test(x));
 const answer=isCode?codeAnswer(raw):naturalAnswer(raw),accepted=t.answers.map(x=>isCode?codeAnswer(x):naturalAnswer(x));
 const correct=accepted.some(target=>{
  if(isCode)return answer===target;
  if(answer===target)return true;
  const limit=target.length<12?1:target.length<28?2:Math.max(2,Math.floor(target.length*.08));
  return !!answer&&editDistance(answer,target)<=limit;
 });
 const fb=$("#feedback");fb.hidden=false;
 if(correct){fb.className="feedback success";fb.textContent="Resposta correta! "+t.explain;$("#solution-button").hidden=true;$("#continue-button").hidden=false;$("#activity-progress-fill").style.width=((state.task+1)/lessons[state.current].activities.length*100)+"%";}
 else{fb.className="feedback error";fb.textContent=isCode?"Ainda não. Confira os símbolos e a estrutura do código. Espaços e indentação não precisam ficar idênticos.":"Quase! Pequenos erros de digitação são aceitos; confira a ideia e tente novamente.";$("#solution-button").hidden=false;}
}
function setupCodeEditor(){
 const editor=$("#answer-code");if(!editor||editor.dataset.editorReady)return;
 editor.dataset.editorReady="true";
 const help=document.createElement("div");help.className="editor-help";
 help.innerHTML="<span>Tab: indentação</span><span>Enter: próxima linha organizada</span><span>() [] {} e aspas: fechamento automático</span>";
 editor.after(help);
 editor.addEventListener("keydown",event=>{
  const tick=String.fromCharCode(96),doubleQuote=String.fromCharCode(34),singleQuote=String.fromCharCode(39);
  const pairs={"(":")","[":"]","{":"}"};pairs[doubleQuote]=doubleQuote;pairs[singleQuote]=singleQuote;pairs[tick]=tick;
  const start=editor.selectionStart,end=editor.selectionEnd,value=editor.value,selected=value.slice(start,end);
  if(Object.prototype.hasOwnProperty.call(pairs,event.key)){
   event.preventDefault();const close=pairs[event.key];editor.setRangeText(selected?event.key+selected+close:event.key+close,start,end,"select");
   editor.setSelectionRange(start+1,start+1+selected.length);return;
  }
  if([")","]","}",doubleQuote,singleQuote,tick].includes(event.key)&&value[start]===event.key){event.preventDefault();editor.setSelectionRange(start+1,start+1);return;}
  if(event.key==="Tab"){
   event.preventDefault();
   if(event.shiftKey){const lineStart=value.lastIndexOf("\n",start-1)+1,before=value.slice(lineStart,start);if(before.startsWith("    "))editor.setRangeText("",lineStart,lineStart+4,"start");else if(before.startsWith("\t"))editor.setRangeText("",lineStart,lineStart+1,"start");}
   else if(start!==end){const lineStart=value.lastIndexOf("\n",start-1)+1,block=value.slice(lineStart,end).replace(/^/gm,"    ");editor.setRangeText(block,lineStart,end,"select");}
   else editor.setRangeText("    ",start,end,"end");
   return;
  }
  if(event.key==="Enter"){
   event.preventDefault();const lineStart=value.lastIndexOf("\n",start-1)+1,indent=(value.slice(lineStart,start).match(/^\s*/)||[""])[0],before=value.slice(lineStart,start).trimEnd();
   const add=/\b(then|do|function)\s*$/.test(before)||/[{[(]\s*$/.test(before)?"    ":"";
   const remove=(/^\s*(end|else|elseif|until)\b/.test(value.slice(start))||["end","else","elseif","until"].includes(before.trim()))?4:0;
   editor.setRangeText("\n"+indent.slice(0,Math.max(0,indent.length-remove))+add,start,end,"end");
  }
 });
}
const originalRenderTaskForEditor=renderTask;
renderTask=function(){originalRenderTaskForEditor();setupCodeEditor();};
setupCodeEditor();
const practicalMissions = [{"type":"MISSÃO: TELA INICIAL","prompt":"Guarde Aventura Lua em uma variável jogo e mostre Bem-vindo a Aventura Lua usando print.","context":"Use concatenação com ..","label":"CÓDIGO LUA","placeholder":"Crie a variável e a mensagem...","hint":"Use local jogo = \"Aventura Lua\" e .. para juntar os textos.","answers":["local jogo = \"Aventura Lua\"\nprint(\"Bem-vindo a \" .. jogo)"],"solution":"local jogo = \"Aventura Lua\"\nprint(\"Bem-vindo a \" .. jogo)","explain":"A variável guarda o nome do jogo e a concatenação monta a mensagem."},{"type":"MISSÃO: INICIAR PARTIDA","prompt":"Adicione um comentário dizendo que a próxima linha inicia a partida e depois mostre Partida iniciada.","context":"O comentário deve ficar em uma linha separada.","label":"CÓDIGO LUA","placeholder":"Escreva as duas linhas...","hint":"Comentários começam com --.","answers":["-- Inicia a partida\nprint(\"Partida iniciada\")"],"solution":"-- Inicia a partida\nprint(\"Partida iniciada\")","explain":"A primeira linha é comentário; a segunda é executada."},{"type":"MISSÃO: RECOMPENSA","prompt":"Um jogador tinha 20 moedas e ganhou mais 15. Crie moedas, atualize o valor e mostre o total.","context":"Use declaração, atualização e print.","label":"CÓDIGO LUA","placeholder":"Escreva o código...","hint":"Use moedas = moedas + 15.","answers":["local moedas = 20\nmoedas = moedas + 15\nprint(moedas)"],"solution":"local moedas = 20\nmoedas = moedas + 15\nprint(moedas)","explain":"O total final é 35 moedas."},{"type":"MISSÃO: INSPECIONAR DADOS","prompt":"Crie nome com o texto Lua e mostre o tipo dela usando type.","context":"Use print(type(nome)).","label":"CÓDIGO LUA","placeholder":"Escreva duas linhas...","hint":"Use local nome = \"Lua\".","answers":["local nome = \"Lua\"\nprint(type(nome))"],"solution":"local nome = \"Lua\"\nprint(type(nome))","explain":"type retorna string porque nome guarda texto."},{"type":"MISSÃO: LOJA DO JOGO","prompt":"Um item custa 35 moedas e o jogador compra 3. Calcule o custo total em total e mostre o resultado.","context":"Use multiplicação.","label":"CÓDIGO LUA","placeholder":"Escreva o cálculo...","hint":"Multiplique 35 por 3.","answers":["local total = 35 * 3\nprint(total)"],"solution":"local total = 35 * 3\nprint(total)","explain":"O custo total é 105 moedas."},{"type":"MISSÃO: MENSAGEM DO JOGADOR","prompt":"Monte a mensagem Jogador: Ana usando uma variável nome e concatenação.","context":"A variável nome deve guardar \"Ana\".","label":"CÓDIGO LUA","placeholder":"Escreva o código...","hint":"Use \"Jogador: \" .. nome.","answers":["local nome = \"Ana\"\nlocal mensagem = \"Jogador: \" .. nome"],"solution":"local nome = \"Ana\"\nlocal mensagem = \"Jogador: \" .. nome","explain":"O operador .. une o texto fixo ao valor da variável."},{"type":"MISSÃO: REQUISITO DE COMPRA","prompt":"Crie temDinheiro para verificar se moedas é maior ou igual a 50.","context":"Considere que moedas já existe.","label":"CÓDIGO LUA","placeholder":"Declare a variável...","hint":"Use o operador >=.","answers":["local temDinheiro = moedas >= 50"],"solution":"local temDinheiro = moedas >= 50","explain":"A comparação resulta em true quando moedas vale 50 ou mais."},{"type":"MISSÃO: PORTA BLOQUEADA","prompt":"Se nivel for 10 ou mais, mostre Acesso liberado; caso contrário, mostre Continue jogando.","context":"Considere que nivel já existe. Use if, else e end.","label":"CÓDIGO LUA","placeholder":"Escreva a estrutura...","hint":"A condição é nivel >= 10.","answers":["if nivel >= 10 then\n    print(\"Acesso liberado\")\nelse\n    print(\"Continue jogando\")\nend"],"solution":"if nivel >= 10 then\n    print(\"Acesso liberado\")\nelse\n    print(\"Continue jogando\")\nend","explain":"if testa o nível e else trata o caso contrário."},{"type":"MISSÃO: BAÚ ESPECIAL","prompt":"Um baú só abre se o jogador tiver uma chave e pelo menos 100 pontos. Escreva a condição.","context":"Use temChave e pontos.","label":"CONDIÇÃO LUA","placeholder":"Escreva a condição...","hint":"Combine as condições usando and.","answers":["temChave and pontos >= 100"],"solution":"temChave and pontos >= 100","explain":"and exige que as duas condições sejam verdadeiras."},{"type":"MISSÃO: CONTADOR","prompt":"Faça um contador começar em 1 e repetir enquanto for menor que 4, mostrando o valor em cada volta.","context":"Atualize o contador dentro do loop.","label":"CÓDIGO LUA","placeholder":"Escreva o loop...","hint":"Some 1 ao contador dentro do while.","answers":["local contador = 1\nwhile contador < 4 do\n    print(contador)\n    contador = contador + 1\nend"],"solution":"local contador = 1\nwhile contador < 4 do\n    print(contador)\n    contador = contador + 1\nend","explain":"O contador mostra 1, 2 e 3 e depois o loop termina."},{"type":"MISSÃO: CONTAGEM REGRESSIVA","prompt":"Use for para mostrar os números de 5 até 1 em ordem decrescente.","context":"Use o passo -1.","label":"CÓDIGO LUA","placeholder":"Escreva o loop...","hint":"Use for i = 5, 1, -1 do.","answers":["for i = 5, 1, -1 do\n    print(i)\nend"],"solution":"for i = 5, 1, -1 do\n    print(i)\nend","explain":"O passo -1 faz o contador diminuir."},{"type":"MISSÃO: CALCULADORA","prompt":"Crie uma função dobrar que recebe valor e retorna valor multiplicado por 2.","context":"Use local function e return.","label":"CÓDIGO LUA","placeholder":"Escreva a função...","hint":"A função recebe um parâmetro chamado valor.","answers":["local function dobrar(valor)\n    return valor * 2\nend"],"solution":"local function dobrar(valor)\n    return valor * 2\nend","explain":"A função recebe um número e retorna o dobro."},{"type":"MISSÃO: PERFIL DO JOGADOR","prompt":"Crie uma tabela jogador com nome Lia, nivel 3 e moedas 50.","context":"Use as chaves nome, nivel e moedas.","label":"CÓDIGO LUA","placeholder":"Escreva a tabela...","hint":"Use local jogador = {nome = \"Lia\", nivel = 3, moedas = 50}.","answers":["local jogador = {nome = \"Lia\", nivel = 3, moedas = 50}"],"solution":"local jogador = {nome = \"Lia\", nivel = 3, moedas = 50}","explain":"A tabela reúne informações relacionadas ao jogador."},{"type":"MISSÃO: MOCHILA","prompt":"Percorra itens com ipairs e mostre cada item.","context":"Considere local itens = {\"Pocao\", \"Chave\", \"Mapa\"}","label":"CÓDIGO LUA","placeholder":"Escreva o loop...","hint":"Use for indice, item in ipairs(itens) do.","answers":["for indice, item in ipairs(itens) do\n    print(item)\nend"],"solution":"for indice, item in ipairs(itens) do\n    print(item)\nend","explain":"ipairs percorre os itens sequenciais da lista."},{"type":"MISSÃO: DADO OPCIONAL","prompt":"Antes de usar jogador.pontos, verifique se essa chave está ausente.","context":"Use if e compare com nil. Não precisa adicionar print.","label":"CÓDIGO LUA","placeholder":"Escreva a condição...","hint":"A condição é jogador.pontos == nil.","answers":["if jogador.pontos == nil then\nend"],"solution":"if jogador.pontos == nil then\nend","explain":"A condição verifica se a chave pontos não possui valor."},{"type":"MISSÃO: ROBLOX","prompt":"Obtenha o serviço Players usando game:GetService e guarde em uma variável local Players.","context":"Escreva apenas a linha de código Luau.","label":"CÓDIGO LUAU","placeholder":"Escreva a linha...","hint":"local Players = game:GetService(\"Players\")","answers":["local Players = game:GetService(\"Players\")"],"solution":"local Players = game:GetService(\"Players\")","explain":"GetService retorna a referência ao serviço Players."}];
for(let i=0;i<lessons.length;i++) lessons[i].activities.push(practicalMissions[i]);


// ─────────────────────────────────────────────────────────────
// EXPANSÃO DO CURSO — fundamentos avançados e Roblox Luau
// Cada unidade mantém teoria separada da prática.
// ─────────────────────────────────────────────────────────────
const advancedLessons = [
{
 title:"Funções na prática",category:"FUNDAMENTOS",intro:"Organize seu programa em funções reutilizáveis, com parâmetros e valores de retorno.",
 sections:[
 {heading:"Por que criar funções?",text:"Uma função agrupa instruções que realizam uma tarefa. Em vez de copiar o mesmo bloco várias vezes, você define a função uma vez e chama quando precisar. Isso deixa o código mais organizado e fácil de manter.",code:'local function anunciar()\n    print("Bem-vindo!")\nend\n\nanunciar()',explain:"A definição cria a função. A chamada anunciar() executa o bloco."},
 {heading:"Parâmetros são entradas",text:"Parâmetros são nomes que recebem valores quando a função é chamada. Eles permitem que a mesma função trabalhe com dados diferentes.",code:'local function saudar(nome)\n    print("Olá, " .. nome)\nend\n\nsaudar("Lia")\nsaudar("Noah")',explain:"nome recebe Lia na primeira chamada e Noah na segunda."},
 {heading:"return devolve um resultado",text:"Use return quando a função precisa entregar um valor para quem a chamou. print exibe algo; return devolve um valor para o programa continuar usando.",code:'local function somar(a, b)\n    return a + b\nend\n\nlocal total = somar(4, 6)\nprint(total)',explain:"somar(4, 6) devolve 10, que é guardado em total."},
 {heading:"Variáveis locais dentro da função",text:"Uma variável declarada com local dentro da função existe apenas naquele escopo. Prefira variáveis locais para evitar alterar dados globais sem querer.",code:'local function calcular()\n    local dobro = 8 * 2\n    return dobro\nend',explain:"dobro só pode ser acessada dentro da função calcular."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual palavra devolve um resultado de uma função?",context:"A função precisa entregar um valor para quem a chamou.",label:"PALAVRA-CHAVE",placeholder:"Digite a palavra...",hint:"Ela aparece antes da expressão que a função entrega.",answers:["return"],solution:"return",explain:"return encerra a execução da função e devolve um valor."},
 {type:"PREVEJA O RESULTADO",prompt:"Qual número será exibido?",context:"local function triplo(n)\n    return n * 3\nend\nprint(triplo(4))",label:"RESULTADO",placeholder:"Digite o número...",hint:"A função recebe 4 e multiplica por 3.",answers:["12"],solution:"12",explain:"triplo(4) retorna 12, e print exibe esse valor."},
 {type:"ESCREVA CÓDIGO",prompt:"Crie uma função chamada metade que receba valor e retorne valor dividido por 2.",context:"Use local function, um parâmetro e return.",label:"CÓDIGO LUA",placeholder:"Escreva a função...",hint:"A estrutura começa com local function metade(valor).",answers:["local function metade(valor)\n    return valor / 2\nend"],solution:"local function metade(valor)\n    return valor / 2\nend",explain:"O parâmetro valor recebe a entrada e return entrega a metade."},
 {type:"ANALISE O CÓDIGO",prompt:"O que acontece se uma função não executar return?",context:"Considere uma função que apenas executa print e não possui return.",label:"RESPOSTA",placeholder:"Explique em uma frase...",hint:"Exibir uma mensagem não é a mesma coisa que devolver um valor.",answers:["ela retorna nil","retorna nil","o resultado retornado é nil"],solution:"Ela retorna nil.",explain:"Sem um return explícito, a chamada não fornece um resultado útil e retorna nil."}
 ]
},
{
 title:"Tabelas: listas e dicionários",category:"FUNDAMENTOS",intro:"Use tabelas para guardar coleções e informações relacionadas em uma única estrutura.",
 sections:[
 {heading:"Uma tabela pode guardar vários valores",text:"Tabelas são uma das estruturas mais importantes de Lua. Elas podem funcionar como listas, registros ou mapas de chave e valor.",code:'local mochila = {"Poção", "Chave", "Mapa"}\nprint(mochila[1])',explain:"A primeira posição de uma sequência em Lua é 1, não 0."},
 {heading:"Índices começam em 1",text:"Em listas sequenciais, a primeira posição é 1. Acesse um item usando o nome da tabela e o índice entre colchetes.",code:'local cores = {"Verde", "Azul", "Roxo"}\ncores[2] = "Amarelo"\nprint(cores[2])',explain:"A segunda posição foi substituída por Amarelo."},
 {heading:"Chaves nomeadas",text:"Você também pode guardar propriedades com nomes. Essa forma é útil para representar entidades, configurações e dados de jogadores.",code:'local jogador = {\n    nome = "Maya",\n    nivel = 7,\n    moedas = 120\n}\nprint(jogador.nome)',explain:"jogador.nome acessa o valor associado à chave nome."},
 {heading:"Adicionar e remover",text:"Atribuir a uma posição nova adiciona um item. table.insert insere em uma lista e table.remove remove um item.",code:'local itens = {"Chave", "Mapa"}\ntable.insert(itens, "Poção")\ntable.remove(itens, 1)',explain:"Depois das operações, a lista contém Mapa e Poção."}
 ],
 activities:[
 {type:"PREVEJA O RESULTADO",prompt:"Qual item será exibido?",context:'local pets = {"Gato", "Coruja", "Raposa"}\nprint(pets[3])',label:"RESULTADO",placeholder:"Digite o item...",hint:"A contagem da lista começa em 1.",answers:["raposa"],solution:"Raposa",explain:"Raposa está na terceira posição da tabela."},
 {type:"ESCREVA CÓDIGO",prompt:"Crie uma tabela chamada config com as chaves volume = 8 e ativo = true.",context:"Use uma tabela com chaves nomeadas.",label:"CÓDIGO LUA",placeholder:"Declare a tabela...",hint:"Use chaves { } e separe os campos com vírgula.",answers:["local config = {volume = 8, ativo = true}","local config = { ativo = true, volume = 8 }"],solution:"local config = {volume = 8, ativo = true}",explain:"A tabela guarda dois campos: volume e ativo."},
 {type:"COMPLETE A IDEIA",prompt:"Qual função padrão adiciona um item ao final de uma lista?",context:"A lista se chama inventario.",label:"FUNÇÃO",placeholder:"Digite o nome...",hint:"Ela faz parte da biblioteca table.",answers:["table.insert"],solution:"table.insert",explain:"table.insert(lista, valor) adiciona um valor à sequência."},
 {type:"ESCREVA CÓDIGO",prompt:"Adicione o texto Escudo ao final da tabela inventario usando table.insert.",context:'Considere local inventario = {"Poção", "Chave"}',label:"CÓDIGO LUA",placeholder:"Escreva a chamada...",hint:'Passe a tabela primeiro e o texto "Escudo" depois.',answers:['table.insert(inventario, "Escudo")',"table.insert(inventario, 'Escudo')"],solution:'table.insert(inventario, "Escudo")',explain:"table.insert recebe a lista e o valor que será adicionado."}
 ]
},
{
 title:"Percorrendo tabelas",category:"FUNDAMENTOS",intro:"Percorra listas e tabelas de chave e valor com os iteradores ipairs e pairs.",
 sections:[
 {heading:"ipairs para sequências",text:"ipairs percorre os índices numéricos sequenciais de uma lista, na ordem. É uma boa escolha quando você quer visitar os itens de uma mochila, lista ou fila.",code:'local frutas = {"Maçã", "Pera", "Uva"}\nfor indice, fruta in ipairs(frutas) do\n    print(indice, fruta)\nend',explain:"A cada repetição, indice recebe a posição e fruta recebe o item."},
 {heading:"pairs para chaves e valores",text:"pairs percorre os pares de chave e valor de uma tabela. A ordem de iteração não deve ser usada como garantia de ordenação.",code:'local perfil = {nome = "Iris", nivel = 4}\nfor chave, valor in pairs(perfil) do\n    print(chave, valor)\nend',explain:"Cada volta fornece uma chave e o valor associado."},
 {heading:"Escolha o iterador certo",text:"Use ipairs para uma lista sequencial. Use pairs quando precisa visitar campos nomeados ou chaves variadas. Não dependa de uma ordem específica com pairs.",code:'local dados = {nome = "Leo", moedas = 30}\nfor chave, valor in pairs(dados) do\n    print(chave .. ": " .. tostring(valor))\nend',explain:"tostring permite transformar valores numéricos em texto antes da concatenação."}
 ],
 activities:[
 {type:"ESCOLHA O ITERADOR",prompt:"Qual iterador é mais indicado para percorrer uma lista sequencial?",context:'Exemplo: local itens = {"A", "B", "C"}',label:"ITERADOR",placeholder:"Digite o nome...",hint:"Ele percorre índices numéricos sequenciais.",answers:["ipairs"],solution:"ipairs",explain:"ipairs percorre a sequência numérica a partir do índice 1."},
 {type:"ESCOLHA O ITERADOR",prompt:"Qual iterador permite percorrer chaves nomeadas sem depender da ordem?",context:'Exemplo: local perfil = {nome = "Lia", nivel = 2}',label:"ITERADOR",placeholder:"Digite o nome...",hint:"Ele percorre pares de chave e valor.",answers:["pairs"],solution:"pairs",explain:"pairs visita os pares de chave e valor da tabela."},
 {type:"ESCREVA CÓDIGO",prompt:"Percorra a tabela nomes com ipairs e mostre cada nome usando print.",context:'Considere local nomes = {"Ana", "Beto"}',label:"CÓDIGO LUA",placeholder:"Escreva o loop...",hint:"Use for indice, nome in ipairs(nomes) do.",answers:["for indice, nome in ipairs(nomes) do\n    print(nome)\nend"],solution:"for indice, nome in ipairs(nomes) do\n    print(nome)\nend",explain:"O loop visita cada item e print mostra o nome."},
 {type:"ENTENDA O CÓDIGO",prompt:"O que pairs fornece em cada repetição?",context:"for chave, valor in pairs(config) do",label:"RESPOSTA",placeholder:"Explique...",hint:"Observe os dois nomes antes de in.",answers:["uma chave e seu valor","chave e valor","um par de chave e valor"],solution:"Uma chave e seu valor.",explain:"O primeiro resultado é a chave; o segundo é o valor associado."}
 ]
},
{
 title:"Módulos e require",category:"FUNDAMENTOS",intro:"Separe configurações e funções em ModuleScripts e reutilize código com require.",
 sections:[
 {heading:"Por que dividir o código?",text:"Quando um projeto cresce, deixar tudo em um único Script dificulta encontrar e corrigir problemas. Módulos permitem separar responsabilidades e reaproveitar funções ou configurações.",code:'-- ModuleScript: Config\nlocal Config = {\n    MaxPlayers = 8,\n    StartingCoins = 100\n}\n\nreturn Config',explain:"O módulo retorna uma tabela com configurações."},
 {heading:"require carrega o módulo",text:"No Roblox, require recebe a referência de um ModuleScript e devolve o valor retornado por ele. Normalmente você guarda esse resultado em uma variável local.",code:'local ReplicatedStorage = game:GetService("ReplicatedStorage")\nlocal Config = require(ReplicatedStorage:WaitForChild("Config"))\nprint(Config.StartingCoins)',explain:"WaitForChild aguarda o objeto chamado Config aparecer como filho."},
 {heading:"Um módulo, uma responsabilidade",text:"Mantenha cada módulo focado. Um módulo pode guardar dados de itens; outro pode calcular recompensas; outro pode cuidar de configurações. Isso facilita testar e atualizar cada parte.",code:'-- ModuleScript: MathUtils\nlocal MathUtils = {}\n\nfunction MathUtils.double(value)\n    return value * 2\nend\n\nreturn MathUtils',explain:"A tabela MathUtils recebe uma função e é devolvida pelo módulo."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual função carrega o valor retornado por um ModuleScript?",context:"A chamada recebe a referência do módulo.",label:"FUNÇÃO",placeholder:"Digite a função...",hint:"É uma palavra-chave/função usada para importar o módulo.",answers:["require"],solution:"require",explain:"require executa/carrega o ModuleScript e devolve o que ele retorna."},
 {type:"ESCREVA CÓDIGO",prompt:"Finalize um ModuleScript chamado ItemConfig criando uma tabela local ItemConfig e retornando essa tabela.",context:"Escreva as duas linhas essenciais.",label:"CÓDIGO LUAU",placeholder:"Escreva as linhas...",hint:"A segunda linha deve devolver a tabela.",answers:["local ItemConfig = {}\nreturn ItemConfig"],solution:"local ItemConfig = {}\nreturn ItemConfig",explain:"O módulo precisa retornar o valor que outros scripts vão receber com require."},
 {type:"ENTENDA O CÓDIGO",prompt:"O que require recebe como argumento no Roblox?",context:"local Dados = require(ReplicatedStorage.Dados)",label:"RESPOSTA",placeholder:"Digite sua resposta...",hint:"Não é o nome digitado como texto: é uma referência ao objeto.",answers:["uma referência ao modulescript","a referência de um modulescript","um modulescript"],solution:"Uma referência ao ModuleScript.",explain:"require recebe o objeto ModuleScript, não uma string com seu nome."},
 {type:"CORRIJA O CÓDIGO",prompt:"O módulo deve disponibilizar sua tabela Config. O que falta no final?",context:"local Config = {Limite = 10}",label:"CÓDIGO LUAU",placeholder:"Escreva a linha que falta...",hint:"Use a palavra que devolve a tabela.",answers:["return Config"],solution:"return Config",explain:"Sem return, o módulo não entrega a tabela Config aos scripts que o carregam."}
 ]
},
{
 title:"Depuração e erros",category:"FUNDAMENTOS",intro:"Aprenda a ler mensagens de erro, investigar valores e corrigir problemas com método.",
 sections:[
 {heading:"Erro de sintaxe",text:"Erros de sintaxe acontecem quando o código não segue a gramática da linguagem, como esquecer um end ou fechar parênteses. O interpretador aponta uma localização aproximada para ajudar a investigar.",code:'if moedas >= 10 then\n    print("Pode comprar")\nend',explain:"O end fecha o bloco iniciado por if."},
 {heading:"Erro em tempo de execução",text:"Um programa pode estar escrito corretamente e ainda falhar durante a execução, por exemplo ao tentar acessar uma propriedade de nil. Leia a mensagem e identifique qual valor não era o esperado.",code:'local jogador = nil\n-- jogador.Name causaria um erro\nif jogador then\n    print(jogador.Name)\nend',explain:"A verificação impede acessar Name quando jogador não existe."},
 {heading:"Use print para investigar",text:"Durante o desenvolvimento, print ajuda a observar valores e confirmar se uma parte do código foi alcançada. Mensagens claras tornam a investigação mais rápida.",code:'print("Moedas antes:", moedas)\nmoedas = moedas + 10\nprint("Moedas depois:", moedas)',explain:"As duas mensagens ajudam a comparar o valor antes e depois da alteração."},
 {heading:"Corrija uma coisa por vez",text:"Reproduza o problema, leia a mensagem, localize a linha, confira os valores envolvidos e faça uma mudança pequena. Depois teste novamente. Evite alterar várias partes ao mesmo tempo."}
 ],
 activities:[
 {type:"IDENTIFIQUE O ERRO",prompt:"Qual palavra fecha um bloco iniciado por if?",context:'if ativo then\n    print("Ligado")\n___',label:"PALAVRA-CHAVE",placeholder:"Digite a palavra...",hint:"Ela também fecha blocos de função e loops.",answers:["end"],solution:"end",explain:"end fecha estruturas como if, function, for, while e do."},
 {type:"PREVEJA O RESULTADO",prompt:"O que será exibido?",context:'local moedas = 5\nmoedas = moedas + 2\nprint(moedas)',label:"RESULTADO",placeholder:"Digite o número...",hint:"A variável recebe mais 2.",answers:["7"],solution:"7",explain:"5 + 2 resulta em 7."},
 {type:"CORRIJA O CÓDIGO",prompt:"Corrija a chamada para mostrar o valor da variável pontos.",context:"local pontos = 20\nprint(pontos",label:"CÓDIGO CORRIGIDO",placeholder:"Escreva as duas linhas...",hint:"A chamada print precisa fechar os parênteses.",answers:["local pontos = 20\nprint(pontos)"],solution:"local pontos = 20\nprint(pontos)",explain:"Faltava o parêntese de fechamento."},
 {type:"ENTENDA A DEPURAÇÃO",prompt:"Qual é uma boa primeira atitude ao investigar um erro?",context:"O programa parou e o Output mostra uma mensagem.",label:"RESPOSTA",placeholder:"Digite sua resposta...",hint:"Comece lendo a mensagem e procurando a linha indicada.",answers:["ler a mensagem de erro","ler o erro","analisar a mensagem de erro"],solution:"Ler a mensagem de erro.",explain:"A mensagem costuma indicar o tipo do problema e uma localização para começar a investigação."}
 ]
},
{
 title:"Roblox: objetos e hierarquia",category:"ROBLOX LUAU",intro:"Entenda como objetos ficam organizados no Explorer e como scripts encontram instâncias.",
 sections:[
 {heading:"Tudo é uma Instance",text:"No Roblox, Parts, Models, Folders, Scripts e muitos outros objetos são instâncias. Cada instância tem uma classe, um nome, propriedades e pode ter filhos.",code:'local Workspace = game:GetService("Workspace")\nlocal parte = Workspace:WaitForChild("Part")\nprint(parte.ClassName)',explain:"ClassName informa a classe do objeto encontrado."},
 {heading:"A hierarquia importa",text:"O caminho de um objeto depende de onde ele está no Explorer. Se uma Part estiver dentro de um Model, primeiro encontre o Model e depois a Part.",code:'local modelo = Workspace:WaitForChild("MeuModelo")\nlocal parte = modelo:WaitForChild("Parte")',explain:"WaitForChild procura um filho direto com o nome informado."},
 {heading:"FindFirstChild e WaitForChild",text:"FindFirstChild procura e retorna o filho se ele já existir; caso contrário, pode retornar nil. WaitForChild aguarda o filho aparecer, com opção de timeout. Escolha conforme o fluxo do script.",code:'local objeto = script.Parent:FindFirstChild("Config")\nif objeto then\n    print("Encontrado")\nend',explain:"A verificação evita usar o resultado quando FindFirstChild não encontrou nada."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual propriedade informa a classe de uma instância?",context:"Exemplo: parte.ClassName",label:"PROPRIEDADE",placeholder:"Digite o nome...",hint:"Ela informa se o objeto é Part, Model, Folder etc.",answers:["classname"],solution:"ClassName",explain:"ClassName retorna a classe da instância."},
 {type:"ESCREVA CÓDIGO",prompt:"Obtenha o serviço Workspace e procure um filho chamado Mapa usando WaitForChild.",context:"Guarde o resultado em uma variável chamada mapa.",label:"CÓDIGO LUAU",placeholder:"Escreva as linhas...",hint:'Use Workspace:WaitForChild("Mapa").',answers:['local Workspace = game:GetService("Workspace")\nlocal mapa = Workspace:WaitForChild("Mapa")'],solution:'local Workspace = game:GetService("Workspace")\nlocal mapa = Workspace:WaitForChild("Mapa")',explain:"A primeira linha obtém o serviço e a segunda aguarda o filho Mapa."},
 {type:"COMPARE AS FUNÇÕES",prompt:"Qual método pode retornar nil imediatamente se o filho não existir?",context:"Considere a busca por um filho chamado Porta.",label:"MÉTODO",placeholder:"Digite o método...",hint:"O nome começa com Find.",answers:["findfirstchild"],solution:"FindFirstChild",explain:"FindFirstChild não aguarda o objeto aparecer."},
 {type:"ENTENDA A HIERARQUIA",prompt:"Se uma Part está dentro de um Model, qual objeto deve ser usado para procurar essa Part como filho direto?",context:'modelo:WaitForChild("Parte")',label:"RESPOSTA",placeholder:"Digite o objeto...",hint:"É o contêiner que aparece antes de :WaitForChild.",answers:["model","modelo"],solution:"O Model.",explain:"A busca é feita nos filhos diretos do objeto chamado modelo."}
 ]
},
{
 title:"Roblox: propriedades e métodos",category:"ROBLOX LUAU",intro:"Leia e altere propriedades de objetos e entenda a diferença entre propriedade e método.",
 sections:[
 {heading:"Propriedades guardam características",text:"Uma propriedade descreve o estado de uma instância. Uma Part, por exemplo, tem propriedades como Name, Anchored, CanCollide, Transparency e Position.",code:'local parte = workspace:WaitForChild("Plataforma")\nparte.Anchored = true\nparte.Transparency = 0.25',explain:"O script altera duas propriedades da plataforma."},
 {heading:"Métodos executam ações",text:"Métodos são funções associadas a um objeto e costumam ser chamados com dois-pontos. Por exemplo, Destroy() remove uma instância do jogo.",code:'local copia = parte:Clone()\ncopia.Parent = workspace',explain:"Clone cria uma cópia; Parent define onde ela ficará na hierarquia."},
 {heading:"Cuidado com tipos e valores",text:"Cada propriedade espera um tipo de valor. Transparency recebe um número entre 0 e 1. Anchored recebe true ou false. Position recebe um Vector3.",code:'parte.Position = Vector3.new(0, 5, 0)\nparte.CanCollide = false',explain:"Vector3.new cria uma posição tridimensional; CanCollide desativa colisões."}
 ],
 activities:[
 {type:"CLASSIFIQUE",prompt:"Anchored é uma propriedade ou um método?",context:"Exemplo: parte.Anchored = true",label:"RESPOSTA",placeholder:"Digite propriedade ou método...",hint:"Ela guarda um estado booleano do objeto.",answers:["propriedade"],solution:"Propriedade",explain:"Anchored é uma propriedade da BasePart."},
 {type:"ESCREVA CÓDIGO",prompt:"Faça a variável parte ficar ancorada.",context:"Considere que parte já aponta para uma Part.",label:"CÓDIGO LUAU",placeholder:"Escreva a atribuição...",hint:"A propriedade se chama Anchored e recebe true.",answers:["parte.Anchored = true"],solution:"parte.Anchored = true",explain:"Anchored = true impede que a física mova a peça normalmente."},
 {type:"CLASSIFIQUE",prompt:"Destroy() é uma propriedade ou um método?",context:"Exemplo: parte:Destroy()",label:"RESPOSTA",placeholder:"Digite propriedade ou método...",hint:"Ele executa uma ação no objeto.",answers:["método"],solution:"Método",explain:"Destroy() é um método que remove a instância."},
 {type:"ESCREVA CÓDIGO",prompt:"Defina Transparency da variável parte como 0.5.",context:"Considere que parte já existe.",label:"CÓDIGO LUAU",placeholder:"Escreva a atribuição...",hint:"Use ponto para acessar a propriedade.",answers:["parte.Transparency = 0.5"],solution:"parte.Transparency = 0.5",explain:"0.5 deixa a peça parcialmente transparente."}
 ]
},
{
 title:"Roblox: eventos e conexões",category:"ROBLOX LUAU",intro:"Reaja a acontecimentos do jogo conectando funções a eventos.",
 sections:[
 {heading:"Eventos avisam que algo aconteceu",text:"Eventos permitem executar código em resposta a uma ação ou mudança. Em vez de verificar repetidamente, conecte uma função ao evento.",code:'local Players = game:GetService("Players")\n\nPlayers.PlayerAdded:Connect(function(player)\n    print(player.Name .. " entrou")\nend)',explain:"A função é chamada quando PlayerAdded dispara."},
 {heading:"Connect registra uma função",text:"Connect recebe uma função que será executada quando o evento acontecer. Alguns eventos passam argumentos para essa função, como o jogador que entrou.",code:'parte.Touched:Connect(function(hit)\n    print(hit.Name)\nend)',explain:"Touched passa a instância que encostou na peça como argumento hit."},
 {heading:"Desconecte quando necessário",text:"Connect retorna uma conexão. Se você precisar parar de ouvir o evento, guarde a conexão e chame Disconnect().",code:'local conexao\nconexao = parte.Touched:Connect(function(hit)\n    print(hit.Name)\nend)\n\nconexao:Disconnect()',explain:"Disconnect encerra aquela conexão específica."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual método conecta uma função a um evento?",context:"Exemplo: evento:____(function() end)",label:"MÉTODO",placeholder:"Digite o método...",hint:"Começa com a letra C.",answers:["connect"],solution:"Connect",explain:"Connect registra a função que será executada quando o evento disparar."},
 {type:"ESCREVA CÓDIGO",prompt:"Conecte uma função ao evento PlayerAdded do serviço Players e mostre o nome do jogador.",context:"Obtenha Players com game:GetService.",label:"CÓDIGO LUAU",placeholder:"Escreva o código...",hint:"O argumento da função pode ser chamado player; use player.Name.",answers:['local Players = game:GetService("Players")\nPlayers.PlayerAdded:Connect(function(player)\n    print(player.Name)\nend)'],solution:'local Players = game:GetService("Players")\nPlayers.PlayerAdded:Connect(function(player)\n    print(player.Name)\nend)',explain:"PlayerAdded fornece o jogador que acabou de entrar."},
 {type:"ENTENDA O EVENTO",prompt:"No evento Touched, o que o argumento hit representa?",context:"parte.Touched:Connect(function(hit)",label:"RESPOSTA",placeholder:"Explique...",hint:"É o objeto que tocou a peça.",answers:["a instancia que tocou a parte","o objeto que tocou a parte","a peça que encostou"],solution:"A instância que tocou a peça.",explain:"Touched passa a instância que entrou em contato com a BasePart."},
 {type:"COMPLETE A IDEIA",prompt:"Qual método encerra uma conexão de evento guardada em uma variável conexao?",context:"conexao:____()",label:"MÉTODO",placeholder:"Digite o método...",hint:"É o oposto de manter a conexão ativa.",answers:["disconnect"],solution:"Disconnect",explain:"Disconnect encerra a conexão e impede novas chamadas daquela função."}
 ]
},
{
 title:"Roblox: scripts e execução",category:"ROBLOX LUAU",intro:"Escolha o tipo de script correto e entenda onde cada parte do jogo deve ser executada.",
 sections:[
 {heading:"Script",text:"Um Script executa código no servidor quando colocado em locais compatíveis, como ServerScriptService. Ele é indicado para regras do jogo, estado compartilhado e validações importantes.",code:'-- ServerScriptService\nprint("Executando no servidor")',explain:"O servidor é a autoridade sobre as regras e os dados importantes."},
 {heading:"LocalScript",text:"Um LocalScript executa no cliente em locais específicos, como StarterPlayerScripts e PlayerGui. É usado para interfaces, câmera e controles locais.",code:'-- LocalScript em StarterPlayerScripts\nlocal Players = game:GetService("Players")\nlocal player = Players.LocalPlayer',explain:"Players.LocalPlayer só está disponível em contexto de cliente."},
 {heading:"ModuleScript",text:"Um ModuleScript não é um Script que roda sozinho. Ele disponibiliza um valor por meio de return e é carregado por require.",code:'local Util = {}\nfunction Util.mensagem()\n    print("Olá")\nend\nreturn Util',explain:"Outro script pode carregar o módulo e chamar Util.mensagem()."},
 {heading:"O cliente não é confiável",text:"O cliente pode solicitar ações, mas não deve decidir sozinho valores importantes como moedas, recompensas ou permissões. O servidor verifica se a solicitação é válida."}
 ],
 activities:[
 {type:"ESCOLHA O TIPO",prompt:"Qual tipo de script é apropriado para validar uma compra importante?",context:"A validação precisa ser confiável e controlar o saldo.",label:"TIPO DE SCRIPT",placeholder:"Digite Script ou LocalScript...",hint:"A validação deve acontecer no servidor.",answers:["script"],solution:"Script",explain:"Um Script no servidor pode validar a compra e atualizar dados confiáveis."},
 {type:"ESCOLHA O TIPO",prompt:"Qual tipo é usado para controlar uma interface local do jogador?",context:"A interface só precisa ser controlada no dispositivo daquele jogador.",label:"TIPO DE SCRIPT",placeholder:"Digite o tipo...",hint:"Ele executa no cliente.",answers:["localscript"],solution:"LocalScript",explain:"LocalScripts são usados para lógica local, como interfaces e câmera."},
 {type:"ENTENDA O CÓDIGO",prompt:"O que LocalPlayer representa?",context:"local player = Players.LocalPlayer",label:"RESPOSTA",placeholder:"Explique...",hint:"É o jogador associado ao cliente que executa o LocalScript.",answers:["o jogador local","o jogador daquele cliente","o jogador que esta executando o localscript"],solution:"O jogador local.",explain:"LocalPlayer representa o jogador no cliente atual."},
 {type:"COMPLETE A IDEIA",prompt:"Qual objeto é carregado com require e devolve um valor com return?",context:"Ele serve para compartilhar funções e configurações.",label:"TIPO DE OBJETO",placeholder:"Digite o nome...",hint:"É um tipo de script que funciona como módulo.",answers:["modulescript"],solution:"ModuleScript",explain:"ModuleScripts são carregados com require."}
 ]
},
{
 title:"Roblox: RemoteEvents",category:"ROBLOX LUAU",intro:"Faça cliente e servidor se comunicarem sem entregar a autoridade do jogo ao cliente.",
 sections:[
 {heading:"O que é um RemoteEvent?",text:"RemoteEvents permitem comunicação entre cliente e servidor. Um cliente pode enviar uma solicitação com FireServer; o servidor recebe pelo evento OnServerEvent.",code:'-- LocalScript\nRemoteEvent:FireServer("AbrirPorta")\n\n-- Script do servidor\nRemoteEvent.OnServerEvent:Connect(function(player, acao)\n    print(player.Name, acao)\nend)',explain:"O servidor recebe automaticamente o jogador como primeiro argumento do evento."},
 {heading:"O servidor valida a solicitação",text:"Nunca aceite diretamente uma quantidade de moedas, preço ou recompensa enviada pelo cliente. O servidor deve consultar seus próprios dados, verificar distância, permissões, cooldowns e limites.",code:'RemoteEvent.OnServerEvent:Connect(function(player, itemId)\n    local item = Catalogo[itemId]\n    if not item then return end\n    -- validar saldo e concluir a compra no servidor\nend)',explain:"O identificador é tratado como uma solicitação; os dados confiáveis ficam no servidor."},
 {heading:"Comunicação no sentido contrário",text:"O servidor pode enviar uma mensagem a um cliente específico com FireClient. FireAllClients envia para todos os clientes conectados. O cliente recebe usando OnClientEvent.",code:'-- Servidor\nRemoteEvent:FireClient(player, "Compra concluída")\n\n-- Cliente\nRemoteEvent.OnClientEvent:Connect(function(mensagem)\n    print(mensagem)\nend)',explain:"FireClient escolhe um destinatário; OnClientEvent recebe a mensagem no cliente."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual método o cliente usa para enviar uma solicitação ao servidor?",context:"RemoteEvent:____Server(...)",label:"MÉTODO",placeholder:"Digite o método...",hint:"Termina com Server.",answers:["fireserver"],solution:"FireServer",explain:"FireServer envia o evento do cliente para o servidor."},
 {type:"COMPLETE A IDEIA",prompt:"Qual evento o servidor escuta para receber FireServer?",context:"RemoteEvent.____:Connect(function(player) end)",label:"EVENTO",placeholder:"Digite o evento...",hint:"Começa com On e termina com Server.",answers:["onserverevent"],solution:"OnServerEvent",explain:"OnServerEvent é disparado no servidor quando um cliente chama FireServer."},
 {type:"ENTENDA A SEGURANÇA",prompt:"Quem deve calcular e confirmar o saldo após uma compra?",context:"O cliente enviou o pedido de compra por RemoteEvent.",label:"RESPOSTA",placeholder:"Digite cliente ou servidor...",hint:"Não confie no dispositivo do jogador para decidir o saldo.",answers:["servidor"],solution:"Servidor",explain:"O servidor consulta e atualiza o saldo confiável."},
 {type:"COMPLETE A IDEIA",prompt:"Qual método envia um RemoteEvent do servidor para um jogador específico?",context:"RemoteEvent:____(player, mensagem)",label:"MÉTODO",placeholder:"Digite o método...",hint:"Ele contém a palavra Client.",answers:["fireclient"],solution:"FireClient",explain:"FireClient envia o evento para um cliente escolhido."}
 ]
},
{
 title:"Roblox: criação e clonagem",category:"ROBLOX LUAU",intro:"Crie objetos por código, clone modelos e organize suas instâncias no Workspace.",
 sections:[
 {heading:"Instance.new cria uma instância",text:"Instance.new recebe o nome de uma classe e cria um objeto dessa classe. Depois, configure as propriedades necessárias e defina Parent para colocá-lo na hierarquia.",code:'local parte = Instance.new("Part")\nparte.Name = "BlocoNovo"\nparte.Anchored = true\nparte.Parent = workspace',explain:"A Part é criada, configurada e colocada no Workspace."},
 {heading:"Clone copia um objeto",text:"Clone cria uma cópia de uma instância. A cópia precisa receber Parent para aparecer na hierarquia e no mundo quando apropriado.",code:'local modelo = game.ServerStorage:WaitForChild("Inimigo")\nlocal copia = modelo:Clone()\ncopia.Parent = workspace',explain:"O modelo original fica em ServerStorage e a cópia é colocada no Workspace."},
 {heading:"Organize objetos em pastas",text:"Folders ajudam a manter o Explorer organizado. Em jogos maiores, separe objetos ativos, modelos, mapas e itens por responsabilidade.",code:'local pasta = Instance.new("Folder")\npasta.Name = "ObjetosCriados"\npasta.Parent = workspace',explain:"A pasta aparece como filha de Workspace."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual função cria uma nova instância no Roblox?",context:'local parte = ____.new("Part")',label:"FUNÇÃO",placeholder:"Digite a função...",hint:"Começa com Instance.",answers:["instance.new"],solution:"Instance.new",explain:"Instance.new cria uma instância da classe informada."},
 {type:"ESCREVA CÓDIGO",prompt:"Crie uma Part, defina Anchored como true e coloque-a no Workspace.",context:"Use uma variável chamada parte.",label:"CÓDIGO LUAU",placeholder:"Escreva o código...",hint:'Comece com Instance.new("Part").',answers:['local parte = Instance.new("Part")\nparte.Anchored = true\nparte.Parent = workspace'],solution:'local parte = Instance.new("Part")\nparte.Anchored = true\nparte.Parent = workspace',explain:"A instância é criada, ancorada e adicionada ao Workspace."},
 {type:"COMPLETE A IDEIA",prompt:"Qual método cria uma cópia de uma instância?",context:"local copia = modelo:____()",label:"MÉTODO",placeholder:"Digite o método...",hint:"A palavra significa duplicar.",answers:["clone"],solution:"Clone",explain:"Clone retorna uma cópia da instância."},
 {type:"ENTENDA A HIERARQUIA",prompt:"Qual propriedade define o objeto que será o pai de uma instância?",context:"parte.Parent = workspace",label:"PROPRIEDADE",placeholder:"Digite a propriedade...",hint:"É a propriedade mostrada no exemplo.",answers:["parent"],solution:"Parent",explain:"Parent define onde a instância fica na hierarquia."}
 ]
},
{
 title:"Roblox: vetores e posições",category:"ROBLOX LUAU",intro:"Trabalhe com posições tridimensionais usando Vector3 e entenda os eixos do mundo.",
 sections:[
 {heading:"O mundo tem três eixos",text:"Vector3 representa um vetor com X, Y e Z. Em uma posição, X representa esquerda/direita, Y representa baixo/cima e Z representa frente/trás no sistema de coordenadas do Roblox.",code:'local posicao = Vector3.new(10, 5, -3)\nparte.Position = posicao',explain:"A peça recebe X = 10, Y = 5 e Z = -3."},
 {heading:"Somar vetores desloca",text:"Você pode somar um deslocamento à posição atual. Isso é útil para posicionar cópias ou mover objetos em relação a um ponto de referência.",code:'parte.Position = parte.Position + Vector3.new(0, 5, 0)',explain:"A peça recebe um deslocamento de 5 studs para cima."},
 {heading:"CFrame representa transformação",text:"CFrame representa posição e rotação. Para posicionar um objeto com orientação, use CFrame. Modelos também podem ser movidos com PivotTo.",code:'modelo:PivotTo(CFrame.new(0, 5, 0))',explain:"PivotTo move o pivô do Model para a transformação indicada."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual classe representa um vetor 3D?",context:"Exemplo: Vector3.new(0, 5, 0)",label:"CLASSE",placeholder:"Digite o nome...",hint:"O nome aparece no próprio exemplo.",answers:["vector3"],solution:"Vector3",explain:"Vector3 representa três componentes: X, Y e Z."},
 {type:"PREVEJA O VALOR",prompt:"Qual é o valor do eixo Y?",context:"local posicao = Vector3.new(8, 12, 4)",label:"VALOR DE Y",placeholder:"Digite o número...",hint:"A ordem dos argumentos é X, Y, Z.",answers:["12"],solution:"12",explain:"O segundo argumento é o componente Y."},
 {type:"ESCREVA CÓDIGO",prompt:"Defina a posição de parte para X = 0, Y = 10 e Z = 0.",context:"Considere que parte já existe.",label:"CÓDIGO LUAU",placeholder:"Escreva a atribuição...",hint:"Use parte.Position = Vector3.new(...).",answers:["parte.Position = Vector3.new(0, 10, 0)"],solution:"parte.Position = Vector3.new(0, 10, 0)",explain:"Vector3.new cria a posição com os três componentes pedidos."},
 {type:"COMPLETE A IDEIA",prompt:"Qual método de Model aplica uma transformação ao pivô do modelo?",context:"modelo:____(CFrame.new(0, 5, 0))",label:"MÉTODO",placeholder:"Digite o método...",hint:"Começa com Pivot.",answers:["pivotto"],solution:"PivotTo",explain:"PivotTo move o pivô do Model para o CFrame informado."}
 ]
},
{
 title:"Roblox: interfaces e LocalPlayer",category:"ROBLOX LUAU",intro:"Conheça a estrutura de uma interface e acesse o jogador local em um LocalScript.",
 sections:[
 {heading:"ScreenGui e PlayerGui",text:"Interfaces de tela normalmente usam ScreenGui dentro do PlayerGui do jogador. StarterGui contém interfaces que são copiadas para PlayerGui quando o personagem/jogador é inicializado.",code:'local Players = game:GetService("Players")\nlocal player = Players.LocalPlayer\nlocal playerGui = player:WaitForChild("PlayerGui")',explain:"O LocalScript encontra o jogador atual e sua pasta de interfaces."},
 {heading:"Acesse elementos pelo nome",text:"Use WaitForChild para encontrar elementos da interface quando precisar aguardar sua criação. Nomes e hierarquia devem corresponder ao Explorer.",code:'local gui = playerGui:WaitForChild("MainGui")\nlocal botao = gui:WaitForChild("PlayButton")',explain:"O script encontra primeiro a ScreenGui e depois o botão filho."},
 {heading:"Eventos de botão",text:"TextButton e ImageButton possuem o evento Activated, que funciona com diferentes formas de entrada, incluindo toque e mouse.",code:'botao.Activated:Connect(function()\n    print("Botão ativado")\nend)',explain:"A função é executada quando o botão é ativado."}
 ],
 activities:[
 {type:"COMPLETE A IDEIA",prompt:"Qual propriedade do serviço Players retorna o jogador do cliente atual?",context:"Players.____",label:"PROPRIEDADE",placeholder:"Digite o nome...",hint:"Contém a palavra Local.",answers:["localplayer"],solution:"LocalPlayer",explain:"LocalPlayer identifica o jogador associado ao cliente atual."},
 {type:"ESCREVA CÓDIGO",prompt:"Obtenha LocalPlayer e depois encontre PlayerGui usando WaitForChild.",context:'Use o serviço Players.',label:"CÓDIGO LUAU",placeholder:"Escreva as linhas...",hint:'Use Players.LocalPlayer e player:WaitForChild("PlayerGui").',answers:['local Players = game:GetService("Players")\nlocal player = Players.LocalPlayer\nlocal playerGui = player:WaitForChild("PlayerGui")'],solution:'local Players = game:GetService("Players")\nlocal player = Players.LocalPlayer\nlocal playerGui = player:WaitForChild("PlayerGui")',explain:"O LocalScript acessa o jogador atual e sua PlayerGui."},
 {type:"COMPLETE A IDEIA",prompt:"Qual evento de botão é indicado para mouse, toque e outras entradas?",context:"botao.____:Connect(function() end)",label:"EVENTO",placeholder:"Digite o evento...",hint:"Começa com Activated.",answers:["activated"],solution:"Activated",explain:"Activated é apropriado para diferentes formas de entrada."},
 {type:"ENTENDA A ESTRUTURA",prompt:"Onde uma ScreenGui aparece para o jogador durante o jogo?",context:"StarterGui fornece cópias para a interface do jogador.",label:"RESPOSTA",placeholder:"Digite o nome...",hint:"É a pasta de interface que pertence ao Player.",answers:["playergui"],solution:"PlayerGui",explain:"A interface ativa do jogador fica em PlayerGui."}
 ]
},
{
 title:"Roblox: validação e segurança",category:"ROBLOX LUAU",intro:"Proteja sistemas de jogo validando dados no servidor e limitando solicitações.",
 sections:[
 {heading:"Nunca confie no cliente",text:"Um jogador pode modificar o próprio cliente. Por isso, dados enviados por LocalScripts não devem ser considerados verdadeiros só porque vieram da sua interface. O servidor precisa verificar tudo que afeta o jogo.",code:'RemoteEvent.OnServerEvent:Connect(function(player, quantidade)\n    if typeof(quantidade) ~= "number" then return end\n    if quantidade < 1 or quantidade > 10 then return end\n    -- continuar após validar\nend)',explain:"O servidor verifica tipo e limites antes de continuar."},
 {heading:"Valide contexto e permissões",text:"Além do tipo, confira se o jogador pode realizar a ação: possui o item, tem saldo suficiente, está perto do objeto e não está em cooldown. Não aceite preço enviado pelo cliente; consulte o catálogo do servidor.",code:'local item = Catalogo[itemId]\nif not item then return end\nif moedas[player] < item.Price then return end',explain:"O preço vem do catálogo confiável, não da solicitação do cliente."},
 {heading:"Use limites e cooldowns",text:"Um RemoteEvent pode ser chamado muitas vezes. Controle a frequência das solicitações no servidor e rejeite chamadas repetidas fora das regras do jogo.",code:'local ultimoPedido = {}\nlocal agora = os.clock()\nif ultimoPedido[player] and agora - ultimoPedido[player] < 1 then\n    return\nend\nultimoPedido[player] = agora',explain:"O exemplo limita a frequência a uma solicitação por intervalo de um segundo."}
 ],
 activities:[
 {type:"ESCOLHA O LADO",prompt:"Onde deve acontecer a validação final de uma compra?",context:"A compra altera moedas e inventário.",label:"RESPOSTA",placeholder:"Digite cliente ou servidor...",hint:"O lado confiável controla os dados do jogo.",answers:["servidor"],solution:"Servidor",explain:"O servidor deve validar e aplicar mudanças importantes."},
 {type:"IDENTIFIQUE O PROBLEMA",prompt:"Por que não se deve aceitar o preço enviado pelo cliente?",context:"O jogador pode alterar os dados enviados pelo próprio dispositivo.",label:"RESPOSTA",placeholder:"Explique em poucas palavras...",hint:"O cliente não é uma fonte confiável.",answers:["o cliente pode modificar o valor","pode ser manipulado","o jogador pode alterar o preço enviado"],solution:"Porque o cliente pode modificar o valor enviado.",explain:"O preço deve ser consultado em dados mantidos pelo servidor."},
 {type:"COMPLETE A IDEIA",prompt:"Qual função pode validar o tipo de um valor no Luau?",context:"typeof(valor)",label:"FUNÇÃO",placeholder:"Digite a função...",hint:"Ela começa com type e tem o prefixo de tipo do Roblox.",answers:["typeof"],solution:"typeof",explain:"typeof retorna o tipo de dados, incluindo tipos específicos do Roblox."},
 {type:"ANALISE A REGRA",prompt:"O que ajuda a impedir spam de solicitações em um RemoteEvent?",context:"Uma regra que exige um intervalo entre chamadas.",label:"RESPOSTA",placeholder:"Digite o conceito...",hint:"É um controle de frequência.",answers:["cooldown","limite de frequencia","rate limit"],solution:"Cooldown ou limite de frequência.",explain:"Cooldowns e rate limits reduzem chamadas repetidas e abusivas."}
 ]
},
{
 title:"Projeto guiado: sistema de moedas",category:"PROJETOS",intro:"Junte variáveis, funções, tabelas e validação para planejar um sistema simples de moedas.",
 sections:[
 {heading:"Modele os dados",text:"Comece definindo onde os dados confiáveis ficam. Para um protótipo, uma tabela no servidor pode associar cada jogador ao saldo atual. Em um jogo publicado, pense também em persistência e tratamento de falhas.",code:'local moedasPorJogador = {}\n\nlocal function saldoDe(player)\n    return moedasPorJogador[player] or 0\nend',explain:"A tabela associa o jogador ao saldo. O operador or fornece 0 quando ainda não existe valor."},
 {heading:"Crie uma função de recompensa",text:"Uma função pode centralizar a regra de adicionar moedas. Verifique os argumentos antes de atualizar o saldo.",code:'local function adicionarMoedas(player, quantidade)\n    if quantidade <= 0 then return end\n    moedasPorJogador[player] = saldoDe(player) + quantidade\nend',explain:"A função recusa quantidades não positivas e atualiza o saldo."},
 {heading:"Defina limites claros",text:"Decida quem pode chamar a função, quando a recompensa é concedida e como evitar que o mesmo evento seja recompensado várias vezes. O servidor deve controlar a origem da recompensa.",code:'local recompensasRecebidas = {}\n-- registre no servidor quais objetivos já foram concluídos',explain:"Registrar objetivos concluídos ajuda a impedir recompensas duplicadas."},
 {heading:"Pense no ciclo completo",text:"Um sistema real precisa inicializar dados quando o jogador entra, atualizar a interface, salvar dados de forma segura e limpar tabelas quando ele sai. Separe essas responsabilidades em funções ou módulos."}
 ],
 activities:[
 {type:"ESCREVA CÓDIGO",prompt:"Crie uma função chamada adicionar que receba saldo e quantidade e retorne a soma.",context:"Use return.",label:"CÓDIGO LUA",placeholder:"Escreva a função...",hint:"A função recebe dois parâmetros.",answers:["local function adicionar(saldo, quantidade)\n    return saldo + quantidade\nend"],solution:"local function adicionar(saldo, quantidade)\n    return saldo + quantidade\nend",explain:"A função calcula e devolve o novo saldo."},
 {type:"PREVEJA O RESULTADO",prompt:"Qual valor será retornado?",context:"local saldo = 40\nlocal recompensa = 15\nprint(saldo + recompensa)",label:"RESULTADO",placeholder:"Digite o número...",hint:"Some os dois valores.",answers:["55"],solution:"55",explain:"40 + 15 resulta em 55."},
 {type:"ANALISE A SEGURANÇA",prompt:"Quem deve decidir se uma recompensa foi realmente conquistada?",context:"O cliente pode pedir uma recompensa, mas não comprova que concluiu o objetivo.",label:"RESPOSTA",placeholder:"Digite cliente ou servidor...",hint:"O jogo precisa verificar a condição real.",answers:["servidor"],solution:"Servidor",explain:"O servidor verifica o objetivo e concede a recompensa apenas uma vez."},
 {type:"ESCREVA CÓDIGO",prompt:"Crie uma tabela local chamada saldos vazia para guardar os saldos dos jogadores.",context:"Use uma tabela Lua.",label:"CÓDIGO LUAU",placeholder:"Declare a tabela...",hint:"Uma tabela vazia usa chaves e fecha chaves.",answers:["local saldos = {}"],solution:"local saldos = {}",explain:"A tabela pode associar cada jogador ao valor do seu saldo."}
 ]
}
];
for (const lesson of advancedLessons) lessons.push(lesson);

// Caminho organizado por unidades, com progresso real por etapa.
const previousRenderPath = renderPath;
renderPath = function(){
 const path = $("#path");
 if(!path) return previousRenderPath();
 const groups = [];
 lessons.forEach((lesson,index)=>{
   const groupName = index <= 5 ? "Lua: primeiros passos" : index <= 10 ? "Lua: lógica e repetição" : index <= 14 ? "Lua: dados e organização" : index <= 20 ? "Lua: funções e ferramentas" : index <= 29 ? "Roblox Luau" : "Projeto final";
   let group = groups.find(item=>item.name===groupName);
   if(!group){group={name:groupName,items:[]};groups.push(group);}
   group.items.push({lesson,index});
 });
 let html = "";
 groups.forEach((group,groupIndex)=>{
   const completed = group.items.filter(item=>state.completed.includes(item.index)).length;
   const total = group.items.length;
   html += '<section class="path-unit"><header class="path-unit-head"><div><span class="path-unit-kicker">UNIDADE '+String(groupIndex+1).padStart(2,"0")+'</span><h2>'+escapeHtml(group.name)+'</h2></div><span class="path-unit-count">'+completed+'/'+total+'</span></header><div class="path-unit-track">';
   group.items.forEach(({lesson,index})=>{
     const done=state.completed.includes(index);
     const unlocked=index===0||state.completed.includes(index-1);
     const status=done?"CONCLUÍDA":unlocked?"DISPONÍVEL":"BLOQUEADA";
     html+='<div class="path-node"><button class="node-button '+(done?"done":unlocked?"unlocked":"")+'" data-open="'+index+'" '+(!unlocked?"disabled":"")+' aria-label="'+escapeHtml(lesson.title)+'">'+(done?"✓":unlocked?"★":"·")+'</button><span class="node-badge '+(unlocked?"ready":"")+'">'+status+'</span><div class="node-label"><strong>'+String(index+1).padStart(2,"0")+'. '+escapeHtml(lesson.title)+'</strong><span>'+lesson.activities.length+' atividades</span></div></div>';
   });
   html+='</div></section>';
 });
 path.innerHTML=html+'<div class="path-end">FIM DO CAMINHO</div>';
 progress();
 refreshExtraStats();
};
renderPath();



/* Central de estudo: referências rápidas */
const sidebarEntries = {"dictionary":[["local","Declara uma variável com escopo local.","local moedas = 100"],["print()","Mostra um valor no Output. Útil para testar e depurar.","print(\"Olá\")"],["nil","Representa ausência de valor. Não é o mesmo que false.","local alvo = nil"],["boolean","Tipo lógico com apenas true ou false.","local ativo = true"],["string","Texto escrito entre aspas simples ou duplas.","local nome = \"Lumon\""],["number","Tipo usado para números inteiros e decimais.","local dano = 25"],["table","Estrutura versátil para guardar listas e pares chave-valor.","local itens = {}"],["function","Bloco reutilizável de código que pode receber parâmetros.","local function somar(a, b) return a + b end"],["return","Encerra uma função e pode devolver um resultado.","return preco * quantidade"],["if / elseif / else","Executa blocos diferentes conforme condições.","if moedas >= 50 then ... end"],["for","Repetição com quantidade ou sequência definida.","for i = 1, 5 do print(i) end"],["while","Repete enquanto uma condição continuar verdadeira.","while ativo do ... end"],["pairs()","Percorre pares chave-valor de uma tabela.","for chave, valor in pairs(dados) do"],["ipairs()","Percorre uma sequência numérica de uma tabela, em ordem.","for i, item in ipairs(itens) do"],["require()","Carrega e retorna o valor de um ModuleScript.","local Config = require(modulo)"],["Connect()","Conecta uma função a um evento.","botao.Activated:Connect(function() end)"],["WaitForChild()","Espera um filho com determinado nome aparecer.","local pasta = game:WaitForChild(\"Pasta\")"],["Clone()","Cria uma cópia de uma instância.","local copia = modelo:Clone()"],["Parent","Define o objeto-pai na hierarquia do Explorer.","parte.Parent = workspace"],["Vector3.new()","Cria um vetor com componentes X, Y e Z.","Vector3.new(0, 5, 0)"]],"basics":[["Variável","Nome que aponta para um valor. Prefira local quando não precisar de escopo global.","local nivel = 3"],["Condição","Decisão baseada em uma expressão verdadeira ou falsa.","if nivel >= 5 then ... end"],["Loop","Estrutura que repete instruções. Escolha for ou while conforme a regra.","for i = 1, 10 do ... end"],["Função","Agrupa instruções para reutilizar uma tarefa.","local function curar() ... end"],["Parâmetro","Valor recebido pela função na chamada.","local function darDano(alvo, dano) end"],["Tabela","Coleção que pode funcionar como lista, dicionário ou registro.","local jogador = {Nome = \"Ana\", Nivel = 4}"],["Índice","Posição numérica de um item em uma lista Lua; começa em 1.","local primeiro = itens[1]"],["Escopo","Região do código onde uma variável pode ser acessada.","local saldo = 10"],["Evento","Aviso de que algo aconteceu, ao qual uma função pode reagir.","parte.Touched:Connect(function(hit) end)"],["Depuração","Processo de encontrar e corrigir a causa de um erro.","print(valor); confira o Output"]],"roblox":[["Workspace","Serviço que contém objetos do mundo 3D.","workspace"],["ReplicatedStorage","Armazena objetos replicados para servidor e clientes.","game:GetService(\"ReplicatedStorage\")"],["ServerScriptService","Local recomendado para scripts de lógica do servidor.","game:GetService(\"ServerScriptService\")"],["ServerStorage","Armazena objetos que só o servidor deve acessar.","game:GetService(\"ServerStorage\")"],["Players","Serviço que gerencia os jogadores conectados.","game:GetService(\"Players\")"],["Script","Executa lógica no servidor, conforme seu local e configuração.","Script"],["LocalScript","Executa no cliente em locais permitidos.","LocalScript"],["ModuleScript","Módulo reutilizável carregado com require().","require(caminhoDoModulo)"],["RemoteEvent","Comunicação de eventos entre cliente e servidor; valide no servidor.","evento:FireServer(dado)"],["Humanoid","Controla características de personagens com humanoid.","modelo:FindFirstChildOfClass(\"Humanoid\")"],["ProximityPrompt","Interação contextual com objetos do mundo.","prompt.Triggered:Connect(function(player) end)"],["CFrame","Representa posição e rotação no espaço 3D.","parte.CFrame = CFrame.new(0, 4, 0)"],["Anchored","Impede que a física mova a peça.","parte.Anchored = true"],["Touched","Evento disparado quando uma peça toca outra.","parte.Touched:Connect(function(hit) end)"]],"shortcuts":[["Ctrl + Enter","Conferir a resposta durante uma atividade.","Atalho do Lua Quest"],["Alt + H","Mostrar a dica da atividade atual.","Atalho do Lua Quest"],["Esc","Voltar ao caminho ou fechar configurações.","Atalho do Lua Quest"],["Tab","Indentar no editor de código da atividade.","Editor de respostas"],["Shift + Tab","Remover um nível de indentação.","Editor de respostas"],["Auto-pares","Parênteses, colchetes, chaves e aspas são fechados automaticamente.","Editor de respostas"]]};
const sidebarTitles = {dictionary:"Dicionário Lua",basics:"Conceitos principais",roblox:"Guia Roblox",shortcuts:"Atalhos",bookmarks:"Etapas favoritas"};
let sidebarTab = "dictionary";
function renderSidebar(activate=true){
 const host = document.querySelector("#study-tool-content");
 const search = document.querySelector("#sidebar-search");
 if(!host) return;
 const query = (search?.value || "").toLocaleLowerCase("pt-BR").trim();
 let entries = sidebarTab === "bookmarks"
  ? (extraState.bookmarks || []).map(i=>({bookmark:i,term:lessons[i]?.title || "Etapa",definition:"Abrir esta etapa do caminho."}))
  : (sidebarEntries[sidebarTab] || []).map(x=>({term:x[0],definition:x[1],example:x[2]}));
 if(query) entries=entries.filter(x=>(x.term+" "+x.definition+" "+(x.example||"")).toLocaleLowerCase("pt-BR").includes(query));
 const title=document.querySelector("#study-tool-title");
 const count=document.querySelector("#study-tool-count");
 const description=document.querySelector("#study-tool-description");
 if(title) title.textContent=sidebarTitles[sidebarTab] || "Central de estudo";
 if(count) count.textContent=entries.length+(sidebarTab==="bookmarks"?" etapas":sidebarTab==="shortcuts"?" atalhos":" itens");
 if(description) description.textContent=sidebarTab==="bookmarks"?"Acesse rapidamente as etapas que você marcou como favoritas.":sidebarTab==="shortcuts"?"Comandos úteis para navegar e escrever código no Lua Quest.":"Explore definições curtas e exemplos práticos. Use a busca na barra lateral para encontrar um assunto.";
 if(!entries.length){
  host.innerHTML='<div class="study-tool-empty">'+(sidebarTab==="bookmarks"?"Você ainda não favoritou nenhuma etapa.":"Nenhum resultado encontrado. Tente outro termo.")+'</div>';
 }else{
  host.innerHTML=entries.map(x=>'<article class="study-reference" '+(x.bookmark!==undefined?'data-sidebar-open="'+x.bookmark+'"':'')+'><div class="study-reference-top"><strong>'+escapeHtml(x.term)+'</strong>'+(x.bookmark!==undefined?'<span>ABRIR ETAPA →</span>':'')+'</div><p>'+escapeHtml(x.definition)+'</p>'+(x.example?'<pre><code>'+escapeHtml(x.example)+'</code></pre>':'')+'</article>').join("");
 }
 if(activate) show("study-tool-view");
}
document.addEventListener("click",e=>{
 const tab=e.target.closest("[data-side-tab]");
 if(tab){sidebarTab=tab.dataset.sideTab;document.querySelectorAll("[data-side-tab]").forEach(x=>x.classList.toggle("active",x===tab));const search=document.querySelector("#sidebar-search");if(search)search.value="";renderSidebar(true);return;}
 const item=e.target.closest("[data-sidebar-open]");
 if(item){const index=Number(item.dataset.sidebarOpen);if(index===0||state.completed.includes(index-1))renderLearn(index);return;}
 if(e.target.closest('[data-action="sidebar-toggle"]')){
  const side=document.querySelector("#study-sidebar");
  side?.classList.toggle("collapsed");
  if(window.matchMedia("(max-width: 700px)").matches) side?.classList.toggle("mobile-open");
  return;
 }
 if(e.target.closest('[data-action="sidebar-open-mobile"]')){document.querySelector("#study-sidebar")?.classList.add("mobile-open");return;}
});
document.addEventListener("input",e=>{if(e.target.id==="sidebar-search")renderSidebar(true);});
const mobileSidebarButton=document.createElement("button");
mobileSidebarButton.className="sidebar-mobile-open";
mobileSidebarButton.dataset.action="sidebar-open-mobile";
mobileSidebarButton.type="button";
mobileSidebarButton.textContent="☰ Ferramentas";
document.querySelector(".topbar")?.prepend(mobileSidebarButton);
renderSidebar(false);
