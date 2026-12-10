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
function show(id){["path-view","learn-view","activity-view"].forEach(x=>$("#"+x).hidden=x!==id);window.scrollTo({top:0,behavior:"smooth"});}
function escapeHtml(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");}
function renderLearn(i){state.current=i;const l=lessons[i];$("#learn-number").textContent="ETAPA "+String(i+1).padStart(2,"0");$("#learn-title").textContent=l.title;$("#learn-intro").textContent=l.intro;$("#learn-content").innerHTML=l.sections.map(s=>'<section><h2>'+s.heading+'</h2><p>'+s.text+'</p>'+(s.code?'<div class="example"><div class="example-head"><span>EXEMPLO EM LUA</span><button class="copy-button" data-copy="'+encodeURIComponent(s.code)+'">Copiar código</button></div><pre>'+escapeHtml(s.code)+'</pre></div>':'')+(s.explain?'<div class="explain-line">'+s.explain+'</div>':'')+'</section>').join("");show("learn-view");}
function renderTask(){const l=lessons[state.current],t=l.activities[state.task];$("#activity-unit").textContent="ETAPA "+String(state.current+1).padStart(2,"0");$("#activity-title").textContent=l.title;$("#activity-counter").textContent=(state.task+1)+" / "+l.activities.length;$("#activity-progress-fill").style.width=(state.task/l.activities.length*100)+"%";$("#task-type").textContent=t.type;$("#task-prompt").textContent=t.prompt;$("#task-context").textContent=t.context||"";$("#answer-label").textContent=t.label||"SUA RESPOSTA";$("#answer-code").placeholder=t.placeholder||"Escreva sua resposta...";$("#answer-code").value="";$("#hint-box").hidden=true;$("#feedback").hidden=true;$("#solution-button").hidden=true;$("#solution-box").hidden=true;$("#continue-button").hidden=true;show("activity-view");}
function check(){const t=lessons[state.current].activities[state.task],answer=normalize($("#answer-code").value).toLowerCase(),accepted=t.answers.map(x=>normalize(x).toLowerCase()),fb=$("#feedback");fb.hidden=false;if(accepted.includes(answer)){fb.className="feedback success";fb.textContent="Resposta correta! "+t.explain;$("#solution-button").hidden=true;$("#continue-button").hidden=false;$("#activity-progress-fill").style.width=((state.task+1)/lessons[state.current].activities.length*100)+"%";}else{fb.className="feedback error";fb.textContent="Ainda não. Revise a explicação, confira os operadores e tente novamente. Você pode pedir uma dica.";$("#solution-button").hidden=false;}}
function nextTask(){if(state.task<lessons[state.current].activities.length-1){state.task++;renderTask();return;}if(!state.completed.includes(state.current)){state.completed.push(state.current);save();}renderPath();show("path-view");}
document.addEventListener("click",async e=>{
 const open=e.target.closest("[data-open]");if(open){const i=Number(open.dataset.open);if(i===0||state.completed.includes(i-1))renderLearn(i);return;}
 const copy=e.target.closest("[data-copy]");if(copy){try{await navigator.clipboard.writeText(decodeURIComponent(copy.dataset.copy));copy.textContent="Copiado!";}catch{copy.textContent="Copie manualmente";}return;}
 const action=e.target.closest("[data-action]")?.dataset.action;if(!action)return;
 if(action==="home"||action==="path")show("path-view");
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
