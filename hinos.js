// ===== HINOS DO HINÁRIO IEIA (arquivo hinos.js) =====
// Aqui ficam todas as letras. É só este arquivo que você edita
// para trocar títulos e letras.
//
// MODELO DE UM HINO (copie, cole e troque):
//   NUMERO: {
//     titulo: "TÍTULO AQUI",
//     musica: "H. C. 000",
//     categoria: "Louvor",
//     estrofes: [
// `LETRA DA ESTROFE 1`,
//
// `LETRA DA ESTROFE 2`
//     ],
//     coro: `LETRA DO CORO (se não tiver, apague esta linha)`
//   },
//
// O CORO: se o hino tem "coro", ele aparece depois de TODAS as estrofes.
// Para mostrar o coro uma vez só, depois de uma estrofe, escreva
// "coroApos: 1" (o número é a estrofe depois da qual ele aparece).
//
// REGRAS: vírgula depois de cada hino (menos o último),
// e o acento grave ` abre e fecha cada letra.

// ---------- HINOS EM PORTUGUÊS (1 a 192; os números 117 a 121 não existem no livro) ----------
const hinosPt = {
  1: {
    titulo: "Aba! Pai!",
    musica: "H. C. 501",
    categoria: "Louvor",
    estrofes: [
`Aba! Pai! a ti cercamos
Hoje, em nome de Jesus;
Deus e Pai a Ti chamamos,
Sendo filhos, já, da luz.
Dos delitos libertados
Pelo sangue do Senhor,
Pelo Espírito ensinados,
Damos-Te real louvor.`,

`Fomos como fugitivos,
Longe do paterno lar;
Mas, quais filhos adoptivos,
Nos quiseste abençoar
Por amor, nos perdoaste;
Nos levaste para Ti;
Nos beijaste, e nos sentaste —
À paterna mesa aqui.`,

`Já, por Tua mão vestidos,
Com os trajos de favor,
Dentro em casa recolhidos,
Desfrutamos Teu amor,
Redimidos e lavados,
Renascidos para Deus,
Restaurados, bem amados,
Feitos cidadãos dos Céus.`,

`Aba, aqui nós Te adoramos,
Muito alegres, por saber
Que, por nós que em Cristo estamos,
Vão Teus anjos conhecer
Tua grande sabedoria,
Tua graça, Teu amor,
E, movidos de alegria,
Te adorar com novo ardor.`
    ]
  },

  2: {
    titulo: "Glória, glória",
    musica: "H. C. 526",
    categoria: "Louvor",
    estrofes: [
`Glória, glória sempiterna
A Quem sobre a cruz morreu,
Que, por caridade terna,
Já por nós a vida deu!
Glória seja
Dada a Quem por nós sofreu.`,

`Seu amor é verdadeiro;
Nunca muda, nem tem par;
Não conhece paradeiro;
Nada o pode desviar.
Graças damos
A Quem sabe assim amar.`,

`Celebrando a santa história
Do Calvário e sua cruz,
Cantaremos sempre: «Glória
Seja a Ti, Senhor Jesus!»
Aleluia!
A Quem enche os céus de luz.`
    ]
  },

  3: {
    titulo: "Tudo fez Jesus",
    musica: "H. C. 568",
    categoria: "Louvor",
    estrofes: [
`Tudo fez Jesus completo —
Nada por fazer deixou;
Vida do mais doce afecto
Ele para nós comprou.`,

`Seu o feito — nosso o gozo;
Nossa a vida — Sua a cruz.
Seu o cálix amargoso —
Nossa, a dita que produz.`
    ]
  },

  4: {
    titulo: "Que peso, Ó Cristo",
    musica: "H. C. 506",
    categoria: "Louvor",
    estrofes: [
`Que peso, ó Cristo, foi o Teu!
Imposta sobre Ti,
A minha carga Te oprimiu;
Sofreste Tu por mim.
Ali na cruz, Senhor Jesus,
Substituíste a mim.`,

`Cálix de morte e amaridão,
Enchido para mim,
Foi posto, ó Cristo, em Tua mão —
Vazaste-o Tu por mim.
Cálix de horror — bebeu-o o amor.
E bênção deu-me a mim.`,

`A sua vara Deus alçou;
Feriu com ela a Ti.
Teu Deus, a Ti, desamparou,
Para amparar me a mim.
Teu sangue então, como expiação,
Verteste Tu por mim.`,

`Da ira o temporal bramiu,
Caindo sobre Ti.
(Pois Se interpôs, Abrigo meu —
Meu Fiador — por mim).
Por Tua dor, Jésus, Senhor,
Há graça para mim.`,

`Por mim, Senhor, morreste Tu;
Em Ti, pois, eu morri.
Tu vives — vivo também eu.
Nem morte há para mim;
Morto o Senhor, meu Salvador.
Deu vida eterna a mim.`
    ]
  },

  5: {
    titulo: "Como irmãos nós",
    musica: "H. C. 517",
    categoria: "Louvor",
    estrofes: [
`Como irmãos, nós reunidos
Pela Ceia do Senhor,
Nos achamos influídos
Por Seu divinal amor.
Nos emblemas, em que lemos
Ser p'ra nós o eterno bem,
Comovidos, compreendemos
Nossa a culpa ser também.`,

`Entram ervas amargosas
Nesta festa pascoal;
Mas, nas bênçãos abundosas,
Olvidamos nosso mal;
E comemos com agrado,
Do celestial manjar,
Que por fogo foi provado,
Sobre as brasas de um altar.`,

`Morte a todos ameaça;
Morte, a nós, sustento traz.
Salvos por divina graça,
Desfrutamos santa paz.
Grata comunhão gozamos
Pela morte de Jesus;
Nossas pretensões deixamos
Encravadas sobre a cruz.`,

`O passado — negro e triste —
Nesta cruz, desfeito está;
Para nós, agora existe,
Gozo em Deus, que durará.
Graças damos, com louvores —
Homenagem ao Senhor —
Pelos Seus reais favores,
Pelo Seu constante amor.`
    ]
  },

  6: {
    titulo: "Ao nosso Deus",
    musica: "H. C. 504",
    categoria: "Louvor",
    estrofes: [
`Ao nosso Deus e Pai,
Do coração nos sai grato louvor!
Ao Deus que nos amou,
De modo que entregou
Seu Filho, e nos salvou, seja louvor!
Ao Salvador Jesus,
Que padeceu na cruz, seja louvor!
Seu sangue ali verteu,
E a nós assim valeu;
Àquele que morreu, seja louvor!
Pelo Consolador,
Que veio do Senhor, suba louvor!
Ao Pai, que os céus abriu,
Ao Filho, que Ele ungiu —
A Quem nos redimiu — demos louvor!`
    ]
  },

  7: {
    titulo: "Glória, damos a Jesus",
    musica: "H. C. 525",
    categoria: "Louvor",
    estrofes: [
`Glória damos a Jesus, que,
Morrendo sobre a cruz,
Nossa punição levou,
Nossas almas resgatou.
Ele toda a obra fez;
Completou-a de uma vez;
Deus, por isso, O exaltou,
E na glória O assentou.
Vendo-Te, Senhor, ali,
Dirigimos para Ti,
Com alegre coração,
Nossa grata adoração.`,

`Nós, vivendo em santa paz
E no gozo que ela traz,
Esperamos a visão
De Quem vem com salvação.`
    ]
  },

  8: {
    titulo: "Jesus Senhor amado",
    musica: "H. C. 535",
    categoria: "Louvor",
    estrofes: [
`Jesus, Senhor amado! Formamos nós aqui,
Com todos os remidos, um mesmo corpo em Ti;
O Espírito nos liga, no vínculo da paz,
Unindo-nos contigo, e gozo assim nos traz.
Que dita! nos chegarmos a Ti, Jesus, Senhor,
E termos Teu Espírito por Administrador,
Teu Livro inspirado p'ra nos iluminar,
E em Teu serviço santo, aqui, nos ocupar!
Cercando a Tua mesa, que nos puseste aqui —
Recordação tão santa, Senhor Jesus, de Ti —
Da cruz até à glória, quão bom nos é seguir
Os passos gloriosos de Quem nos quis remir!
Louvamos, adoramos, de unido coração,
E, alegres, entoamos, com viva gratidão,
As Tuas santas glórias, ó Cristo, Salvador!
Cabeça que és da Igreja, manancial de amor!`
    ]
  },

  9: {
    titulo: "Senhor, Te adoramos",
    musica: "H. C. 560",
    categoria: "Louvor",
    estrofes: [
`Senhor, Te adoramos, a Ti que morreste,
E, ressuscitando, p'ra o céu foste assunto!
A Ti que, com sangue, na cruz nos remiste
Com honras divinas, louvamos aqui.
Senhor, confessamos quão vastas riquezas,
Em Ti descobrimos, de glória suprema;
Nós, gratos, honramos e aqui celebramos
O santo Cordeiro, com culto e louvor.`
    ]
  },

  10: {
    titulo: "Jesus Cristo está sentado",
    musica: "H. C. 531",
    categoria: "Louvor",
    estrofes: [
`Jesus Cristo está sentado,
No Seu trono de poder;
Tudo já foi consumado
Que Ele veio aqui fazer;
Oh, que glória,
No Senhor, se pode ver!
Desde o Seu primeiro advento,
Em humana encarnação,
Mesmo até o cumprimento
Dessa terreal missão,
Vemos glória,
Que é dos céus admiração!
Na agonia extrema vemos
Que vitória então ganhou;
Por morrer, nós compreendemos
Que Ele a vida nos legou.
Com que glória,
Sobre a morte triunfou!`
    ]
  },

  11: {
    titulo: "Que festa sem igual",
    musica: "H. C. 548",
    categoria: "Louvor",
    estrofes: [
`Que festa sem igual
Preparas, Salvador,
P'ra a Tua Igreja celebrar
O Teu imenso amor!
Eis quanto a Ti custou —
A nossa redenção!
Eis quanto, para nós, ganhou —
A Tua expiação!
O preço redentor,
Pagaste-o Tu, Jesus!
É nossa a plena salvação
Obtida pela cruz!`,

`Qual sobre um monte, nós,
Daqui, podemos ver
O horror da cruz, a escuridão,
E, gratos, Te adorar.`,

`Pois uma só visão
Nos prende a vista aqui:
'Squecendo tudo o mais, Senhor,
Nós vemos só a Ti.`,

`Cercamos-Te, Senhor,
A Quem queremos dar
Louvor eterno, ó Salvador,
E gratos Te adorar.`
    ]
  },

  12: {
    titulo: "Recordamo-nos de Ti",
    musica: "H. C. 587",
    categoria: "Louvor",
    estrofes: [
`Recordamo-nos de Ti,
Como Tu morreste aqui —
Padecendo sobre a cruz,
Para nos salvar, Jesus.
Temos santa comunhão,
Ao partirmos este pão;
Celebramos, ó Senhor,
Teu imenso e santo amor.
Tu bebeste, ó Salvador,
Nosso cálix de amargor,
Para pôr, em nossa mão,
Um de gozo e comunhão.
Teus remidos todos dão
Grata e santa adoração.
Por morrerres sobre a cruz —
Pelo Teu amor, Jesus.`
    ]
  },

  13: {
    titulo: "Até que volte o Salvador",
    musica: "H. C. 530",
    categoria: "Louvor",
    estrofes: [
`Até que volte o Salvador.
Cercando a mesa do Senhor,
A Ceia vimos celebrar.
De Cristo a morte anunciar.
E, com humilde devoção.
Render a Deus adoração.
Até que volte o Salvador
Aqui mostremos Seu amor!
Com fé real e gratidão
Participemos deste Pão,
Obedientes a Jesus,
Lembrando, assim, a Sua cruz!
Até que volte o Salvador,
Bebendo o cálix do Senhor,
Seu nome vamos bendizer,
E mais e mais engrandecer
O sangue que Ele derramou;
O sangue que nos resgatou!
Se duras são as provações
Se fortes as perseguições
Se as lutas fazem-se sentir
E custa-nos a resistir,
Não nos deixemos perturbar:
É só até Jesus voltar!
Bem prontos para O receber,
Devemos sempre aqui viver!
O tempo foge, o dia vem,
A glória espera-nos além!
Pois trabalhemos com fervor
Até que volte o Salvador!`
    ]
  },

  14: {
    titulo: "Oh! que precioso sangue",
    musica: "H. C. 529",
    categoria: "Louvor",
    estrofes: [
`Oh, que precioso sangue meu Senhor verteu,
Quando, para resgatar-nos padeceu!
Oh, que precioso sangue, sangue de Jesus,
Que, por nós, foi derramado, sobre a cruz!
Oh, que precioso sangue, sangue remidor!
Sim, com este, nos remiste, Redentor!
Oh, que precioso sangue, sangue expiador!
Ele é que, da pena, livra o malfeitor!
Oh, que precioso sangue, purificador,
Que, de toda a mancha, lava o pecador!
Oh, que precioso sangue! Fala-nos de paz;
Tudo quanto a lei exige satisfaz.
Oh, que precioso sangue! por ele entrarei,
Sem receio, na presença do meu Rei!
Oh, que precioso sangue, do bom Salvador!
Hoje, a todos, manifesta Seu amor!`
    ]
  },

  15: {
    titulo: "Morri na cruz por ti",
    musica: "H. C. 56",
    categoria: "Louvor",
    estrofes: [
`Morri na cruz por ti, morri p'ra te livrar;
Meu sangue, sim, verti, — e posso te salvar.
Morri, morri na cruz, por ti:
Que fazes tu por Mim?
Vivi no mundo aí, com dor, com dissabor;
Sim, tudo fiz por ti, p'ra ser teu Salvador.
Sofri na cruz por ti, — a fim de te salvar;
A vida consegui, que podes já gozar.
Of'reço a salvação, dos altos céus favor;
É livre o Meu perdão, é grande o Meu amor.`
    ]
  },

  16: {
    titulo: "Crentes, Senhor",
    musica: "H. C. 518 (Lloyd)",
    categoria: "Louvor",
    estrofes: [
`Crentes, Senhor, no Teu amor,
Com que, no mundo aqui,
Morreste sobre a cruz, por nós.
Lembramo-nos de Ti.
No Teu conflito, Teu suor,
Nesse Getsêmane,
Na traição do traidor,
Lembramo-nos de Ti.
No ultraje e na contradição
Dos homens, contra Ti,
Na vil coroa, e pompa vã,
Lembramo-nos de Ti.
Nas Tuas mágoas sobre a cruz —
De corpo e de alma ali —
Por Teu amor, Senhor Jesus,
Lembramo-nos de Ti.
No desamparo do Teu Deus,
Quando Ele mesmo, a Ti,
Te fez pecado aqui, por nós,
Lembramo-nos de Ti.`
    ]
  },

  17: {
    titulo: "Cantarei de Jesus Cristo",
    musica: "H. C. 220",
    categoria: "Louvor",
    estrofes: [
`Cantarei de Jesus Cristo,
E do Seu tão grande amor!
Lá, na dura cruz, cravado,
Padeceu da morte a dor.
Cantarei de Jesus Cristo;
Com Seu sangue me comprou.
Lá na cruz, a grande conta
Liquidou, e me salvou.
Cantarei que Cristo mesmo,
P'ra do mal me libertar,
Pela Sua rica graça,
Meu resgate quis pagar.
Com adoração sincera,
Seu triunfo cantarei;
Foi por Cristo, ressurgido,
Que, com Deus, a paz achei.`
    ]
  },

  18: {
    titulo: "Tu deixaste Teu trono",
    musica: "H. C. 429",
    categoria: "Louvor",
    estrofes: [
`Tu deixaste Teu trono e coroa, Jesus,
E quiseste p'ra o mundo descer!
Mas nem na pousada, encontraste lugar,
Quando aqui Tu chegaste a nascer.`,

`Vem ao meu coração, ó Cristo!
Tenho nele lugar para Ti.
Vem ao meu coração, ó Cristo, vem!
Tenho nele lugar para Ti.`,

`Suas honras celestes os anjos Te dão,
Em que rendem-Te, ó Cristo, louvor,
Mas humilde vieste a morrer, ó Jesus,
P'ra dar vida ao mais vil pecador.
Tu vieste, Senhor, por amor sem igual,
Para dar-nos eterno perdão;
Mas com ódio cruel Te trataram aqui,
Duvidando da Tua missão.
Outra vez seus louvores os céus Te darão
Ao saíres glorioso daí;
Tua voz ouviremos: «Oh, vinde, afinal,
Para estardes bem perto de Mim!»`
    ]
  },

  19: {
    titulo: "A Cristo coroai",
    musica: "H. C. 602",
    categoria: "Louvor",
    estrofes: [
`A Cristo coroai!
Que, por nós, encarnou,
E Deus, o santo Deus e Pai,
Aos homens revelou.
Eis Sua compaixão!
Eis Sua mansidão!
Quem vê a Cristo, vê ao Pai,
Sim, vê Seu coração.
A Cristo coroai!
De tudo o Criador,
O Filho do Supremo Deus,
Do mundo o Salvador!
Jesus, Senhor e Deus,
O grande Redentor,
Em busca dos perdidos vem,
O nosso bom Pastor!
A Cristo coroai!
Que, sobre a cruz, ganhou,
Por nós, eterna redenção,
E para o céu voltou!
Ele é o Rei dos reis!
O Príncipe da Paz!
Jesus, da morte o Vencedor,
Que a salvação nos traz!
A Cristo coroai!
De todos o Senhor.
A Quem a multidão dos céus
Aclama com fervor!
Eis o Cordeiro ali,
Que sobre o trono está!
Que vive e reina lá, por nós,
E cedo voltará!`
    ]
  },

  20: {
    titulo: "Senhor! Digno És",
    musica: "S. e H. 278",
    categoria: "Louvor",
    estrofes: [
`Senhor! Digno és de receber
A glória, a honra e o poder;
Porque criaste todo o ser,
Oh, nosso Deus!`,

`Formaste a terra, os céus e o mar,
E deste ao mundo a luz e o ar;
Mandaste o sol e a lua brilhar,
Oh, nosso Deus!`,

`Plantaste as formas vegetais,
E produziste os animais,
Nos céus puseste os Teus sinais,
Oh, nosso Deus!`,

`Tomaste o barro em Tua mão,
E dele fizeste um coração,
Para Te amar com perfeição,
Oh, nosso Deus!`,

`Ai! ai! tornou-se pecador!
Pois cedo veio o tentador,
Destruir a imagem do Senhor,
Oh, nosso Deus!`,

`Mas graças, graças a Jesus!
Por nós, por nós, baixado à cruz.
A nova imagem em nós produz,
Oh, nosso Deus!`,

`Digno és, Senhor, de receber
A glória, a honra e o poder,
E a adoração de todo o ser,
Oh, nosso Deus!`
    ]
  },

  21: {
    titulo: "De nosso cordial louvor",
    musica: "H. C. 520",
    categoria: "Louvor",
    estrofes: [
`De nosso cordial louvor,
Do mundo inteiro ser Senhor,
Da adoração dos altos céus -
És sempre digno, Cristo, Deus!`,

`Entronizado com o Pai,
Aquele que nossa alma atrai,
De gozo a fonte, luz do céu!
Eis o Cordeiro que morreu!`,

`E aqui, Senhor, adoração,
Com gozo, os Teus remidos dão;
Mas como podem Te prestar
Perfeito culto ou Te exaltar?`,

`Porém, mais tarde, Tu terás,
Dos santos Teus, louvor capaz,
Quando eles virem, mesmo ali,
Em glória, Quem sofreu aqui.`
    ]
  },

  22: {
    titulo: "Oh! quem me dera sempre",
    musica: "H. C. 389",
    categoria: "Louvor",
    estrofes: [
`Oh! Quem me dera, sempre, perto de Deus estar,
Em comunhão perfeita, com meu Senhor andar,
No gozo puro e santo, do Seu imenso amor,
A doce voz ouvindo, o terno Salvador!`,

`Oh! Quem me dera, a Cristo, bem semelhante ser,
Humilde, meigo e manso, como Ele, aqui, viver!
É meu maior desejo em tudo Lhe agradar,
Em tudo, procurando meu Pai glorificar.`,

`Oh! Quem me dera vê-Lo, meu Salvador Jesus,
Lá na cidade bela, da qual Ele é a luz!
Ali, com Seus remidos, a glória partilhar!
Amá-Lo e adorá-Lo! - e nunca mais pecar!`
    ]
  },

  23: {
    titulo: "Oh! que belos hinos hoje",
    musica: "S. H. 346",
    categoria: "Louvor",
    estrofes: [
`Oh! que belos hinos, hoje, lá no céu,
Já do mundo o filho mau voltou!
Vede, no caminho, o Pai a abraçar,
Esse Filho, que Ele tanto amou.`,

`Glória! Glória! os anjos cantam lá!
Glória! Glória! as harpas tocam já.
É o santo coro; dando glória a Deus,
Por mais um remido entrar nos céus.`,

`Oh! que belos hinos, hoje, lá no céu!
É que já se reconciliou
A rebelde alma, que, rendida a Deus,
Renascida, para lá voltou!`,

`O arrependido, hoje, festejai,
Como os anjos fazem, com fervor;
Ide vós, alegres e anunciai,
Que se resgatou um pecador!`
    ]
  },

  24: {
    titulo: "Mais perto quero estar",
    musica: "H. C. 236",
    categoria: "Louvor",
    estrofes: [
`Mais perto quero estar, meu Deus, de Ti,
Inda que seja a dor que me una a Ti!
Sempre hei-de suplicar:
«Mais perto quero estar, meu Deus, de Ti!»`,

`Marchando, triste, aqui, na solidão,
Paz e descanso, a mim, Teus braços dão;
De noite, vou sonhar:
«Mais perto quero estar, meu Deus, de Ti!»`,

`Minh'alma vai cantar a Ti, Senhor,
Enquanto meditar no Teu amor,
Eu sempre hei-de rogar:
«Mais perto quero estar, meu Deus, de Ti!»`
    ]
  },

  25: {
    titulo: "Sempre, de Ti",
    musica: "H. C. 321",
    categoria: "Louvor",
    estrofes: [
`Sempre de Ti mais perto, Cristo,
Mais perto, sim, de Ti;
Que eu veja mais da Tua graça,
Da Tua glória ali.`,

`Em mim, em todo o ser, ó Cristo,
Que sejas sempre Rei.
Sim, quero ser a Ti submisso,
Leal à Tua lei.`,

`Dá-me a mostrar, em toda a vida,
O Teu divino amor;
Que fale a minha boca sempre
De Ti, meu Salvador!`,

`Enche-me mais e mais, ó Cristo,
Da Tua compaixão;
Que seja o meu amor reflexo
Do Teu bom coração!`,

`Oh, seja o meu viver só Cristo,
E Cristo o meu morrer!
A vida e a morte transformaste
P'ra mim, por Teu poder.`
    ]
  },

  26: {
    titulo: "Meu Senhor sou Teu",
    musica: "H. C. 311",
    categoria: "Louvor",
    estrofes: [
`Meu Senhor, sou Teu; Tua voz ouvi;
A chamar-me com amor,
E, de Ti, mais perto desejo estar,
Ó bendito Salvador!`,

`Mais perto, sim, da Tua cruz,
Quero estar, ó Salvador!
Mais perto, perto, sim, da Tua cruz,
Leva-me, ó meu Senhor!`,

`A seguir-Te aqui me consagro eu,
Constrangido pelo amor;
Bem alegre, já me declaro Teu,
P'ra servir-Te a Ti, Senhor.`,

`Oh! que pura e santa delícia é
Aos Teus santos pés me achar,
E, com viva e mui reverente fé,
Com meu Salvador falar!`
    ]
  },

  27: {
    titulo: "Com Tua mão segura",
    musica: "H. C. 393",
    categoria: "Louvor",
    estrofes: [
`Com Tua mão, segura bem a minha,
Pois eu tão fraco sou, ó Salvador,
Que não me atrevo a dar nem um só passo,
Sem Teu amparo, meu Jesus, Senhor!`,

`Com Tua mão, segura bem a minha,
E, sempre mais unido a Ti, Jesus,
Oh! Traze-me; que nunca me desvie
De Ti, Senhor, a minha Vida e Luz!`,

`Com Tua mão, segura bem a minha,
E pelo mundo, alegre seguirei;
Mesmo onde as sombras caem mais escuras
Teu rosto vendo, nada temerei.`,

`E, se chegar à beira desse rio,
Que Tu, por mim, quiseste atravessar,
Com Tua mão segura bem a minha,
E, sobre a morte, eu hei-de triunfar.`,

`Ou, se voltares, desses céus descendo,
Segura bem a minha mão, Senhor;
E, meu Jesus, oh! Leva-me contigo,
Para onde eu goze Teu eterno amor.`
    ]
  },

  28: {
    titulo: "Eu já contente estou",
    musica: "H. C. 218",
    categoria: "Louvor",
    estrofes: [
`Eu já contente estou: achei Jesus!
Sim, satisfeito vou; achei Jesus!
Gozo que o mundo traz, mui pronto se desfaz,
Mas tenho sempre paz: paz em Jesus!`,

`Posso eu envelhecer; nunca Jesus!
Posso eu empobrecer; rico é Jesus!
Tudo me suprirá, sempre me valerá,
Nada me faltará, tendo eu Jesus!`,

`Um grande Salvador tenho em Jesus;
Um forte Protector tenho em Jesus!
É minha redenção, e santificação;
Sim, paz e perfeição tenho em Jesus!`
    ]
  },

  29: {
    titulo: "Meu Senhor me guia",
    musica: "H. C. 348",
    categoria: "Louvor",
    estrofes: [
`Meu Senhor me guia sempre
Perto d'Ele quero estar.
Confiando em meu Amado.
Que me ensina a caminhar.`,

`Paz perfeita, gozo infindo
É fruir a protecção
De Quem sempre por mim vela,
Com bondoso coração.`,

`Meu Senhor me guia sempre,
Ensinando-me a viver,
Concedendo graça e força,
Para eu mais na fé crescer.`,

`Perecer jamais receio,
Pois, quem pode arrebatar
Do Pastor, qualquer ovelha
Que Ele sabe e quer guardar?`,

`Meu Senhor me guia sempre,
Me corrige com amor;
Vida santa, glória eterna,
Me faculta o Salvador.`,

`E mui breve vem o dia
Em que a plena redenção
Corpo e alma transformados
Os remidos gozarão.`
    ]
  },

  30: {
    titulo: "Quero o Salvador comigo",
    musica: "H. C. 299",
    categoria: "Louvor",
    estrofes: [
`Quero o Salvador comigo -
Sem Jesus, não posso andar;
Quero conhecê-Lo perto,
No Seu braço descansar.`,

`Confiado no Senhor,
Consolado em Seu amor,
Seguirei no meu caminho,
Sem tristeza e sem temor.`,

`Quero o Salvador comigo
Por ser fraca a minha fé;
Sua voz me dá conforto,
Quando me vacila o pé.`,

`Quero o Salvador comigo,
Dia a dia, em meu viver,
Pela luz, ou pelas sombras,
No conflito e no prazer.`,

`Quero o Salvador comigo,
Sábio guia e bom Pastor,
Té passar além da morte,
Longe do perigo e dor.`
    ]
  },

  31: {
    titulo: "Oh! que descanso",
    musica: "H. C. 396",
    categoria: "Louvor",
    estrofes: [
`Oh! que descanso, em Jesus encontrei!
Cristo p'ra mim! Cristo p'ra mim!
Oh! Que tesouros infindos achei!
Cristo p'ra mim! Cristo p'ra mim!`,

`Queiram os outros o mundo p'ra si;
Queiram riquezas, delícias, aqui!
Eu buscarei, meu Jesus, sempre a Ti!
Cristo p'ra mim! Cristo p'ra mim!`,

`Quer na aflição, na doença ou na dor,
Cristo p'ra mim! Cristo p'ra mim!
Quer na saúde, na força ou vigor,
Cristo p'ra mim! Cristo p'ra mim!`,

`Sempre ao meu lado, p'ra me socorrer,
Com Seu amor, sim, e com Seu poder,
Em cada transe Ele quer me valer;
Cristo p'ra mim! Cristo p'ra mim!`,

`No dia amargo da perseguição,
Cristo p'ra mim! Cristo p'ra mim!
Nas duras provas e na tentação,
Cristo p'ra mim! Cristo p'ra mim!`,

`Ele o pecado e o mundo venceu,
Quando, por mim, no Calvário morreu,
E da vitória certeza me deu;
Cristo p'ra mim! Cristo p'ra mim!`,

`Quando no vale da morte eu entrar,
Cristo p'ra mim! Cristo p'ra mim!
Quando perante meu Deus me encontrar,
Cristo p'ra mim! Cristo p'ra mim!`,

`Só no Teu sangue confio, Senhor:
Só no Teu sempre imutável amor.
'Inda outra vez cantarei, Salvador:
Cristo p'ra mim! Cristo p'ra mim!`
    ]
  },

  32: {
    titulo: "Nas densas trevas ou na luz",
    musica: "H. C. 316",
    categoria: "Louvor",
    estrofes: [
`Nas densas trevas ou na luz,
Os Teus Tu guardas, ó Jesus,
Sob Tua protecção!
Cercados pelo Teu amor,
Oh! quão seguros, Salvador,
Os tens na Tua mão!`,

`Consumarás, em Teu amor,
O que começas, Salvador,
Em cada crente em Ti,
Livrando-o, pelo Teu poder,
Fazendo-o todo o mal vencer,
Na curta vida aqui.`,

`Eu nada tenho, nada sou;
Necessitado sempre estou
De Ti, meu Salvador.
Mas Tu és tudo, e tudo tens;
Inesgotáveis são Teus bens:
E Tu és meu, Senhor.`,

`Ó glorioso Salvador!
A Ti darei, sem fim, louvor;
Teu nome exaltarei.
Enquanto, grato, publicar
A Tua graça singular,
Ó meu bondoso Rei!`
    ]
  },

  33: {
    titulo: "Quão felizes são os homens",
    musica: "H. C. 259",
    categoria: "Louvor",
    estrofes: [
`Quão felizes são os homens
Que confiam sempre em Deus!
Quando o mal apanha os outros,
Cristo guarda bem os Seus.
Povo alegre, que viaja para os Céus.`,

`Se a galinha, sob as asas,
Pode os pintos abrigar,
Muito mais Jesus àquele
Que só n'Ele confiar.
Bem a salvo, e tranquilo pode estar!`,

`Seu cuidado é incessante,
Pelo filho Seu que crê;
Todo o mal que nos persiga,
Seu bondoso olhar prevê;
E descanso temos n'Ele pela fé.`
    ]
  },

  34: {
    titulo: "Um dia a lida",
    musica: "H. C. 308",
    categoria: "Louvor",
    estrofes: [
`Um dia a lida acabará,
E meu descanso gozarei;
Na glória, que Jesus me dá,
O Seu amor desfrutarei.
E face a face, vê-Lo-ei:
«Por graça salvo», cantarei.`,

`Um dia o corpo natural
Qual o do meu Senhor será
(Transformação celestial)
E dor não mais lugar terá.`,

`Quão rica tal consumação -
Com Ele estar, para O servir!
Que triunfante adoração
Espero dar-Lhe, no porvir!`
    ]
  },

  35: {
    titulo: "Vem, Senhor",
    musica: "S. e H. 350",
    categoria: "Louvor",
    estrofes: [
`Vem, Senhor, do bem a Fonte,
Vem, celeste Redentor,
Ajudar-me a entoar-Te
Dignos hinos de louvor;
Tu, Jesus, por mim morreste,
Quero só p'ra Ti viver;
Quero em todos os momentos,
Tua bênção receber.`,

`Era pobre, desgarrado,
Quando Cristo me buscou;
Para me salvar do inferno
O Seu sangue derramou;
Em Sua morte, tão penosa,
Paz, perdão e vida achei,
E com Ele, eternamente,
Sua glória fruirei.`,

`Da Tua graça, oh, meu Amado,
Sou contínuo devedor;
Mais e mais a Ti me atrai
Pelo Teu divino amor.
Sou ingrato, e bem conheço,
Peço, meu Senhor, perdão;
Tira-me do vil pecado,
Rege Tu meu coração.`
    ]
  },

  36: {
    titulo: "Corre como um rio",
    musica: "S. e H. 479",
    categoria: "Louvor",
    estrofes: [
`Corre, como um rio, a perfeita paz,
Com que Deus, ao crente, a alma satisfaz;
É perfeita, e cresce, meiga em seu poder,
Sempre mais profunda, inundando o ser.`,

`No bendito abrigo da divina mão,
Não há inimigo, não se vê traição.
Vento de cuidado, sombra de pesar,
Nunca a santa calma podem perturbar.`,

`São os nossos dias, quer de gozo ou dor,
Raios derramados pelo Sol de Amor.
Pondo a confiança plenamente n'Ele,
Nós O acharemos, sempre, Deus fiel.`
    ],
    coro: `No Senhor firmada, a alma crente traz
A completa bênção de descanso e paz.`,
    coroApos: 1
  },

  37: {
    titulo: "Jesus, agora bem o sei",
    musica: "H. C. 288",
    categoria: "Louvor",
    estrofes: [
`Jesus, agora bem o sei,
Quão grande é Teu amor,
Pois salvação em Ti ganhei;
Aceita meu louvor.`,

`És Tu, Jesus, meu Salvador,
Por Ti, já tenho paz;
Senhor, a Ti, louvor darei,
Pois tudo Tu me dás.`,

`Descanso nunca conheci;
Inútil sempre sou;
Mas Cristo Se lembrou de mim,
Por graça me chamou.`,

`Comigo, crentes, exaltai
O grande Salvador,
Pois tudo Cristo me supriu
A mim, um pecador.`,

`Louvor, louvor, a Ti darei,
Ó Cristo, meu Senhor,
Profeta, Sacerdote, Rei,
Do mundo o Salvador!`
    ]
  },

  38: {
    titulo: "Avançai, avançai!",
    musica: "H. C. 372",
    categoria: "Louvor",
    estrofes: [
`Avançai! avançai! derramai vossa luz,
Sobre os povos da terra que não têm Jesus,
Ide, pois, diz o Mestre; oh! quem é que irá,
Guardando o mandato que Cristo nos dá?`,

`Avançai! avançai! com a Bíblia na mão,
Proclamai às nações que em Jesus há perdão.
Encarai os perigos, confiando em Jesus;
Se sofrermos aqui, reinaremos em luz.`,

`Vinde, crentes, lutai: nos trabalhos entrai;
Avançai, sem temor, avançai!
Avançai! avançai! a pregar aos milhões
Que perecem nas trevas - e são legiões!`,

`Foi por eles, também, que Jesus padeceu;
Que na terra pobreza e insultos sofreu.
Proclamai redenção; no Senhor há perdão!
Avançai, com amor, avançai!`
    ],
    coro: `Confiai no Senhor; não tenhais mais temor;
Avançai, com Jesus, avançai!`,
    coroApos: 1
  },

  39: {
    titulo: "Cristo, bom Mestre",
    musica: "H. C. 203",
    categoria: "Louvor",
    estrofes: [
`Cristo, bom Mestre, eis meu querer:
Tua vontade sempre fazer.
Faze-me firme, p'ra resistir
Às tentações que possam surgir.`,

`Cristo, bom Mestre, eis meu querer:
Mais santidade na vida ter.
Faze-me firme, ó Cristo, meu Deus,
P'ra não deixar a senda dos Céus.`,

`Cristo, bom Mestre, eis meu querer:
Todas as minhas faltas vencer.
Faze-me firme para lutar,
Para a vitória sempre ganhar.`
    ]
  },

  40: {
    titulo: "Muitos falam dos perigos",
    musica: "H. C. 323",
    categoria: "Louvor",
    estrofes: [
`Muitos falam dos perigos
Do caminho em que estou,
Mas não vêem a luz que brilha,
Ao redor por onde eu vou.
Meu Jesus me guia os passos,
E já veio em mim morar;
Neste mundo perigoso
Só por mim, não posso andar.`,

`Falam mais de desenganos
E de dura provação;
Mas Jesus me ampara sempre,
E me dá consolação.
Sei que meu amor é fraco,
Há perigos de eu pecar;
Mas, com Seu divino auxílio,
Hei-de sempre triunfar.`
    ]
  },

  41: {
    titulo: "Que segurança",
    musica: "S. e H. 487",
    categoria: "Louvor",
    estrofes: [
`Que segurança, Jesus é meu!
Tenho ante-gozo da glória do Céu!
Com Cristo herdeiro, Deus me comprou,
D'Ele nascido, o sangue lavou.`,

`Inteiramente me submeti;
Perfeito gozo e transporte senti;
Anjos, descendo, trazem dos Céus
Ecos da graça, mercê de Deus.`,

`Sempre submisso, só reina o amor,
Eu 'stou contente no meu Salvador;
Esperançoso, vivo na luz,
Oh! que bondade e amor tem Jesus!`
    ],
    coro: `Conto esta história, cantando assim,
Ao Salvador louvando, sem fim.`,
    coroApos: 1
  },

  42: {
    titulo: "O Senhor é meu Bom Pastor",
    musica: "G. B. 414",
    categoria: "Louvor",
    estrofes: [
`O Senhor é meu bom Pastor,
Nada me faltará;
Em campos bons, deitar-me faz,
Há brandas águas lá.`,

`O Senhor nova graça dá
Ao débil coração,
Fazendo os tardos pés andar,
Conforme a rectidão.`,

`E quando pelas trevas, já,
Da morte, caminhar,
Não temerei; Tu perto estás
Para me consolar.`,

`Por dó, Senhor, e compaixão,
Sempre me seguirás;
E para sempre, morarei,
Onde Tu morarás.`
    ]
  },

  43: {
    titulo: "Não sou capaz",
    musica: "H. C. 327",
    categoria: "Louvor",
    estrofes: [
`Não sou capaz de compreender
O que meu Deus propõe fazer:
Mas sei que todo o Seu poder,
Em Cristo, me protege.`,

`Eu creio que Ele me buscou,
Que foi por mim que ali penou,
Que perdoado n'Ele estou -
Meu Salvador bendito!`,

`Parece estranho que Jesus
Deixasse o resplendor da luz,
E aqui morresse sobre a cruz
Mas quis do mal salvar-me!`,

`Que, satisfeito, veja em mim
(Outrora pecador ruim),
Cumprido, mesmo até ao fim,
O empenho da Sua alma,`,

`Com alegria, O louvarei,
Porque, deveras (bem o sei),
Quem vive, para ser meu Rei,
Morreu, meu Substituto!`
    ]
  },

  44: {
    titulo: "Avante! avante!",
    musica: "H. C. 211",
    categoria: "Louvor",
    estrofes: [
`Avante, Avante, ó crentes,
Soldados de Jesus!
Erguei Seu estandarte,
Lutai por Sua cruz!
Contra hostes inimigas,
Ante essas multidões,
O Comandante excelso
Dirige os batalhões.`,

`Avante! Avante! ó crentes,
Por Cristo pelejai!
Vesti Sua armadura;
Em Seu poder marchai!
No posto sempre achados,
Velando em oração,
Por meio de perigos,
Seguindo o Capitão!`,

`Avante! Avante! ó crentes,
Com passo triunfal!
Hoje há combate horrendo
Mui cedo a paz final!
Então, eternamente.
Bendito o vencedor,
Por Deus vitoriado.
Com Cristo, o Salvador!`
    ]
  },

  45: {
    titulo: "Temos pátria na terra",
    musica: "H. C. 274",
    categoria: "Louvor",
    estrofes: [
`Temos pátria na terra da luz,
Conhecida por nós pela fé,
Onde reina, na glória, Jesus,
Que no trono divino Se vê.
No bendito porvir,
Com Jesus estaremos ali!`,

`Temos Pai nessa pátria também -
O glorioso e santíssimo Deus:
É o mesmo que teve por bem
Dar-nos parte Consigo nos Céus.
No celeste porvir,
Com o Pai, moraremos ali!`,

`De tal sorte esse Pai nos amou,
Quando pródigos tristes nos viu,
Que nem mesmo a Seu Filho poupou,
P'ra livrar-nos do inferno sombrio!
No glorioso porvir,
Lhe daremos louvores ali!`
    ]
  },

  46: {
    titulo: "Rochedo forte é meu Senhor",
    musica: "H. C. 265",
    categoria: "Louvor",
    estrofes: [
`Rochedo forte é meu Senhor
Refúgio na tribulação!
Constante e firme Amparador
Refúgio na tribulação!`,

`Oh, Cristo é nosso Abrigo no temporal,
No temporal, no temporal!
Oh, Cristo é nosso Abrigo no temporal!
Refúgio na tribulação!`,

`Lugar de sombra no verão
Descanso na tribulação;
Vigia fiel na escuridão
Descanso na tribulação!`,

`Piloto bom, no bravo mar -
Consolo na tribulação:
Ancoradouro singular -
Consolo na tribulação!`,

`Jesus é nosso Benfeitor
Auxílio na tribulação;
Presente e eterno Salvador
Auxílio na tribulação!`
    ]
  },

  47: {
    titulo: "Firme nas promessas",
    musica: "H. C. 326",
    categoria: "Louvor",
    estrofes: [
`Firme nas promessas do meu Salvador,
Confiado sempre no Seu grande amor,
Cantarei alegremente o Seu louvor,
Firme nas promessas de Jesus.`,

`Firme... Firme...
Firme nas promessas de Jesus, o Cristo!
Firme... Firme...
Sim, firme nas promessas do Senhor.`,

`Firme nas promessas, hei-de resistir
Às maiores provações que possam vir!
Quero resolutamente prosseguir,
Firme nas promessas de Jesus.`,

`Firme no valor do sangue carmesim,
Firme na palavra que Deus é por mim,
Bem seguro n'Ele até da vida o fim,
Firme nas promessas de Jesus.`,

`Firme nas promessas - no celeste lar,
Em maior medida espero desfrutar,
No porvir eterno, graça singular,
Firme nas promessas de Jesus.`
    ]
  },

  48: {
    titulo: "Mestre, o mar se revolta",
    musica: "S. e H. 568",
    categoria: "Louvor",
    estrofes: [
`Mestre, o mar se revolta,
As ondas nos dão pavor;
O céu se reveste de trevas,
Não temos um salvador!
Não se Te dá que morramos?
Podes assim dormir,
Se a cada momento nos vemos
Já prestes a submergir?`,

`As ondas atendem ao Meu mandar, sossegai!
Seja o encapelado mar,
A ira dos homens, o génio do mal;
Tais águas não podem a nau tragar
Que leva o Mestre do céu e mar;
Pois todos ouvem o Meu mandar;
Sossegai! Sossegai!
Convosco estou para vos salvar; sossegai!`,

`Mestre, tão grande tristeza
Me quer hoje consumir;
E a dor que perturba minha alma
Te implora: Vem me acudir!
De ondas do mal que me encobrem,
Quem me fará sair?
Eu pereço, pereço, ó Mestre;
Te rogo, vem me acudir!`,

`Mestre, chegou a bonança;
Em paz vejo o céu e o mar;
O meu coração goza calma,
Que não poderá findar.
Fica comigo, ó Mestre,
Dono da terra e céu,
E, assim, chegarei bem seguro,
Ao porto, destino meu.`
    ]
  },

  49: {
    titulo: "Quão bondoso Amigo",
    musica: "S. e H. 365",
    categoria: "Louvor",
    estrofes: [
`Quão bondoso Amigo é Cristo!
Carregou co'a nossa dor,
E nos manda que levemos
Os cuidados ao Senhor.
Falta ao coração dorido,
Gozo, paz, consolação?
Isso é porque não levamos
Tudo a Deus, em oração.`,

`Tu 'stás fraco e carregado
De cuidados e temor?
A Jesus, refúgio eterno,
Vai, com fé, teu mal expor.
Teus amigos te desprezam?
Conta-Lhe isso em oração,
E, com Seu amor tão terno,
Paz terás no coração.`,

`Cristo é verdadeiro Amigo;
Disto prova nos mostrou,
Quando, p'ra levar consigo
Ao culpado, encarnou.
Derramou Seu sangue puro,
Nossa mancha p'ra lavar;
Gozo, em vida e no futuro,
N'Ele podemos alcançar.`
    ]
  },

  50: {
    titulo: "Enquanto, ó Salvador",
    musica: "H. C. 353",
    categoria: "Louvor",
    estrofes: [
`Enquanto, ó Salvador, Teu livro eu ler,
Meus olhos vem abrir, Te quero ver.
Da mera letra além, a Ti, Senhor,
Eu busco a Ti, Jesus, meu Redentor.`,

`À beira-mar, Jesus, partiste o pão,
Satisfazendo ali a multidão.
Da vida o pão és Tu; vem, pois, assim,
Satisfazer, Senhor, a mim! a mim!`,

`Libertadoras são as Tuas leis,
Eternamente sãs e bem fiéis!
De toda a escravidão, vem me livrar,
E na verdade, ó Deus, meus pés guiar!`,

`Assim, p'ra Te servir, livre serei;
Fazer o que Te apraz desejarei.
Tudo serás, então, p'ra mim, Senhor,
E deleitar-me-ei no Teu amor!`
    ]
  },

  51: {
    titulo: "O Salvador me quis buscar",
    musica: "H. C. 42",
    categoria: "Louvor",
    estrofes: [
`O Salvador me quis buscar,
Do meu pecado me salvar;
Por Sua graça singular
Jesus me levantou.`,

`Da perdição me levantou;
Por Sua mão, me levantou;
Com santo amor, meu Salvador,
Da perdição, me levantou.`,

`Ferido por pecado meu,
P'ra me salvar, Jesus morreu.
Por Ele salvo, já sou eu;
Jesus me levantou.`,

`Por Ele sempre viverei;
Pertenço, agora, à Sua grei.
Com alegria, O louvarei,
Porque me levantou.`
    ]
  },

  52: {
    titulo: "Quando já livre dos p'rigos",
    musica: "S. H. 527",
    categoria: "Louvor",
    estrofes: [
`Quando já livre dos p'rigos do mar,
Enfim à praia dourada eu chegar,
Só ver de perto esse Deus sem par
Será a glória das glórias p'ra mim.`,

`Será, p'ra mim, glória sem fim.
Ver o Senhor, assim como Ele é,
Será a glória das glórias p'ra mim.`,

`Quando, por Sua concessão real,
Eu der entrada no lar eternal,
Um só olhar desse Amigo leal
Será a glória das glórias p'ra mim.`,

`Entes queridos lá encontrarei;
Prazer infindo ali gozarei;
Mas um só meigo sorriso do Rei
Será a glória das glórias p'ra mim.`
    ]
  },

  53: {
    titulo: "Chuvas de benção",
    musica: "H. C. 350",
    categoria: "Louvor",
    estrofes: [
`Chuvas de bênção teremos -
É a promessa de Deus;
Tempos benditos veremos,
Chuvas de bênção dos Céus.`,

`Chuvas de bênção!
Chuvas de bênção dos céus,
Gotas benditas já temos;
Chuvas rogamos a Deus.`,

`Chuvas de bênção teremos -
Vida, paz, gozo e perdão:
Os pecadores indignos
Graça dos Céus obterão.`,

`Chuvas de bênção teremos;
Manda-no-las, ó Senhor!
Dá-nos agora o bom fruto
Desta palavra de amor.`,

`Chuvas de bênção teremos -
Chuvas mandadas dos Céus;
Bênção a todos os crentes -
Bênção do nosso bom Deus.`
    ]
  },

  54: {
    titulo: "Camaradas! a divisa",
    musica: "S. H. 134",
    categoria: "Louvor",
    estrofes: [
`Camaradas, a divisa
Mostra-se nos céus!
A vitória já se avista!
Quem socorre é Deus!`,

`«Guarda o forte! em breve Eu venho!»
Clama o Salvador!
Respondamos: «Venceremos,
Pelo Teu favor!»`,

`Tropas infernais, rugindo,
Metem-nos horror;
Os heróis desfalecem;
Não há mais vigor.`,

`Nas batalhas, poderoso,
Vem o General,
Com bandeira flutuando,
Sempre triunfal!`,

`Dura e triste é a peleja!
Perto a salvação!
Viva! viva! Camaradas,
Eis o Campeão!`
    ]
  },

  55: {
    titulo: "Ó amante divinal",
    musica: "H. C. 381",
    categoria: "Louvor",
    estrofes: [
`Ó Amante Divinal,
Quero para Ti voar!
E fugir do temporal,
Do tumultuoso mar!`,

`Que refúgio descobri
Em Teu doce coração!
Acho, ó Cristo, agora, em Ti,
Bom abrigo e salvação.`,

`Outro abrigo, eu sei, não há,
Meu amparo, meu prazer!
Triste e só, não deixará
Teu amor, meu pobre ser.`,

`Nessa Tua protecção,
Toda a confiança pus;
Venha a Tua perfeição
Adornar-me, meu Jesus.`,

`Quanto posso carecer
Acho em Ti, e muito mais;
Quando caio, vens me erguer;
Mudas em sorriso os ais.`,

`Em mim mesmo nada sou,
Mas Teu Nome santo é;
Em pecado me encontrou
Teu amor - e deu-me a fé.`,

`Essa graça, à qual eu vim,
Meus pecados entregar,
Venha em jorros sobre mim,
A pureza conservar!`,

`Venho a vida em Ti beber,
Ó Nascente divinal;
Tu, em mim, farás nascer
Uma fonte perenal.`
    ]
  },

  56: {
    titulo: "Um só rebanho",
    musica: "H. C. 580",
    categoria: "Louvor",
    estrofes: [
`Um só rebanho, - um só Pastor!
Uma só fé, em um só Salvador!
É Teu amor que nos une aqui,
E, num só Espírito, adoramos-Te a Ti.`,

`Um só rebanho, - um só Pastor!
Só nos gloriamos na Tua cruz!
Fruto, ó Senhor, desse Teu grande amor.
Louvado sejas, bendito Jesus!`,

`Um só rebanho, - um só Pastor!
Ó Cristo, és digno de nosso louvor;
Tu és o íman que nos atrai.
É só por Ti que adoramos ao Pai!`,

`Um só rebanho, - um só Pastor!
Eis-nos esp'rando por Ti, ó Senhor!
É face a face que vamos ver
Quem nos amou e, por nós, quis morrer!`
    ]
  },

  57: {
    titulo: "Meu pecado resgatado",
    musica: "H. C. 307",
    categoria: "Louvor",
    estrofes: [
`Meu pecado resgatado
Foi, na cruz, por Teu amor,
E da morte - triste sorte -
Me livraste Tu, Senhor.`,

`Vem! inflama, viva chama,
Em meu peito, Bem sem fim!
Eu Te adoro, e Te imploro,
Ó Jesus, habita em mim!`,

`Se hesitante, vacilante,
Ouço a voz do tentador,
Tu me guias, me auxilias,
E me tornas vencedor.`,

`Redimida, só tem vida
A minh'alma, em Teu amor!
Com apreço, reconheço
Quanto devo a Ti, Senhor.`
    ]
  },

  58: {
    titulo: "Glória, nos Céus, a Deus",
    musica: "H. C. 527",
    categoria: "Louvor",
    estrofes: [
`Glória, nos Céus, a Deus;
Paz sobre a terra, aos Seus,
Haja afinal.
Breve isto tem de ser,
Quando Jesus descer, e, com real poder,
Vencer o mal.`,

`Nos manifesta a cruz,
Graça, verdade e luz
Do Redentor.
Ele, por nós, sofreu;
Por nós a vida deu, e nosso copo encheu
De rico amor.`,

`Quão grande tal amor!
Quem sabe seu valor?
Vasta afeição! -
Deus é seu manancial!
A morte, sem igual, traz gozo perenal
Ao coração.`,

`Por esse amor, aqui
Queremos dar-Te a Ti
Culto, Senhor. -
Ao nosso Pai, também,
Que tanto amor nos tem, por este terno bem
Damos louvor.`
    ]
  },

  59: {
    titulo: "Ouçam a voz do Bom Pastor",
    musica: "H. C. 409",
    categoria: "Louvor",
    estrofes: [
`Ouçam a voz do Bom Pastor,
Que, no deserto, com amor,
Busca as ovelhas, que, no mal,
Andam bem longe do curral.`,

`Com amor, com ardor,
Vos convida agora o Bom Pastor;
Com amor, com ardor,
Nós chamamo-vos a Cristo.`,

`Quem, ao Pastor, quer ajudar
Essas ovelhas a buscar?
Quem quer guiá-las ao redil,
Salvas do inimigo hostil?`,

`Outras ovelhas 'inda estão,
Longe de Deus, sem salvação;
Nunca o Pastor deseja ver
Qualquer ovelha se perder.`
    ]
  },

  60: {
    titulo: "Vem Espírito Divino",
    musica: "S. e H. 139",
    categoria: "Louvor",
    estrofes: [
`Vem! Espírito divino,
Grande Ensinador!
Vem! descobre às nossas almas
Cristo, o Salvador.`,

`Mestre! Mestre!
Ouve com fervor!
Em poder e graça insigne,
Obre o Teu amor.`,

`Vem! demole os alicerces
Da enganosa paz,
Aos errados, concedendo
Salvação veraz!`,

`Vem! reveste a Tua igreja
De energia e luz!
Vem! atrai os desviados
Ao Senhor Jesus.`,

`Maravilhas soberanas
Outros povos vêem;
Oh! derrama a mesma bênção
Sobre nós também.`
    ]
  },

  61: {
    titulo: "Pelo amor do Deus bendito",
    musica: "S. e H. 594",
    categoria: "Louvor",
    estrofes: [
`Pelo amor de Deus bendito,
Vai tudo bem!
Seu amor é infinito;
Tudo está bem!
Esse amor nos tem provado,
Em Seu Filho muito amado,
Que, por nós, foi imolado,
Sim, sim, está bem!`,

`Cristo agora o ceptro empunha;
Vai tudo bem!
Quem morreu é quem governa;
Tudo está bem!
Seu amor é imutável,
Seu poder inabalável,
Seu cuidado é incansável,
Sim, sim, está bem!`,

`Quer na vida, quer na morte,
Vai tudo bem!
Quão feliz é nossa sorte,
Tudo está bem!
Pelo sangue resgatados
E do mundo separados,
Sempre por Jesus guardados,
Sim, sim, está bem!`
    ]
  },

  62: {
    titulo: "Eu tenho de andar",
    musica: "H. C. 369",
    categoria: "Louvor",
    estrofes: [
`Eu tenho de andar neste mundo
Qual barca, vogando no mar,
Mas guardo o segredo profundo,
P'ra quem não quiser naufragar.`,

`Cristo é Piloto, p'ra nos guiar,
Da vida a barca, 'té no céu entrar!`,

`A bússola que me dirige -
A santa Palavra de Deus -
Desvios e faltas corrige,
E sempre me aponta p'ra os Céus.`,

`O mar tormentoso da vida
Pretende minh'alma perder;
Mas sempre, por Cristo mantida,
Minh'alma bonança há-de ter.`,

`Assim, eu não temo naufrágio,
Nem outro perigo do mar.
De Deus recebi o presságio:
Com Cristo no Céu hei-de entrar.`
    ]
  },

  63: {
    titulo: "Em Jesus confiar",
    musica: "S. e H. 564",
    categoria: "Louvor",
    estrofes: [
`Em Jesus confiar, Sua lei observar,
Oh, que gozo, que bênção, que paz!
Satisfeito guardar tudo quanto ordenar,
Alegria perene nos traz.`,

`Crer e observar tudo quanto ordenar;
O fiel obedece ao que Cristo mandar.`,

`O inimigo falaz, a calúnia mordaz,
Cristo pode desprestigiar;
Nem tristeza, nem dor, nem intriga maior,
Pode o crente fiel abalar.`,

`Que delícia d'amor! comunhão com o Senhor,
Tem o crente zeloso e leal;
O Seu rosto mirar, Seus segredos privar,
Seu consolo constante, e real.`,

`Resolutos, Senhor, e com zelo e ardor,
Os Teus passos queremos seguir:
Teus preceitos guardar, o Teu nome honrar,
Tua vontade, com gosto, cumprir.`
    ]
  },

  64: {
    titulo: "Um pendão real",
    musica: "H. C. 289",
    categoria: "Louvor",
    estrofes: [
`Um pendão real vos deu Jesus, o Rei,
A vós, soldados Seus;
Corajosos, pois, de tudo o defendei,
Marchando para os céus.`,

`Com valor! Sem temor!
Por Cristo, prontos a sofrer!
Bem alto, erguei o Seu pendão,
Firmes, sempre, até morrer!`,

`Eis formados esses negros batalhões
Do grande usurpador;
Declarai-vos, hoje bravos campeões;
Avante, sem temor!`,

`Quem tiver receio no seu coração,
E fraco se mostrar,
Não receberá o eterno galardão
Que Cristo tem p'ra dar.`,

`Pois sejamos todos a Jesus leais,
E a Seu real pendão;
Os que, na batalha, sempre são fiéis,
Com Ele reinarão.`
    ]
  },

  65: {
    titulo: "Fonte de amor perene",
    musica: "S. e H. 486",
    categoria: "Louvor",
    estrofes: [
`Fonte de amor perene, manancial de luz!
Água da vida corre do trono de Jesus.`,

`Calmo rio, belo rio!
Quero estar, também,
Onde as águas sempre correm,
Desse rio além.`,

`Muitos de nós já foram cantar essa harmonia,
Que as lindas harpas tocam, com santa melodia.`,

`Santo rio! Junto ao rio,
Vou cantar, também,
Onde as vozes nunca cessam,
Na Jerusalém.`,

`Límpida fonte corre, brilhante corre a flux;
Quem fez aquela alvura? O sangue de Jesus.`,

`Corre rio, calmo corre!
Corra assim a paz,
Em minha alma para sempre;
Corra mais e mais.`
    ]
  },

  66: {
    titulo: "Leva tu contigo o Nome",
    musica: "H. C. 98",
    categoria: "Louvor",
    estrofes: [
`Leva tu contigo o Nome
De Jesus, o Salvador;
Este Nome dá conforto
Sempre, seja onde for.`,

`Nome bom! Doce à fé!
A esperança do porvir!`,

`Leva sempre o santo Nome,
Para bem te defender;
Ele é arma ao teu alcance
Quando o mal te aparecer.`,

`Oh, que Nome precioso!
Gozo traz ao coração:
Sendo por Jesus aceito,
Tu possuís Seu perdão.`,

`Nome santo e adorável
Tem Jesus, o Amado teu;
Rei dos reis, Senhor eterno,
Tu O aclamarás no Céu!`
    ]
  },

  67: {
    titulo: "Peregrinando por sobre",
    musica: "S. e H. 582",
    categoria: "Louvor",
    estrofes: [
`Peregrinando por sobre os montes,
Dentro dos vales, sempre na luz!
Cristo promete nunca deixar-me;
"Eis-me convosco", disse Jesus.`,

`Brilho celeste! Brilho celeste!
Enche a minha alma glória do Céu!
Aleluia! Sigo, cantando,
Dando louvores; Cristo é meu!`,

`Sombras à roda, sombras em cima,
O Salvador não hão-de ocultar;
Ele é a luz que nunca se apaga,
Junto ao Seu lado sempre hei-de andar.`,

`A luz bendita me vai cercando;
Passos avante para a mansão!
Mais e mais perto, ao Mestre seguindo,
Dando louvores p'la salvação.`
    ]
  },

  68: {
    titulo: "Senhor, meu Deus, quando",
    musica: "H. C. 467",
    categoria: "Louvor",
    estrofes: [
`Senhor meu Deus, ao contemplar o mundo
Onde se vê em tudo a Tua mão,
Ao ver o mar e o céu azul profundo
De alto louvor se enche meu coração.`,

`Vendo as estrelas, brilhar no firmamento,
Sentindo a noite descer serenamente,
Escutando ao longe o murmurar do vento,
Vejo meu Deus, como és omnipotente.`,

`Ao contemplar meu Deus, Teu filho amado,
Crucificado por mim, um pecador,
Sim, ao olhar, Seu sangue derramado,
Eu vejo mais, eu vejo o Teu amor.`,

`Quando medito quão breve está o dia
Em que Jesus do Céu há-de voltar,
Vejo que a guerra, a morte e a agonia
A um reino eterno de luz darão lugar.`
    ],
    coro: `Então minh'alma canta a Ti Senhor,
Quão grande és Tu, quão grande és Tu,
Então minh'alma canta a Ti Senhor
Quão grande e poderoso és.`,
    coroApos: 1
  },

  69: {
    titulo: "Vamos nós trabalhar",
    musica: "H. C. 291",
    categoria: "Louvor",
    estrofes: [
`Vamos nós trabalhar - somos servos de Deus -
E servir nosso Mestre, a caminho dos céus;
Com o Seu bom conselho, o vigor renovar,
E fazer, diligentes, o que Ele ordenar.`,

`No labor, com fervor, a servir a Jesus!
Com esp'rança e fé e com oração,
Até que volte o Salvador.`,

`Vamos nós trabalhar, e os famintos fartar;
Para a fonte, os sedentos, com pressa levar.
Só na cruz do Senhor nossa glória será,
Pois Jesus, salvação, pela graça nos dá!`,

`Vamos nós trabalhar, ajudados por Deus:
Que coroa real nos dará, lá nos Céus;
A mansão dos fiéis sempre nossa será,
Pois Jesus, salvação, pela graça nos dá!`
    ]
  },

  70: {
    titulo: "Redentor omnipotente",
    musica: "H. C. 263",
    categoria: "Louvor",
    estrofes: [
`Redentor omnipotente,
Poderoso Salvador,
Advogado omnisciente
É Jesus, meu bom Senhor!`,

`Ó Amante da minh'alma,
Tu és tudo para mim!
Tudo quanto aqui careço,
Acho, ó Cristo, sempre em Ti.`,

`Água viva, Pão da vida,
Doce sombra no calor,
Que ao descanso nos convida,
É Jesus, meu Salvador!`,

`O Cordeiro imaculado,
Que Seu sangue derramou
(Meus pecados expiando),
E minh'alma resgatou!`
    ]
  },

  71: {
    titulo: "Eu desejo ouvir",
    musica: "H. C. 71",
    categoria: "Louvor",
    estrofes: [
`Eu desejo ouvir de Cristo e Seu amor,
Como quis do mal salvar o pecador,
Como veio aqui viver, como veio aqui morrer:
Oh, desejo ouvir de Cristo e Seu amor!`,

`É só Jesus que salva ao pecador,
Que dá-lhe paz e luz, que tira seu temor;
É só Jesus o mesmo que morreu,
Que tira as nossas culpas e nos conduz ao Céu.`,

`Eu desejo ouvir de Cristo, como andou,
Neste mundo de perigos em que estou,
Como fez a todos bem, e falou do mundo além,
E de como do inimigo triunfou.`,

`E desejo ouvir de Cristo sobre a cruz,
Pelo sangue que verteu, salvo para Deus sou eu;
Pois eu vejo ali ser Deus amor e luz;
Sim, Jesus, p'ra Deus, sem mancha, me conduz.`,

`Salvador! a Ti já presto adoração,
Sempre a Ti, a Quem eu devo o meu perdão.
Digno és Tu de receber honras, glórias, e poder,
Tu que nos trouxeste eterna salvação!`
    ]
  },

  72: {
    titulo: "Deus presente está",
    musica: "S. e H. 248-24",
    categoria: "Louvor",
    estrofes: [
`Deus presente está connosco,
Pronto todos a salvar;
Sobre as almas sequiosas
Quer Sua bênção derramar.`,

`Manda, oh, manda as ricas chuvas
Da tua bênção, Salvador!
Imploramos! Esperamos!
Vivifica-nos, Senhor!`,

`Eis a Ti, Senhor, erguemos
Nossos pobres corações;
Na Tua grande e rica graça,
Ouve as nossas petições!`,

`Torna a nossa fé mais viva,
Mais ardente o nosso amor;
Enche-nos de santo zelo,
De coragem e fervor!`
    ]
  },

  73: {
    titulo: "A Divinal mensagem",
    musica: "H. C. 1",
    categoria: "Louvor",
    estrofes: [
`A divinal mensagem
Avisa ao pecador,
Que Deus amou o mundo -
E deu-lhe um Salvador;
E quem em Jesus Cristo crer,
Eterna bênção há de ter.`,

`Pecado traz a morte -
Assim Deus declarou;
E o homem sem desculpa,
Perante Deus ficou.
Mas quem em Jesus Cristo crer,
Eterna bênção há de ter.`,

`O Pai mandou Seu Filho,
P'ra vida nos trazer,
Mas Ele não podia
Dar a vida, sem morrer.
Agora, quem em Cristo crer
Eterna bênção há de ter.`,

`Não veio Cristo ao mundo
A fim de o condenar,
Mas quis, por Sua morte,
Aos homens resgatar;
E quem em Jesus Cristo crer
Eterna bênção há-de ter.`
    ]
  },

  74: {
    titulo: "Cristo Jesus veio",
    musica: "H. C. 13",
    categoria: "Louvor",
    estrofes: [
`Cristo Jesus veio para morrer,
Do meu pecado o castigo sofrer;
Graça divina na cruz posso ver!
Veio por mim - por mim!`,

`Sim, meu perigo, de longe previu;
Minha desgraça e miséria sentiu;
Para salvar-me, em morrer consentiu;
Mesmo por mim - por mim!`,

`Vasto o deserto que Cristo trilhou
Quando, incansável, a mim procurou.
Grande Seu júbilo, quando encontrou
Mesmo a mim - a mim!`,

`Cedo, no Céu, Sua glória verei;
De Seu amor eternal, gozarei.
Em sua casa, também cantarei;
Veio por mim - por mim!`
    ]
  },

  75: {
    titulo: "Conheceis agora o divinal",
    musica: "H. C. 21",
    categoria: "Louvor",
    estrofes: [
`Conheceis agora o divinal poder
Desse sangue, que Cristo verteu?
Confiaste n'Ele para receber
Sua graça e perdão lá do Céu?`,

`Conheceis... o valor...
De Jesus, que morreu sobre a cruz?
Confiais no sangue desse Salvador
E viveis agora em Sua luz?`,

`Desejais, com Ele, todo o dia andar -
Com Jesus, que por vós padeceu?
E quereis no Seu amparo descansar,
No valor da promessa que deu?`,

`Em Jesus voltando logo, com poder,
Para ser, sobre o mundo, seu Rei,
Ouvireis a Sua terna voz dizer:
"Vinde, o reino dos Céus recebei"?`
    ]
  },

  76: {
    titulo: "O Som do Evangelho",
    musica: "H. C. 50",
    categoria: "Louvor",
    estrofes: [
`O som do Evangelho
Já se fez ouvir aqui;
Boas novas, bem alegres,
Elas são p'ra mim e ti.`,

`Assim Deus nos amou,
Aos homens pecadores,
Que do Céu Seu Filho deu-nos,
P'ra sofrer as nossas dores.`,

`Santa paz! e perdão!
É o eco lá dos céus!
Santa paz! e perdão!
Bendito o nosso Deus!`,

`A voz do Evangelho -
Hoje dá-nos a saber
Que fartura há para todos:
Para quem, com fé, comer.`,

`"O Pão da vida sou;
Satisfeito ficarás;
Dos pecados a tua alma
Lavarei, e paz terás."`,

`A voz do Evangelho -
Ora vem nos avisar
Do perigo grande e grave,
Para quem o desprezar.`,

`Salvai-vos desde já;
Não vos demoreis aí;
Não vireis p'ra trás os olhos -
O perigo jaz ali.`
    ]
  },

  77: {
    titulo: "Cristo te chama, chama",
    musica: "H. C. 14",
    categoria: "Louvor",
    estrofes: [
`Cristo te chama, chama, chama!
Ouve o convite, vem, pecador!
Ele te salva, salva, salva;
Sem demorar, vem ao teu Redentor.`,

`Cristo, te salva! Cristo te salva!
Já, sem demora, vem, vem, pecador!`,

`Vem tu agora; dize, confiado,
"Por mim morreste Tu, meu Senhor!"
'Inda te espera, espera, espera -
Tão compassivo é Cristo, o Senhor!`,

`É Cristo mesmo, mesmo, mesmo,
Quem te convida, com tão grande amor.
Com amor grande, grande, grande,
Ao mundo veio teu Salvador.`,

`Vem tu a Cristo, Cristo, Cristo;
Há salvação para ti pecador.`
    ]
  },

  78: {
    titulo: "Rocha eternal meu Jesus",
    musica: "S. e H. 274",
    categoria: "Louvor",
    estrofes: [
`Rocha eterna! meu Jesus!
Como posso me salvar?
Só por obras, Tua luz
Nunca poderei ganhar;
Pois se me fiar na lei,
No inferno penarei.`,

`Rocha eterna! eis-me aqui!
Vil, perdido e infiel!
Para me nutrir de Ti
Padeceste a dor cruel!
Água viva anseio ter;
A Ti sempre vou beber.`,

`Rocha eterna, divinal!
Quero-me abrigar em Ti.
Por Teu sangue tão real,
Que verteste já por mim,
Dá-me, oh! dá-me a salvação,
Faze-me puro o coração.`,

`Rocha eterna! Deus de amor!
Nada trago nestas mãos,
Só abraço-Te, Senhor!
E desprezo os meios vãos.
Sempre em Ti esperarei,
E jamais perecerei.`
    ]
  },

  79: {
    titulo: "Como foi que me salvei?",
    musica: "H. C. 16",
    categoria: "Louvor",
    estrofes: [
`Como foi que me salvei?
Pelo precioso sangue.
Como paz com Deus achei?
Sempre pelo mesmo sangue.`,

`Oh, fonte sem igual,
Que lava nosso mal!
Paz e perdão real,
Vemos nesse mesmo sangue.`,

`Cristo fez a redenção,
Pelo precioso sangue;
Podes alcançar perdão,
'Inda pelo mesmo sangue.`,

`Em Jesus há salvação
Pelo precioso sangue;
Paz e santificação,
'Inda pelo mesmo sangue.`
    ]
  },

  80: {
    titulo: "Bendito seja o Cordeiro",
    musica: "S. e H. 605",
    categoria: "Louvor",
    estrofes: [
`Bendito seja o Cordeiro,
Que, na cruz, por nós padeceu!
Bendito seja o Seu sangue,
Que por nós, ali Ele verteu!
Eis nesse sangue lavados,
Com roupas que tão alvas são,
Os pecadores remidos,
Que perante seu Deus já estão!`,

`Alvo mais que a neve!
Sim, nesse sangue lavado,
Mais alvo que a neve serei!`,

`Quão espinhosa essa c'roa
Que Jesus, por nós, suportou!
Oh! quão profundas as chagas
Que nos provam quanto Ele amou.
Eis, nessas chagas, pureza,
Para o maior pecador!
Pois que, mais alvos que a neve,
O Teu sangue nos torna, Senhor.`,

`Se nós a Ti confessarmos,
E seguirmos na Tua luz,
Tu não somente perdoas,
Purificas também, oh Jesus!
Sim, e de todo o pecado!
(Que maravilha de amor.)
Pois que, mais alvos que a neve,
O Teu sangue nos torna, Senhor.`
    ]
  },

  81: {
    titulo: "Oh! quão cego eu andei",
    musica: "H. C. 46",
    categoria: "Louvor",
    estrofes: [
`Oh! quão cego eu andei - e perdido vaguei
Longe, longe do meu Salvador!
Mas da glória desceu, e Seu sangue verteu,
P'ra salvar a um tão pobre pecador.`,

`Foi na cruz, foi na cruz, onde um dia eu vi
Meu pecado castigado em Jesus;
Foi ali, pela fé, que meus olhos abri,
E me alegro desde então, na Sua luz.`,

`Eu ouvia falar dessa graça sem par,
Que do Céu trouxe nosso Jesus;
Mas eu surdo me fiz, converter me não quis
Ao Senhor, que, por mim, morreu na cruz.`,

`Mas, um dia, senti meus pecados, e vi
Sobre mim o castigo da lei;
Eu por isso, fugi, em Jesus me escondi,
E refúgio seguro n'Ele achei.`,

`Quão feliz, desde então, este meu coração,
Conhecendo o notável amor,
Que levou meu Jesus a sofrer, lá na cruz,
P'ra salvar a um tão pobre pecador.`
    ]
  },

  82: {
    titulo: "Ouvi o Salvador dizer",
    musica: "H. C. 99",
    categoria: "Louvor",
    estrofes: [
`Ouvi o Salvador dizer:
"Vem descansar em Mim,
E, no Meu peito, encontrarás
Consolação sem fim".
Vim a Jesus e Lhe entreguei
Meu triste coração;
Abrigo, gozo e paz achei, -
Achei consolação.`,

`Ouvi o Salvador dizer:
"As águas vivas, vem beber;
De graça Eu sempre dou,
Da vida a Fonte Eu sou".
Vim a Jesus e me prostrei -
Às águas, e bebi;
Jamais a sede sentirei,
Estando sempre ali.`,

`Ouvi o Salvador dizer:
"A luz do mundo sou;
Oh! vem a Mim, pois quem vier
Terá a luz que dou".
Vim a Jesus e n'Ele achei
O sol que brilha em mim;
E, nessa luz, caminharei -
Até da vida o fim.`
    ]
  },

  83: {
    titulo: "Oh! buscai, não",
    musica: "H. C. 410",
    categoria: "Louvor",
    estrofes: [
`Oh! buscai, não as riquezas
Deste mundo de incertezas;
As do céu não têm tristezas:
Oh! buscai-as! Sim, buscai!`,

`Oh! buscai, não as loucuras,
Que só trazem amarguras,
Mas venturas santas, puras;
Oh! buscai-as! Sim, buscai!`,

`Oh! buscai Jesus primeiro;
Salvação há no Cordeiro,
Pleno gozo, e verdadeiro;
Oh! buscai-O! Sim, buscai!`
    ]
  },

  84: {
    titulo: "O bom Pastor buscou-me",
    musica: "H. C. 341",
    categoria: "Louvor",
    estrofes: [
`O Bom Pastor buscou-me
Bem longe do redil
E, com ternura, achou-me,
Caído, triste, vil.
As chagas, com amor, pensou,
E ao lar, nos braços me levou.`,

`Sim, Jesus amou-me;
Com amor, buscou-me;
Ele mesmo restaurou-me a Deus;
Por Seu sangue restaurou-me a Deus.`,

`Seguiu-me bem distante
Do Seu lugar no céu,
E disse, em voz amante:
"Achei-te, tu és Meu".
Jamais senti tão grande amor
Como esse do meu Bom Pastor.`,

`Por Ele sou querido -
Que graça singular!
Pois Ele foi ferido,
A fim de me salvar,
Assim, ovelha d'Ele sou
E com o Seu rebanho vou.`,

`Prossigo alegre agora -
Deus dá poder cabal;
E graça salvadora
Protege-me do mal.
O Bom Pastor comigo está;
Meus passos Ele guiará.`
    ]
  },

  85: {
    titulo: "Ouve como à porta chama",
    musica: "H. C. 51",
    categoria: "Louvor",
    estrofes: [
`Ouve como à porta chama -
Alma sem consolação!
É Jesus que está querendo -
Ocupar teu coração.`,

`Dá lugar a Jesus Cristo!
- Abre a porta desde já!
Se Lhe dás acolhimento,
Sempre em ti habitará.`,

`Oh, talvez teus companheiros
Desejasses receber,
Em lugar do bom Amigo
Que, por ti, ousou morrer!`,

`Tens tu tempo para Cristo,
Ou te chama sempre em vão?
HOJE é tempo de aceitares
Esta grande salvação.`,

`Breve cessará a chamada
Do bondoso Salvador;
Ouve o Seu real convite,
P'ra gozares Seu amor.`
    ]
  },

  86: {
    titulo: "Repeti-mas ainda outra vez",
    musica: "S. e H. 304",
    categoria: "Louvor",
    estrofes: [
`Repeti-mas, aind'outra vez,
Essas palavras de vida!
Acho nelas consolo e paz,
Belas palavras de vida!
Elas vêm de cima,
Dão sustento e guia.`,

`Que belas são! Que belas são
Essas palavras de vida!`,

`Jesus Cristo a todos dá
Belas palavras da vida!
Dá-lhes ouvidos, oh pecador;
Belas palavras de vida!
Por amor te salva;
Ele ao Céu te chama.`,

`Jesus, único Salvador;
Belas palavras de vida!
Jesus, terno Consolador;
Belas palavras de vida!
Ele é luz e vida!
Paz, conforto e guia.`
    ]
  },

  87: {
    titulo: "Um rico, de noite",
    musica: "H. C. 84",
    categoria: "Louvor",
    estrofes: [
`Um rico, de noite, chegou a Jesus,
A fim de saber o caminho da luz.
O Mestre bem claro lhe fez entender:
"Importa renascer".`,

`Importa renascer! Importa renascer!
Com voz inegável, o disse Jesus:
"Importa renascer".`,

`Vós, filhos do mundo, escutai ao Senhor,
Que sempre vos chama, com mui terno amor,
A Sua voz meiga não cessa em dizer:
"Importa renascer".`,

`Ó vós, que no santo descanso de Deus
Quereis ter entrada, e viver com os Seus,
Se a vida eterna desejais d'Ele ter,
"Importa renascer".`
    ]
  },

  88: {
    titulo: "O mundo perdido",
    musica: "H. C. 49",
    categoria: "Louvor",
    estrofes: [
`O mundo perdido em pecado ficou;
Nas trevas sombrias, a glória brilhou!
Jesus é a luz do mundo!`,

`Jesus é a luz do mundo!
Vem para a luz, ou tens de perder
Bênçãos divinas, santo prazer,
Que, pela fé, tu poderás ter;
Jesus é a luz do mundo!`,

`A luz do Seu rosto da noite faz dia;
Jesus é a luz do mundo!
Andemos na luz e sigamos o Guia;
Jesus é a luz do mundo!`,

`Ó cegos, que andais nessas sendas de horror,
Aos olhos Jesus dá celeste vigor,
Jesus é a luz do mundo!
Porque Ele é a luz do mundo!`
    ]
  },

  89: {
    titulo: "Jesus Senhor me chego",
    musica: "S. e H. 349",
    categoria: "Louvor",
    estrofes: [
`Jesus, Senhor, me chego a Ti,
Oh! dá-me alívio, mesmo aqui;
A Teu favor estende a mim,
Aceita um pecador.`,

`Eu venho como estou!
Eu venho como estou!
Porque Jesus por mim morreu,
Eu venho como estou!`,

`As minhas culpas grandes são,
Me podes conceder perdão,
Mas Tu, que não morreste em vão,
Aceita um pecador.`
    ]
  },

  90: {
    titulo: "Do teu pecado te queres",
    musica: "H. C. 83",
    categoria: "Louvor",
    estrofes: [
`Do teu pecado te queres livrar?
Dá teu coração a Jesus!
Queres por Cristo perdão alcançar?
Dá teu coração a Jesus!`,

`Por que tanta hesitação?
Por que tanta oposição?
Oh, busca em Cristo o perdão,
E deixa Jesus te salvar!`,

`Em santidade tu queres viver?
Dá teu coração a Jesus!
Seu Santo Espírito te há-de valer:
Dá teu coração a Jesus!`,

`Queres à glória celeste chegar?
Dá teu coração a Jesus!
Queres ali o teu Deus adorar?
Dá teu coração a Jesus!`
    ]
  },

  91: {
    titulo: "O chorar não salva",
    musica: "H. C. 40",
    categoria: "Louvor",
    estrofes: [
`O chorar não salva!
Mesmo lágrimas sem fim,
Nunca a mancha carmesim
Poderão lavar-me a mim -
O chorar não salva!`,

`Foi Jesus que padeceu;
Sobre a cruz por mim morreu;
Por Seu sangue que verteu,
Pode assim salvar-me.`,

`Obras não me salvam!
Meus esforços sem cessar
Não me podem transformar,
Nem meus males expiar -
Obras não me salvam!`,

`Orações não salvam!
Apesar do seu fervor,
Súplicas não têm valor
P'ra salvar ao pecador -
Orações não salvam!`,

`É Jesus que salva!
Meus pecados expiou,
Com Seu sangue me lavou,
Perdoado n'Ele estou -
É Jesus que salva!`
    ]
  },

  92: {
    titulo: "Há uma fonte sem igual",
    musica: "H. C. 29",
    categoria: "Louvor",
    estrofes: [
`Há uma fonte sem igual,
Que nos abriu Jesus:
Um secular manancial,
Que nasce ali na cruz.`,

`Foi amor, divino amor - fiel, veraz, sem fim,
Aquele amor que ao Salvador
Levou à cruz por mim.`,

`A bênção desta salvação,
A todos franca está;
Saúde e purificação,
A santa fonte dá.`,

`O vil ladrão e malfeitor,
Que em Cristo confiou,
Embora grande pecador,
O seu valor provou.`,

`E nós também, a salvação
Podemos alcançar,
Se, nessa fonte de perdão,
Quisermos confiar.`
    ]
  },

  93: {
    titulo: "Manso e suave Jesus está",
    musica: "S. e H. 569",
    categoria: "Louvor",
    estrofes: [
`Manso e suave Jesus está chamando,
Chama por ti e por mim;
Eis que às portas espera, velando,
Vela por ti e por mim.`,

`Vem já, vem já! 'Stás tão cansado; vem já!
Manso e suave, Jesus está chamando;
Chama: Oh, pecador, vem!`,

`Que esperamos? Jesus convidando,
Convida a ti e a mim.
Por que desprezas mercê que está dando,
Dando a ti e a mim?`,

`O tempo corre, as horas se passam,
Passam p'ra ti e p'ra mim;
Morte e leitos de dor presto chamam,
Chamam a ti e a mim.`,

`Oh! que amor que Jesus nos tem dado,
Dado p'ra ti e p'ra mim!
Morreu p'ra salvar-nos do vil pecado,
Salvar a ti e a mim.`
    ]
  },

  94: {
    titulo: "Ouço a benigna voz",
    musica: "S. e H. 133",
    categoria: "Louvor",
    estrofes: [
`Ouço a benigna voz
De Cristo, o Redentor;
Chama-me para a salvação,
Fruto do Seu amor.`,

`Venho, meu Senhor!
Venho como estou!
Bem nenhum mereço a Ti,
Tua voz me convidou.`,

`Sou débil pecador,
Indigno e sem saber;
Pureza em Teu sangue terei,
Em Teu favor, poder.`,

`Nas trevas eu dormi;
Jesus espalha a luz,
E Seu divino Espírito
À glória me conduz.`,

`Graças por esse amor,
Por essa redenção.
Tenho Jesus, o Salvador,
Eu tenho a salvação.`
    ]
  },

  95: {
    titulo: "Eis a mensagem do Senhor",
    musica: "S. e H. 583",
    categoria: "Louvor",
    estrofes: [
`Eis mensagem do Senhor: Aleluia!
Palavras do bom Deus de amor!
Cristo salva o pecador: Aleluia!
Salva-o até por meio dum olhar.`,

`Oh! olhai, irmãos, olhai!
Oh! olhai só p'ra Jesus!
Ele salva o pecador: Aleluia!
Salva-o até por meio dum olhar!`,

`Vossa dívida pagou: Aleluia!
Jesus a satisfez na cruz;
Sua vida entregou: Aleluia!
Para vos apresentar a Deus!`,

`Esta oferta é feita a vós: Aleluia!
Eterna vida lá nos Céus.
Oh! olhai p'ra Cristo só: Aleluia!
Convertei-vos já ao vosso Deus.`,

`Abraçai a salvação: Aleluia!
Segui nos passos do Senhor!
Publicai o Seu perdão: Aleluia!
Proclamai o grande Redentor!`
    ]
  },

  96: {
    titulo: "Oh! cantem o Salvador",
    musica: "H. C. 10",
    categoria: "Louvor",
    estrofes: [
`Oh! cantem o Salvador, louvem Jesus;
Sim, cantem o Sofredor, morto na cruz;
O bom Salvador glorioso que veio
Castigo sofrer por delito alheio.`,

`Oh, cantem Seu grande amor,
Cantem Seu grande amor,
Cantem Seu grande amor, pronto a salvar!`,

`Oh! cantem a graça de Cristo em baixar,
Do Céu para a terra, e assim resgatar
As almas humanas que, na perdição,
Estavam, sem meio de obter salvação.`,

`Oh! cantem essa obra perfeita que fez,
Quando Ele, morrendo na cruz uma vez,
Ganhou Seu direito de vivificar
As almas humanas, que o Pai Lhe quis dar.`,

`Oh! cantem-No visto na ressurreição
E cantem a glória da Sua ascensão
Para a dextra do Pai, onde fica a cuidar
Daqueles que veio no mundo salvar.`,

`Oh! cantem-No a vir nos buscar no porvir,
A fim de, Consigo, nos introduzir
Na glória celeste, bem junto de Si,
Cercados de luz e de bênção ali.`,

`Oh, cantem-No a vir sobre o mundo reinar,
Em paz e justiça, Seu reino a firmar,
Unindo, sob Ele, esta terra e os Céus,
Num santo, pacífico reino de Deus.`
    ]
  },

  97: {
    titulo: "Minha alma louva ao",
    musica: "H. C. 38",
    categoria: "Louvor",
    estrofes: [
`Minh'alma, louva ao Redentor,
Jesus, teu Rei, teu Salvador,
Que sobre a cruz, em teu lugar,
Seu sangue deu, p'ra te salvar.`,

`Sim, sobre a cruz, em meu lugar,
Jesus morreu, p'ra me salvar!
Salvo e seguro n'Ele estou,
Pois, com Seu sangue, me comprou!`,

`Oh! quão perdido e longe andei,
Rebelde a Deus e à Sua Lei!
Com terno e verdadeiro amor,
Seguiu-me sempre o Salvador!`,

`Bendito dia, quando, enfim,
Vi Cristo sobre a cruz por mim!
Vencido pelo Seu amor,
Rendi-me logo ao Salvador.`,

`Vem, alma aflita, descansar!
Eis Cristo pronto a perdoar!
Confia em Deus de coração,
E gozarás o Seu perdão.`
    ]
  },

  98: {
    titulo: "Quem está do lado",
    musica: "H. C. 402",
    categoria: "Louvor",
    estrofes: [
`Quem está do lado do bom Salvador,
Pronto a dedicar-se, hoje, ao seu Senhor,
Tudo abandonando, p'ra a Jesus seguir,
Encarando tudo quanto possa vir?`,

`Quem de Cristo ao lado sempre quer andar?
Quem quer ajudá-Lo outros a chamar?
Pela Tua graça, pelo Teu amor,
Eis-nos do Teu lado, somos Teus, Senhor.`,

`Não ambicionando glórias ou poder,
Nos erguemos firmes, para combater;
Quem o amor de Cristo, na cruz, chega a ver
Há-de, sem reservas, do Seu lado ser!`,

`Não com ouro ou prata, - ó Jesus, Senhor,
Tu nos tens remido, no Teu grande amor,
Mas com o Teu sangue, sangue remidor,
Tu nos resgataste: somos Teus, Senhor.`,

`A peleja dura sempre tem de ser;
Inimigos fortes hemos nós de ter.
Mas omnipotente és, ó Rei dos reis,
A vitória é certa, para os Teus fiéis!`
    ]
  },

  99: {
    titulo: "Inda há lugar",
    musica: "H. C. 94",
    categoria: "Louvor",
    estrofes: [
`'Inda há lugar! O régio Salvador
Ao Seu palácio, chama o pecador.`,

`Vem, vem, oh, vem!
'Inda há no Céu lugar.`,

`'Inda há lugar, no divinal festim,
Franco o banquete é - para ti e mim.`,

`Eis o convite! Escuta a voz de Deus!
Oh, vem a Cristo! Vem tu para os Céus!`,

`Oh, vem! sim, vem! Com ânimo e fervor
Ouve o bem-vindo! do celeste amor.`,

`Hoje há lugar! Desperta, meu irmão!
Pois quem demora arrisca a salvação.`,

`Há-de, bem cedo, a porta se fechar,
E ouvir-se o grito: "Não há mais lugar!".`
    ]
  },

  100: {
    titulo: "Vem, vem ao Salvador",
    musica: "H. C. 110",
    categoria: "Louvor",
    estrofes: [
`Vem, vem, ao Salvador, tu, que distante estás;
Jesus, o Mediador, com Deus fez nossa paz,
Vem, vem, ó pecador, no teu pecado e mal;
Jesus, o Salvador, dá bênção sem igual.
Vem, vem, vem!`,

`Vem, vem ao Salvador; eis sobre a dura cruz,
Morreu teu Redentor — a Vida, Amor e Luz —
Fazendo expiação; e, pela morte, ali,
Obteve a redenção, que, em graça, of'rece a ti,
Vem, vem, vem!`,

`Vem, vem ao Salvador, recebe Seu perdão,
Pois Ele tem amor, terna compaixão;
Tu, oprimido, vem! tu, que cansado estás!
Jesus agora tem, p'ra ti, perdão e paz,
Vem, vem, vem!`
    ]
  },

  101: {
    titulo: "Dize-nos não tens ouvido",
    musica: "H. C. 25",
    categoria: "Louvor",
    estrofes: [
`Dize-nos, não tens ouvido contar
Que Deus, por graça, consegue salvar
Ao que confia em Seu Filho Jesus,
Crucificado que foi sobre a cruz?`,

`Foi pela morte que Cristo expiou
Nosso pecado, quando Ele levou
Todo o castigo de Deus contra o mal,
Para salvar-nos da morte eternal.`,

`Sendo vencidos por Seu grande amor,
Nós confessamos ser Cristo o Senhor,
Sua vontade queremos fazer,
Seu eterno galardão receber.`
    ],
    coro: `Uma vez mais! uma vez mais!
Conta estas novas de pleno perdão,
'Té que ninguém jamais possa dizer:
«Não me falaram de tal salvação».`,
    coroApos: 1
  },

  102: {
    titulo: "A Jesus Cristo",
    musica: "H. C. 3",
    categoria: "Louvor",
    estrofes: [
`A Jesus Cristo, vem, sem tardar.
Ele te chama, com terno amor.
Sempre querendo te abençoar,
Ele repete: «Vem!»`,

`Ouve Quem fala sempre do Céu;
Oh, não desprezas teu Salvador!
Visto que em prol dos homens morreu.
Pode dizer-te: «Vem!»`,

`Sabes que Cristo quer hoje encher
Teu coração de gozo e de paz?
E, porque anela dar-te prazer,
Torna a dizer-te: «Vem!»`
    ],
    coro: `Oh, quão grande a Sua salvação!
Quão perfeita a Sua redenção!
Bênção eterna os salvos terão,
Com seu Senhor Jesus.`,
    coroApos: 1
  },

  103: {
    titulo: "Manda-nos luzir",
    musica: "H. C. 168",
    categoria: "Louvor",
    estrofes: [
`Manda-nos luzir, ó Senhor Jesus,
Como quando a vela dá, de noite, a luz.
Quer que nós brilhemos com a luz do Céu;
Eu no meu cantinho, — e tu no teu.`,

`Ao redor, então, manda a luz raiar,
Pois que muitas trevas há que dissipar,
Para reluzirmos, Deus nos acendeu;
Eu no meu cantinho — e tu no teu.`
    ]
  },

  104: {
    titulo: "Eis que Cristo vem à terra",
    musica: "G. B. 655",
    categoria: "Louvor",
    estrofes: [
`Eis que Cristo vem à terra
Buscar Suas joias,
Suas joias mui preciosas,
De muito valor.`,

`Como estrelas da aurora,
Brilhando na fronte
De Jesus, lá na glória,
Adorno serão.`,

`Vem buscá-las, vai levá-las
Ao reino celeste,
Suas joias resplendentes
De muito valor.`,

`Os meninos e as meninas
Que servem a Cristo,
São-Lhe joias, ricas joias,
De muito valor.`
    ]
  },

  105: {
    titulo: "A Samuel Deus falou",
    musica: "S. e H. 127",
    categoria: "Louvor",
    estrofes: [
`A Samuel, Deus falou palavras de favor:
Oh quanto se admirou, ouvindo o Criador!
Que dita, se Jesus, assim,
Se dignasse ensinar a mim!`,

`Não poderia estar com falta de atenção,
Por medo de pecar de língua ou coração;
Mas sempre havia de exultar
Ouvindo o grande Deus falar!`,

`Pois na divina lei, eu ouço a voz de Deus!
O santo, eterno Rei, falando-me dos Céus:
Com reverente amor, convém
Saber o que essa lei contém.`,

`Eu devo, humilde, ouvir Sua rica instrução
E o bom Jesus servir, de todo o coração;
Seu servo infante, mas fiel,
Como o menino Samuel.`,

`Sim, Deus agora está tão perto, tão real!
Oh quão feliz será, com alma filial,
Dizer-Lhe, em hinos de louvor:
"Fala! Teu servo ouve, Senhor!"`
    ]
  },

  106: {
    titulo: "Vejo no céu resplendente",
    musica: "H. C. 167",
    categoria: "Louvor",
    estrofes: [
`Vejo no céu, resplendente,
Do sol a clara luz;
Quero viver tão somente,
Brilhando por Jesus.`,

`Brilhando, brilhando,
Brilhando, qual doce luz;
Brilhando, brilhando,
Brilhando por meu Jesus.`,

`Eu quero, em tudo, exaltá-Lo
Na escola e no estudar;
Nem quero mesmo olvidá-Lo
Em casa e no brincar.`,

`Bonzinho p'ra toda a gente
Assim me quer Jesus.
Sempre com rosto contente
Brilhando como a luz.`,

`Do feio e triste pecado,
Jesus vem me guardar!
Por Ele, em tudo, amparado, -
Eu quero sempre andar.`
    ]
  },

  107: {
    titulo: "Cristo sente amor por mim",
    musica: "H. C. 152",
    categoria: "Louvor",
    estrofes: [
`Cristo sente amor por mim!
Com certeza, eu creio assim.
Por amor a mim morreu;
Vivo está p'ra mim no Céu.`,

`Cristo nos ama! Cristo nos chama!
Cristo proclama tão grande salvação.`,

`Cristo tem por mim amor
E Se fez meu Salvador;
Hoje ainda tem prazer
Em meninos receber.`,

`Por gozar Seu rico amor
Hei-de amar meu Salvador;
E desejo aqui mostrar
Seu amor tão exemplar.`,

`Meu Senhor Jesus está
Ao meu lado, e levará
Afinal, ao Céu de luz,
Os que resgatou na cruz.`
    ]
  },

  108: {
    titulo: "Vinde meninos",
    musica: "H. C. 162",
    categoria: "Louvor",
    estrofes: [
`Vinde, meninos, vinde a Jesus!
Ele ganhou-vos bênçãos na cruz!
Os pequeninos Ele conduz;
Oh, vinde ao Salvador.`,

`Que alegria! Sem pecado ou mal,
Reunir-nos todos, afinal,
Na Santa pátria celestial,
Com nosso Salvador!`,

`Cristo vos ama: bem Ele o diz;
Quer receber-vos no bom país,
Quer conceder-vos vida feliz.
Oh, vinde ao Salvador!`,

`Eis a chamada: "Oh, vinde a Mim!"
Outro não há que vos ame assim;
Seu é o amor que nunca tem fim!
Oh, vinde ao Salvador!`
    ]
  },

  109: {
    titulo: "Nesta sala dos estudos",
    musica: "S. e H. 188",
    categoria: "Louvor",
    estrofes: [
`Nesta sala dos estudos, vê-nos Jesus!
Evitemos modos rudes, vê-nos Jesus!
E se formos preguiçosos,
Inquietos, descuidosos,
Rabugentos, mentirosos, vê-nos Jesus!`,

`Quando longe dos parentes, vê-nos Jesus!
Dos queridos pais ausentes, vê-nos Jesus!
Nossos passos observando,
Quando pela rua andando,
Uns com outros conversando, vê-nos Jesus!`,

`Quando para o mal tentados, vê-nos Jesus!
Se caírmos nos pecados, vê-nos Jesus!
Ele nunca está distante,
Mas, com coração amante,
Nos contempla vigilante, vê-nos Jesus!`,

`Sempre com amor olhando, vê-nos Jesus!
Nossos rogos escutando, vê-nos Jesus!
Este Salvador busquemos,
Seu auxílio supliquemos,
E felizes cantaremos, vê-nos Jesus!`
    ]
  },

  110: {
    titulo: "Aqui outra vez",
    musica: "S. e H. 328",
    categoria: "Louvor",
    estrofes: [
`Aqui outra vez com prazer nos juntamos,
Louvores cantamos, e humildes rogamos,
Onde Deus nos outorga constante instrução,
Que tiremos proveito da nossa lição.`,

`A Ti, oh Jesus, muitas graças rendemos,
Pois deste-nos vida, saúde e vigor;
Concede a ciência da qual carecemos,
Dirigindo os estudos, divino Senhor.`
    ]
  },

  111: {
    titulo: "Conclusa a lição",
    musica: "S. e H. 326",
    categoria: "Louvor",
    estrofes: [
`Conclusa a lição, para casa voltamos,
Oh! vem Tu connosco, fiel Salvador!
Os passos dirige, por onde marchamos,
E guarda-nos em Teu ensino e temor.`,

`Os lábios governa; que nunca falemos
Palavras de dolo, impureza ou rancor;
Os corações rege; que a todos tratemos
Com vero respeito, modéstia e amor.`,

`Dos laços nos livra da má companhia;
Oh! lembra-nos sempre o nosso dever!
E amanhã tornemos com grande alegria,
Ansiando progresso em virtude e saber.`
    ]
  },

  112: {
    titulo: "Mal supõe aquela gente",
    musica: "S. e H. 316",
    categoria: "Louvor",
    estrofes: [
`Mal supõe aquela gente,
Que a Belém quer ir parar,
Que uma luz tão refulgente
Vai ali brilhar.
É por anjos 'nunciado,
E os pastores logo vêem,
Que esse Rei, por Deus mandado,
Nasce em Belém.`,

`Vinde, ouvi a doce história,
Que do oriente vem;
O Messias, Rei da Glória,
Nasce em Belém.`,

`Ouve com feliz espanto!
Surge da vergonha e dor!
Cesse, cesse todo o pranto,
Tens um Salvador!
Glória a Deus vem promovendo,
Mas aos homens só quer bem;
Paz, eterna paz, trazendo,
Nasce em Belém.`,

`Proclamai a todo o mundo,
Toda a raça, toda a cor,
Que Jesus, co'amor profundo,
Salva o pecador.
Confiança plena tende,
Não desprezará ninguém;
Vinde, os braços vos estende!
Nasce em Belém.`
    ]
  },

  113: {
    titulo: "Eis os anjos a cantar",
    musica: "S. e H. 318 (Belém)",
    categoria: "Louvor",
    estrofes: [
`Eis os anjos a cantar
Glória ao Menino-Rei,
Que aos homens paz vem dar,
E a Deus a salva grei!`,

`Cheias de gozo, as nações,
Venham todas proclamar
Que Jesus nasce em Belém
E a todos quer salvar;
Que Ele espera-nos além,
No seu santo, eterno lar!`,

`Jesus, o Menino-Deus,
Adorar os magos vêm;
Pois Ele é o Rei dos Céus,
Posto que nasce em Belém!`,

`Oh cristãos, vinde louvar,
A Jesus, o Redentor!
Ide já anunciar
Que Ele salva o pecador,
Que Ele vem p'ra nos livrar
Do poder do tentador.`,

`Eia, avante, oh, cristãos,
Vinde já, vos alistar,
Como do Céu cidadãos,
Por Jesus só batalhar!
Ele já foi para a glória,
A mansão vos preparar!
Isto tende na memória
Que Ele a c'roa vos quer dar!
O mal ide combater,
E a Cristo obedecer.`
    ]
  },

  114: {
    titulo: "Nasce Jesus",
    musica: "H. C. 180",
    categoria: "Louvor",
    estrofes: [
`Nasce Jesus, fonte de luz;
Descem os anjos cantando.
Nasce Jesus, é nossa luz;
Trevas vem já dissipando.
Nasce Jesus, fonte de luz;
Eis a mensagem celeste!
Raia o dia de salvação; triunfante vem!
Salve Jesus! Oh, firma Teu justo império!
Grato louvor os homens e os anjos dêem!`,

`Nasce Jesus! Nasce Jesus!
Glória a Deus nas alturas!
Paz na terra aos homens,
A quem quer Ele bem.`,

`Deus nos amou! Deus nos mandou
Cristo, Seu Filho querido.
Deus nos amou! Deus encarnou!
Vede o Menino nascido!
Deus nos amou! Deus nos amou!
Digam-no todos os povos;
Gozam paz e salvação todos os que crêem.
Reino bendito! Reino de amor divino!
Eis que as nações resgate por Cristo têm!`
    ]
  },

  115: {
    titulo: "Tudo é paz!",
    musica: "C. H. 523",
    categoria: "Louvor",
    estrofes: [
`Tudo é paz! Tudo amor!
Dormem todos em redor;
Em Belém, Jesus nasceu,
Rei da paz da terra e Céu;
Nosso Salvador
É Jesus, Senhor.`,

`Boas novas de perdão,
Cantam anjos lá nos Céus;
"Glória a Deus! Glória a Deus!"
Prova deste amor
Dá o Redentor.`,

`Graça excelsa, salvação;
Rei da paz, Rei de amor,
Deste mundo, Criador;
Vinde todos Lhe pedir
Deste mundo a luz
Que nos venha conduzir;
É o Senhor Jesus.`
    ]
  },

  116: {
    titulo: "Benigno Salvador",
    musica: "S. e H. 72",
    categoria: "Louvor",
    estrofes: [
`Benigno Salvador! com Tua aprovação,
Consagra, em doce amor esta feliz união;
E sobre os noivos faz descer
A graça que lhes é mister.`,

`Fá-los em paz andar, unidos no Senhor,
Ligados no temor de Deus,
E a vida aqui passar em terno e santo amor,
Caminhem juntos para os Céus.`,

`Oh, digna-Te reger sua casa como Rei,
Seus corações manter dóceis à Tua lei;
Livra-os de toda a tentação,
Consola-os na tribulação.`,

`Se o Salvador cumprir a nossa petição,
À sombra do celeste amor
Podemos descobrir, nesta bendita união,
Dos salvos e seu Salvador.`
    ]
  },

  122: {
    titulo: "À beira mar",
    musica: "C. S. S. M. 13",
    categoria: "Louvor",
    estrofes: [
`À beira mar, Jesus, partiste o pão,
Satisfazendo ali a multidão;
Da vida o Pão és Tu; vem, pois, assim,
Satisfazer, Senhor, a mim! a mim!`
    ]
  },

  123: {
    titulo: "Agora creio",
    musica: "C. S. S. M. 70",
    categoria: "Louvor",
    estrofes: [
`Agora creio, creio, enfim; -
Jesus morreu por mim!
Na Cruz morreu para me salvar,
Do pecado me livrar.`
    ]
  },

  124: {
    titulo: "Busca ao Senhor",
    musica: "C. S. S. M. 160",
    categoria: "Louvor",
    estrofes: [
`Busca ao Senhor, porque se pode achar;
Invoca-O hoje enquanto perto está;
Larga os teus pecados - toda a impiedade -
Pois voltando-te p'ra Deus, te perdoará.`
    ]
  },

  125: {
    titulo: "Cada benção",
    musica: "C. S. S. M. 23",
    categoria: "Louvor",
    estrofes: [
`As bondades do Senhor contar;
Cada bênção nos convém lembrar,
Ao somá-las, vemos cada vez
Quantas maravilhas nosso Deus já fez.`
    ]
  },

  126: {
    titulo: "Cada momento",
    musica: "C. S. S. M. 121",
    categoria: "Louvor",
    estrofes: [
`Cada momento me guia o Senhor,
Cada momento dispensa favor,
Sua presença me outorga vigor,
Cada momento sou Teu, ó Senhor.`
    ]
  },

  127: {
    titulo: "Construímos dia a dia",
    musica: "C. S. S. M. 245",
    categoria: "Louvor",
    estrofes: [
`Construímos, dia a dia,
No trabalho e no recreio -
Não com pregos e martelo,
Nem madeira serrada assim;
Não construímos com a mão,
Mas com a mente e o coração,
Um carácter nobre e bom
Que brilhará p'ra a glória de Deus.`
    ]
  },

  128: {
    titulo: "Cristo a todos",
    musica: "C. S. S. M. 232",
    categoria: "Louvor",
    estrofes: [
`Cristo a todos os meninos
Ama muito, e os quer salvar;
Sim, de todas as nações,
Cores, línguas e regiões,
Quer-los ver com Ele ao Seu santo lar.`
    ]
  },

  129: {
    titulo: "Cristo morreu",
    musica: "C. S. S. M. 223",
    categoria: "Louvor",
    estrofes: [
`Cristo morreu, Filho de Deus,
A Vida e Luz que desceu lá dos Céus!
Crendo eu que Cristo morreu por mim,
Gozo da vida que nunca tem fim.`
    ]
  },

  130: {
    titulo: "De Jesus a beleza",
    musica: "C. S. S. M. 301",
    categoria: "Louvor",
    estrofes: [
`De Jesus a beleza se veja em mim;
Seu amor e pureza revele assim;
Oh, que todo o meu ser possa se converter
Na beleza de Cristo Jesus em mim!`
    ]
  },

  131: {
    titulo: "Deus cuidará de ti",
    musica: "C. S. S. M. 319",
    categoria: "Louvor",
    estrofes: [
`Deus cuidará de ti, zelar-te-á, guardar-te-á,
Sim, cuidará de ti, Deus cuidará de ti.`
    ]
  },

  132: {
    titulo: "Já sei que as riquezas",
    categoria: "Louvor",
    estrofes: [
`Já sei que as riquezas que o mundo tem
Não são para comparar
Com as do lindo céu além,
Onde eu vou morar.`,

`Sim, sei que Jesus, morreu na cruz
P'ra sempre me salvou;
E com a Sua graça e luz
Agora rico eu sou!`
    ]
  },

  133: {
    titulo: "É Cristo só?",
    musica: "C. S. S. M. 128",
    categoria: "Louvor",
    estrofes: [
`É Cristo só meu Salvador,
Por Ele eu tenho paz;
Jesus, a Ti louvor darei,
Pois tudo Tu me dás.`
    ]
  },

  134: {
    titulo: "Eia, avante",
    musica: "S. & H. 248 (23)",
    categoria: "Louvor",
    estrofes: [
`Eia, avante, sempre alegres!
Vai connosco o Salvador:
Ele nunca deixará,
Nunca desamparará
Quem confia no Seu grande amor.`
    ]
  },

  135: {
    titulo: "Eis, a noite termina",
    musica: "C. S. S. M. 33",
    categoria: "Louvor",
    estrofes: [
`Eis, a "Noite" termina, e o "Dia" já vem;
A Estrela da Alva não pode tardar;
Oh, que "Dia" de glória e gozo também!
P'la Sua chegada convém madrugar.`
    ]
  },

  136: {
    titulo: "Eis que, vivendo",
    musica: "C. S. S. M. 112",
    categoria: "Louvor",
    estrofes: [
`Eis que, vivendo, Jesus amou-me!
Eis que, morrendo na Cruz, me salvou,
E meus pecados na sepultura
Eternamente sepultos deixou!
Ressuscitado, justificou-me,
E qualquer dia do Céu, voltará!
Oh, dia alegre, dia bendito,
Quando Jesus toda a glória terá!`
    ]
  },

  137: {
    titulo: "Em meu coração",
    musica: "C. S. S. M. 304",
    categoria: "Louvor",
    estrofes: [
`Em meu coração há alegria,
Doce melodia, celeste harmonia,
Em meu coração há alegria,
Dando glória ao Salvador.`
    ]
  },

  138: {
    titulo: "É só Jesus?",
    musica: "C. S. S. M. 84",
    categoria: "Louvor",
    estrofes: [
`É só Jesus que salva o pecador,
Que dá-lhe paz e luz, que tira o seu temor;
É só Jesus o mesmo que morreu -
Que tira as nossas culpas e nos conduz ao Céu.`
    ]
  },

  139: {
    titulo: "Este Nome santo",
    musica: "C. S. S. M. 305",
    categoria: "Louvor",
    estrofes: [
`Este Nome santo, Nome de Jesus,
Doce melodia em meu coração produz.`
    ]
  },

  140: {
    titulo: "Eu salvo estou",
    categoria: "Louvor",
    estrofes: [
`Eu salvo estou! Eu salvo estou!
Aleluia, eu salvo estou!
Minhas culpas e pecados
Por Cristo são lavados;
Aleluia, eu salvo estou!`
    ]
  },

  141: {
    titulo: "Glória, glória, Aleluia",
    musica: "S. & H. 248",
    categoria: "Louvor",
    estrofes: [
`Glória, glória, aleluia!
Glória, glória, ao nosso Salvador!
Glória a Jesus, Glória a Jesus!
Nosso grande Redentor.`
    ]
  },

  142: {
    titulo: "Graças dou",
    musica: "C. H. 369",
    categoria: "Louvor",
    estrofes: [
`Graças dou, bendito Senhor,
Pois Tu és o meu Salvador;
Tu, por mim, morreste na Cruz,
Teu por sempre, sou teu, Jesus.`
    ]
  },

  143: {
    titulo: "Há poder, sim",
    musica: "C. S. S. M. 187",
    categoria: "Louvor",
    estrofes: [
`Há poder, sim, força sem igual
Só no sangue de Jesus;
Há poder, sim, prova-o, pecador,
Ó, aceita o dom de Jesus!`
    ]
  },

  144: {
    titulo: "Já sobre a Rocha",
    musica: "C. S. S. M. 14",
    categoria: "Louvor",
    estrofes: [
`Já sobre a Rocha, bem seguro estou,
Descanso em Jesus minha alma encontrou,
As chuvas podem vir, vendavais soprar,
Mas firme no Senhor minha vida estará.`
    ]
  },

  145: {
    titulo: "Jesus ao mundo",
    musica: "C. S. S. M. 50",
    categoria: "Louvor",
    estrofes: [
`Jesus ao mundo não veio julgar,
Nem veio p'r'ó condenar;
Os pecadores quis buscar, salvar e levantar.
Que Nova abençoada pelo anjo anunciada;
Nasceu p'ra todos o Redentor;
É já teu Salvador?`
    ]
  },

  146: {
    titulo: "Jesus é a Luz do mundo",
    musica: "C. S. S. M. 176",
    categoria: "Louvor",
    estrofes: [
`Jesus é a Luz do mundo,
Jesus é a Luz do mundo,
Para as trevas dissipar;
E o caminho iluminar;
Sim, Jesus é a Luz do mundo.`
    ]
  },

  147: {
    titulo: "Luz e paz",
    musica: "C. S. S. M. 236",
    categoria: "Louvor",
    estrofes: [
`Luz e paz, em Cristo confiando,
Luz e paz, em Jesus Cristo achei!
De novo fui nascido, e agora convertido;
Por Seu amor vencido, alegre viverei!`
    ]
  },

  148: {
    titulo: "Mais perto, sim",
    musica: "C. S. S. M. 24",
    categoria: "Louvor",
    estrofes: [
`Mais perto, sim, da Tua Cruz
Quero estar, ó Salvador!
Mais perto, perto, sim, da Tua Cruz
Leva-me, ó meu Senhor!`
    ]
  },

  149: {
    titulo: "Mais vasto que",
    musica: "C. S. S. M. 269",
    categoria: "Louvor",
    estrofes: [
`Mais vasto que o mundo,
'Inda mais alto que os céus,
Mais fundo que os mares, é o amor de meu Deus.
Eu sou tão fraquinho, tenho, porém, no Senhor,
Santa alegria e prazer todo o dia, no seu amor.`
    ]
  },

  150: {
    titulo: "Meu Jesus morreu",
    musica: "C. S. S. M. 5",
    categoria: "Louvor",
    estrofes: [
`Meu Jesus morreu na Cruz, e foi por mim,
E foi por mim, sim, foi por mim;
Meu Jesus morreu na Cruz, e foi por mim,
Minha alma p'ra salvar.`
    ]
  },

  151: {
    titulo: "No glorioso Lar",
    musica: "C. S. S. M. 233",
    categoria: "Louvor",
    estrofes: [
`No glorioso Lar dos altos céus,
Os crentes vão morar junto com Deus.
Mui felizes estarão, pois nos céus há perfeição,
E sempre ali darão, e sempre ali darão,
Louvor a Deus.`
    ]
  },

  152: {
    titulo: "O Caminho é Cristo",
    musica: "C. S. S. M. 92",
    categoria: "Louvor",
    estrofes: [
`O caminho é Cristo, e não há mais,
Ele ainda chama à Sua excelsa paz;
Cristo é o Caminho, oh! não há mais;
Descanso só por Ele encontrarás.`
    ]
  },

  153: {
    titulo: "Ó Cristo minh'alma",
    categoria: "Louvor",
    estrofes: [
`Ó! Cristo, minh'alma salvou!
Sim, Cristo minh'alma salvou.
Mesmo ali sobre a cruz
Foi que Cristo Jesus
Da morte minh'alma salvou.`
    ]
  },

  154: {
    titulo: "Oh! Faze-me",
    musica: "C. S. S. M. 131",
    categoria: "Louvor",
    estrofes: [
`Oh! Faze-me entendê-lo,
Sim, bem o perceber,
Quanto a Ti custou, meu Salvador,
Por mim, na Cruz morrer!`
    ]
  },

  155: {
    titulo: "O livro melhor",
    musica: "C. S. S. M. 176",
    categoria: "Louvor",
    estrofes: [
`O livro melhor é a Bíblia.
O livro melhor é a Bíblia;
Para sempre viverá.
Luz e paz e bênçãos dá;
Sim, o livro melhor é a Bíblia.`
    ]
  },

  156: {
    titulo: "Ó vós sedentos",
    musica: "C. S. S. M. 38",
    categoria: "Louvor",
    estrofes: [
`Ó vós, sedentos, vinde às águas!
Vós sem dinheiro, comprai e comei!
Por que cansar-vos sem ver proveito?
Oh, vinde e vós satisfeitos sereis.`
    ]
  },

  157: {
    titulo: "Foi por mim!",
    musica: "Cânticos do Coração N. 14",
    categoria: "Louvor",
    estrofes: [
`Foi por mim!... que Jesus no Calvário morreu!
Sim por mim, inocente Seu Sangue verteu!
Quero amar Quem assim a minh'alma quis vir salvar
E ao Seu serviço sempre quero andar!`
    ]
  },

  158: {
    titulo: "Por Cristo brilhando",
    musica: "C. S. S. M. 228",
    categoria: "Louvor",
    estrofes: [
`Por Cristo brilhando
Enquanto vou avançando,
Por Cristo brilhando;
Este é meu alvo, Senhor!`
    ]
  },

  159: {
    titulo: "Qual grande vaga",
    musica: "C. S. S. M. 238",
    categoria: "Louvor",
    estrofes: [
`Qual grande vaga de um imenso mar,
Vem o amor de Cristo minha alma inundar!`
    ]
  },

  160: {
    titulo: "Quando, enfim",
    musica: "C. S. S. M. 217",
    categoria: "Louvor",
    estrofes: [
`Quando, enfim, chegar o dia,
Do triunfo do meu Rei;
Quando enfim chegar o dia,
Pela graça de Jesus eu lá estarei.`
    ]
  },

  161: {
    titulo: "Quem fez as lindas flores",
    musica: "C. S. S. M. 79",
    categoria: "Louvor",
    estrofes: [
`Quem fez as lindas flores?
Bem sei que não fui eu.
Quem fez as lindas flores?
Foi nosso Pai do Céu.`,

`Quem fez o sol tão belo? etc.
Quem fez o nosso milho? etc.
Quem fez a chuva boa? etc.
Quem fez as lindas nuvens?
Quem fez os passarinhos? etc.`
    ]
  },

  162: {
    titulo: "Quero Teu santo Livro",
    musica: "C. S. S. M. 118",
    categoria: "Louvor",
    estrofes: [
`Quero Teu santo Livro ler,
Suas verdades, perceber,
Ó Salvador, por Teu santo Livro
Desejo Te conhecer.`
    ]
  },

  163: {
    titulo: "Resplendente brilha",
    musica: "C. S. S. M. 172",
    categoria: "Louvor",
    estrofes: [
`Resplendente brilha Sua luz,
Para a glória Cristo me conduz;
Ele resgatou-me e não me deixará,
Sei que a Sua forte mão me guardará.`
    ]
  },

  164: {
    titulo: "Salvo estou",
    musica: "C. H. 502",
    categoria: "Louvor",
    estrofes: [
`Salvo estou, salvo estou,
Na Sua forte mão!
Pela Cruz de Jesus
Tenho eterna salvação.
Não há perigo do inimigo
Me lançar na perdição.
Salvo estou, salvo estou
Na Sua forte mão.`
    ]
  },

  165: {
    titulo: "Se conversamos",
    musica: "C. S. S. M. 1",
    categoria: "Louvor",
    estrofes: [
`Se conversamos com Jesus vai tudo bem;
Se conversamos com Jesus, vai tudo bem;
Nas provações aqui, eu sempre descobri,
Que, se falarmos com Jesus vai tudo bem.`
    ]
  },

  166: {
    titulo: "Sempre, sempre",
    musica: "C. S. S. M. 30",
    categoria: "Louvor",
    estrofes: [
`Sempre, sempre, seguirei a Cristo,
Onde quer que Ele for sempre O seguirei!
Sempre, sempre, seguirei a Cristo,
Onde quer que Ele for, O seguirei.`
    ]
  },

  167: {
    titulo: "Todos devem saber",
    musica: "C. S. S. M. 26",
    categoria: "Louvor",
    estrofes: [
`Todos devem saber,
Jesus é meu Salvador sempre,
Todos devem saber,
E todos devem saber.`
    ]
  },

  168: {
    titulo: "Todo o poder",
    musica: "C. S. S. M. 4",
    categoria: "Louvor",
    estrofes: [
`Todo o poder o Pai Me deu
Na terra como lá no Céu!
Ide pois, anunciai o Evangelho,
E eis-Me convosco sempre!`
    ]
  },

  169: {
    titulo: "Vamos ver em breve",
    musica: "C. S. S. M. 15",
    categoria: "Louvor",
    estrofes: [
`Vamos ver em breve o Rei,
Vamos ver em breve o Rei,
Cristo nosso Salvador de todos o Senhor
De todos o Senhor, e de todos o Senhor,
De todos o Senhor, e nosso amado Salvador.`
    ]
  },

  170: {
    titulo: "Vem, vem entrar",
    musica: "C. S. S. M. 322",
    categoria: "Louvor",
    estrofes: [
`Vem, vem entrar para habitar
No meu coração ó Cristo.
Domine em mim, até ao fim;
A Tua vontade, ó Cristo.`
    ]
  },

  171: {
    titulo: "Vou cantando",
    musica: "C. S. S. M. 163",
    categoria: "Louvor",
    estrofes: [
`Vou cantando, vou cantando,
Sempre vou cantando;
Meu Salvador, com terno amor,
Vem sempre me guardando;
Alegre estou, contente eu vou -
Sempre vou cantando.`
    ]
  },

  172: {
    titulo: "O Louvor dai",
    categoria: "Louvor",
    estrofes: [
`O Louvor dai criancinhas,
Ao Senhor, ao Senhor.`,

`Graças, graças, dai criancinhas,
Ele é amor, Ele é amor.`,

`Glória, glória, dai criancinhas,
Ao Senhor, ao Senhor.`,

`Honra, honra dai criancinhas,
Ele é amor, Ele é amor.`
    ]
  },

  173: {
    titulo: "Dois olhozinhos",
    categoria: "Louvor",
    estrofes: [
`Dois olhozinhos recebi,
Para na Bíblia ler de Ti;
E dois ouvidos para escutar
Tua Palavra aproveitar;
Os meus dois lábios, ó Senhor,
São para cantar o Teu louvor.`,

`Com meus dois pés desejo andar
No bom caminho ao Santo Lar;
Com duas mãos Te quero servir
Para meu tempo aqui remir;
Meu coração e meu amor
Eu rendo-Te a Ti, o meu Senhor.`
    ]
  },

  174: {
    titulo: "Pai, pela noite",
    categoria: "Louvor",
    estrofes: [
`Pai, pela noite e sono bom,
E pelo dia que é teu dom;
Pela comida por favor
Te damos graças, ó Senhor.`
    ]
  },

  175: {
    titulo: "Jesus à frente",
    categoria: "Louvor",
    estrofes: [
`Jesus à frente
E o mundo atrás;
Jesus à frente
E o mundo atrás;
Jesus à frente
E o mundo atrás;
Não volto atrás, não, não,
Não volto atrás.`,

`Estou resoluto a seguir Jesus,
Estou resoluto a seguir Jesus,
Estou resoluto a seguir Jesus,
Não volto atrás, não, não,
Não volto atrás.`,

`Tirai-me tudo Jesus me fica,
Tirai-me tudo Jesus me fica,
Tirai-me tudo Jesus me fica,
Não volto atrás, não, não,
Não volto atrás.`
    ]
  },

  176: {
    titulo: "Tudo é possível",
    categoria: "Louvor",
    estrofes: [
`Tudo é possível, Tudo é possível,
Tudo é possível para Deus!
Cristo salva e guarda,
Gozo dá à minha alma,
Tudo é possível para Deus.`
    ]
  },

  177: {
    titulo: "Para poder brilhar",
    categoria: "Louvor",
    estrofes: [
`P'ra poder brilhar, ó Senhor.
Minha lâmpada vem agora encher
P'ra poder brilhar, ó Senhor,
Até o dia nascer.`,

`Cantai Hosana, Cantai Hosana,
Cantai Hosana ao Rei dos Reis;
Cantai Hosana, Cantai Hosana,
Cantai Hosana ao Rei.`
    ]
  },

  178: {
    titulo: "Jesus é maravilhoso",
    musica: "Cânticos do Coração 16",
    categoria: "Louvor",
    estrofes: [
`Jesus é maravilhoso!
Jesus é maravilhoso!
Ele salva, e consola e me faz feliz
Sim, Jesus é maravilhoso!`
    ]
  },

  179: {
    titulo: "Graças dou, Bendito Senhor",
    musica: "Cânticos do Coração 21",
    categoria: "Louvor",
    estrofes: [
`Graças dou, Bendito Senhor,
Pois, Tu és o meu Salvador,
Tu por mim, Te deste na Cruz,
Teu para sempre sou eu, Jesus.`
    ]
  },

  180: {
    titulo: "Jesus! Meu Rei!",
    musica: "Cânticos de Vitória, 10 / C. S. S. M. 526",
    categoria: "Louvor",
    estrofes: [
`Jesus! Meu Rei!
Sim, vive em meu coração,
Consola-me, conforta-me
Na minha tentação,
Jesus! Meu Rei!
Eterno Redentor;
Quereis saber quem Ele é?
Jesus! Meu Salvador!`
    ]
  },

  181: {
    titulo: "Senhor Jesus desejamos",
    musica: "Cânticos de Vitória, 35 / S. S. 533",
    categoria: "Louvor",
    estrofes: [
`Senhor Jesus, desejamos andar
Sempre contigo e p'ra Ti trabalhar
Guarda-nos sempre no Teu grande amor
Sempre contigo, Senhor.`,

`Sempre, sempre,
Sempre, sim sempre contigo Senhor
Sempre, sempre,
Sempre no Teu grande amor.`
    ]
  },

  182: {
    titulo: "Assim como o sol",
    musica: "Cânticos de Vitória, 43",
    categoria: "Louvor",
    estrofes: [
`Assim como o Sol
Ilumina a montanha,
Assim como a Lua
Ilumina a cabana,
Assim quero eu Senhor
Que ilumines minh'alma.`
    ]
  },

  183: {
    titulo: "Servos de Cristo",
    categoria: "Louvor",
    estrofes: [
`Servos de Cristo nós queremos ser,
P'ra ganhar a vida logo após morrer;
Sejamos Cristãos em todo o lugar,
Cristo nos promete, assim nos salvar.`,

`Sempre fiéis nós queremos ser,
Por Ele prontos a sofrer,
Com Jesus quero habitar,
Eternamente com Ele viver.`,

`Com tal galardão, não pode haver
Quem melhor faça, depois de morrer,
Bênção tão grande, quem a pode dar?
Só Ele tem poder para nos salvar.`
    ]
  },

  184: {
    titulo: "Demos glória",
    categoria: "Louvor",
    estrofes: [
`Demos glória, glória, glória,
Demos glória;
Demos glória, glória, glória,
Nós remidos demos glória ao Salvador:
Demos glória:
Para Si, nos resgatou,
Com Seu sangue nos lavou,
Nós remidos demos glória ao Salvador,
Demos glória,
Demos glória, glória, glória,
Nós remidos demos glória ao Salvador.`
    ]
  },

  185: {
    titulo: "Não terei temor",
    musica: "Cânticos de Vitória 39",
    categoria: "Louvor",
    estrofes: [
`Não terei temor; Cristo está comigo!
Sirvo-O com vigor em Seus passos sigo;
Na renhida luta contra o inimigo
Pela Sua graça, eu triunfarei.`
    ]
  },

  186: {
    titulo: "Da linda pátria",
    categoria: "Louvor",
    estrofes: [
`Da linda pátria estou bem longe;
Cansado estou.
Eu tenho de Jesus saudade;
Oh! quando é que vou?`,

`Passarinhos, belas flores,
Querem me encantar.
Oh, vãos, terrestres esplendores
De longe enxergo o lar!`
    ]
  },

  187: {
    titulo: "Foi grande amor",
    categoria: "Louvor",
    estrofes: [
`Foi grande amor Jesus morrer por mim,
À morte Se entregar,
Minha alma p'ra salvar.
Foi grande amor Jesus buscar-me a mim
P'ra me levar à glória, com Deus morar sem fim.`
    ]
  },

  188: {
    titulo: "Luz que me revelou",
    categoria: "Louvor",
    estrofes: [
`Luz que me revelou meu Salvador,
Paz infinda que vem do seu amor,
Gozo sem outro igual, graça celestial,
E poder sobre o mal, meu Deus me dá.`
    ]
  },

  189: {
    titulo: "Os que esperam",
    categoria: "Louvor",
    estrofes: [
`Os que esperam no Senhor renovar-se-ão;
Crescerão em vigor; subirão até às alturas;
Andarão sem fadiga, correrão e sem cansar;
Voarão com novas forças; como as águias serão.`
    ]
  },

  190: {
    titulo: "Em Jesus meditando",
    categoria: "Louvor",
    estrofes: [
`Em Jesus meditando
E tendo por fé a visão
Do Seu rosto santo e celestial,
Nossas vidas transformar-se-ão.`
    ]
  },

  191: {
    titulo: "Cercando o trono",
    categoria: "Louvor",
    estrofes: [
`Cercando o trono do Senhor
Meninos estarão -
Um coro cheio de fervor -
Que alegres cantarão,
Dando glórias, honras e louvores a Jesus.`,

`Com que motivo cantarão louvores a Jesus?
"Por sermos salvos",
Nos dirão, mediante a Sua cruz.
"Damos glórias, honras e
Louvores a Jesus".`,

`E quais meninos hão-de ter
Nos céus o seu lugar?
Aqueles que hoje querem crer
Em Cristo, e aqui andar
Dando glórias, honras e louvores a Jesus.`,

`Louvor fervente, sem igual,
Meninos cantarão,
Alegre culto cordial de
Eterna gratidão,
Dando glórias, honras e louvores a Jesus.`
    ]
  },

  192: {
    titulo: "'Stou certo, sim",
    categoria: "Louvor",
    estrofes: [
`'Stou certo, sim! 'stou certo, sim!
Que Cristo sente amor por mim!
'Stou certo, sim! 'stou certo, sim!
Que sente amor por mim!`,

`'Stou certo, sim! 'stou certo, sim!
Jesus morreu, morreu por mim!
'Stou certo, sim! 'stou certo, sim!
Jesus morreu por mim!`,

`'Stou salvo, sim! 'stou salvo, sim!
Pois meu Jesus, morreu por mim!
'Stou salvo, sim! 'stou salvo, sim!
Jesus morreu por mim!`
    ]
  }
};

// ---------- ÍNDICE EM PORTUGUÊS (na ordem do livro) ----------
// A ordem dos números abaixo é a ordem do índice do livro.
// Para mudar a ordem, é só mudar a ordem dos números.
const indicePt = [
  {
    titulo: "Índice dos hinos",
    numeros: [
      1, 19, 73, 102, 6, 110, 105, 13, 38, 44, 80, 116, 54, 17, 53, 79, 5, 27,
      111, 75, 36, 16, 39, 74, 107, 77, 72, 101, 21, 90, 95, 113, 104, 63, 50,
      62, 71, 28, 47, 65, 7, 2, 58, 92, 99, 37, 10, 8, 89, 66, 24, 112, 103,
      93, 48, 57, 29, 26, 97, 15, 40, 43, 32, 114, 109, 55, 84, 91, 83, 96, 81,
      23, 31, 22, 14, 88, 51, 42, 76, 59, 94, 85, 82, 61, 67, 52, 49, 33, 11,
      98, 4, 30, 41, 12, 70, 86, 78, 46, 25, 20, 68, 9, 45, 18, 115, 3, 34, 64,
      87, 56, 69, 60, 106, 35, 108, 100
    ]
  },
  {
    titulo: "Índice dos coros",
    numeros: [
      122, 123, 182, 124, 125, 126, 127, 128, 129, 191, 130, 131, 173, 184,
      186, 133, 134, 135, 136, 137, 138, 139, 140, 190, 157, 187, 141, 142,
      143, 132, 144, 175, 145, 146, 178, 180, 147, 188, 148, 149, 150, 151,
      185, 152, 153, 154, 155, 156, 172, 189, 158, 174, 177, 159, 160, 161,
      162, 163, 164, 165, 166, 181, 183, 192, 167, 168, 176, 169, 170, 171
    ]
  },
  {
    titulo: "Fora do índice do livro",
    numeros: [
      179
    ]
  }
];

// ---------- HINOS EM CHOKWE (201 a 612) ----------
// Os números são os do livro. O número 450 não existe no livro.
// "secao" aparece só no primeiro hino de cada parte do livro (no alto da letra).
const hinosChokwe = {
  201: {
    titulo: "Eswe twanyingika Yesu",
    musica: "G. B. 476. S. S. 505",
    secao: "Ya Kuhalisa",
    estrofes: [
`Eswe twanyingika Yesu,
Hamwe tumuhalisenu;
Chatutamba kumusela
Mbunge ni yeswe.`,

`Tuchimufumanyisenu,
Yeswe kakutuhashisa;
Kutuchi kahona, kachi
Twamufuliela.`,

`Fulielenu miaka yeswe,
Iye keshi kwalumuka;
Kechi kulihandununa
No, wakwafwila.`,

`A Mwene, tukwase kama.
Hanga tukulalaminye,
Ndo yetu mutuliwana
Ni Yena mwilu.`,

`Yeswe twafupa musono,
Twayivwila usona hano;
Ndo muyitusolokela,
Mba mutuhinga.`
    ]
  },

  202: {
    titulo: "Mbunge yami, chichimieka",
    musica: "G. B. 32. S. S. 1",
    estrofes: [
`Mbunge yami, chichimieka
Mwanangana wa mwilu;
Yami kule, mwana, swana,
Changutamba kwimba ngwo,
Halisenu!
Mwanangana wa mwilu!`,

`Utu wa kuzanga chenyi
Kuli atata mu lamba;
Chizechene atu Jenyi,
Hindu kakwawahisa:
Halisenu!
Mwene kakushishika!`,

`Kanatufungu chichize,
Eswe katunyingika;
Katukangayika Mwene,
Kweswe kakutwombola.
Halisenu!
Keke yenyi chawana!`,

`Mba, angelo mwimbilenu.
Nunatale Zambi pe;
Tangwa ni kakweji mwilu,
Ni akwa hashi eswe.
Halisenu!
Zambi yetu muwape!`
    ]
  },

  203: {
    titulo: "Tuhalisenu Zambi Tata",
    musica: "R. S. 36",
    estrofes: [
`Tuhalisenu Zambi Tata yetu,
Wechele ku kufwa Mwanenyi Yesu.
Aleluya! Ufumane! Aleluya! Ame,
Aleluya! Ufumane! Tuhuzulule.`,

`Tuhalisenu Spiritu ya pangu,
Yoze watunyingikishine mwe Kristu.`,

`Tuhalisenu Tata yetu Zambi,
Yoze watufupile ni vumbi lienyi.`,

`Tuhalisenu Mwana Zambi, Yoze
Ni manyinga Jenyi hatupemesa pe.`,

`Tuzalise to ni kuzanga, Mwene;
Mbunge jetu ni kahia mwilu jiwike.`,

`Muhalisenu, yenu kule jenyi;
Ngwenyi ngwo, Kumungwizaho nikawashi.`
    ]
  },

  204: {
    titulo: "Halisenu Yesu",
    musica: "R. S. 12",
    estrofes: [
`Halisenu Yesu mwe Mukwa kukula,
Zango lienyi tulifumanyise;
Vulie! Vulie! kakumuhalisa mwilu,
Jina lienyi tukalilundwoke.`,

`Ngwe kafunga Yesu mafunga nyenyi,
Ha yipaya maambata Mwene;
Yenu eswe, akwa usandu awape,
Halisenu! Ye miaso yihiohie.`,

`Halisenu Yesu mwe Mukwa kukula,
Hafwila milonga yetu eswe;
Vulie! Vulie! Iye ulamwino wetu.
Amuhachile ha mutondo, mbe.`,

`Mwene wetu hano wamwene lamba,
Mbimbo ayinjile chipangula;
Kamuwika amulelesele wate,
Iye Swana, mwe Mukwa kukumba.`,

`Halisenu Yesu mwe Mukwa kukula,
Akwa mwilu eswe amwimbile;
Yesu Mwene, Mukwa kuyula ku miaka,
Tumulemese helu lia eswe.`,

`Hanakumbu! eswe chambululenu.
Fuka liene Mwene halelesa!
Mukwa mwono, Yesu, ni woma hahwisa
Mukwa mwono, Yesu, Chilamwina.`
    ]
  },

  205: {
    titulo: "Mwe Zambi wa yuma",
    musica: "R. S. 49",
    estrofes: [
`Mwe Zambi wa yuma yeswe.
Ya mwilu ni hashi heswe,
Tunakusakwilila te.
Mukwa vumbi.`,

`Mba watwechelele Mwané,
Kutufwila yetu eswe;
Chawana Yena wechele,
Mukwa vumbi.`,

`Yize twakukwata yetu,
Twakuyitokesa pundu;
Utambule mbunge jetu,
Mukwa vumbi.`,

`Kuli Yena, wakutwaha,
Mwono ni tachi chawana,
Tukwase kama kuliecha.
Mukwa vumbi.`
    ]
  },

  206: {
    titulo: "Imba mwaso, mbunge yami",
    musica: "R. S. 30",
    estrofes: [
`Imba mwaso, mbunge yami,
Mukusakwilila Zambi;
Se hanakatwisa uhiso,
Ha homa ha usambiso.`,

`He homa ha usambiso,
He homa ha uhwimino;
Tusakwile Zambi hano,
Ha homa ha usambiso.`,

`Wangupulwile ku upinji,
Yachiza malenge a shili;
Hingunasambe musono.
Ha homa ha usambiso.`,

`Yitanga yami nambila,
Se Yesu ngunafuliela;
Nawahilila musono,
Ha homa ha usambiso.`,

`Se Yesu wahindukile,
Ni Zambi twahwima hamwe,
Twatwama ni shindakenyo,
Ha homa ha usambiso.`
    ]
  },

  207: {
    titulo: "Tusakwilenu lie Jina",
    musica: "G. B. 4. S. S. 203",
    estrofes: [
`Tusakwilenu lie Jina
Lia Kristu mwe Mwene;
Musenu che chipangula,
Mwe Mwene wa eswe.`,

`Vungu lia Izalele, ngwe
Kachihanda kamwe;
Mba mulemesenu eswe,
Mwe Mwene wa eswe.`,

`Ni yetu a mavungu nyi?
Ngwe chinatutambe,
Mulambulenu kawape,
Mwe Mwene wa eswe.`,

`Minyachi ni e mavungu,
Hano hashi heswe.
Mba tumuchichimiekenu,
Mwe Mwene wa eswe.`,

`Ni yetu mutukaswako,
Ku molu ja Mwene,
Eswe hamwe mutwimbila
Mwe Mwene wa eswe.`
    ]
  },

  208: {
    titulo: "Mukolo! Mukolo!",
    musica: "R. S. 25",
    estrofes: [
`Mukolo, Mukolo! mwe Yehova Zambi,
Mu ku chicha chimene twakukulemesa;
Mukolo, Mukolo! Wa vumbi, munene,
Zambi umuwika, atatu te umwe.`,

`Mukolo, Mukollo! a kusamba eswe,
Malitumbikila mu kukwononokena;
E tulayi a mwilu, no makuwayila,
Wapwile, hwoli, ni kumukapwa.`,

`Mukolo, Mukolo! chipwe mu milima,
Unaswame, akwa hashi kanda akumona;
Mukolo wawika, niumwe malitesa,
Ni tachi, ululi, mana wahiana.`,

`Mukolo, Mukolo! mwe Yehova Zambi,
Yeswe wayitangile yinakutohesa;
Mukolo, Mukolo! Wa vumbi, munene,
Zambi umuwika, atatu te umwe.`
    ]
  },

  209: {
    titulo: "Mbunga ya atu mwilu",
    musica: "R. S. 20",
    estrofes: [
`Mbunga ya atu mwilu mwali, a kwimbamba mwaso,
Wa kulemesa Yesu ni tulialia two.
Yoze ngwo, Watufupa, ni watukula;
Afumane! Achitohe! Ku miaka, Ame!`,

`Eswe kulu apihile ni majilo a shili,
Mba musono hatoma ku manyinga jenyi.
Mbunge ja yingulungulu jaha malipwisa;
Ni yitwamo maasela ya mianangana.`,

`Yetu akwa shili kevwe kuchi twalingile,
Kachi atoma wika waazangile?
Helu mututwala liji lia kusakwilila,
Mba akwo malilongesa mwaso kwimba.`
    ]
  },

  210: {
    titulo: "Kumungwimbila",
    musica: "R. S. 17",
    estrofes: [
`Kumungwimbila mwe Mwene,
Vumbi lienyi linene,
Ha kulusu yevwa lamba,
Hanga angutusule.`,

`Twimbilenu nikuwaha,
Mwene watukulile,
Te manyinga jenyi ene,
Atutomesene pe.`,

`Kumungwamba Sango liaha,
Ngwe yangwanda ku utoke,
Ni vumbi lienyi ni keke,
Chawana angukulile.`,

`Nakuchichimieka Mwene,
Se wakumbile kufwa,
Ni kwonwona shili yeswe,
Ni yeswe ya Satana.`,

`Ngwimbile mwe Mwene wami,
Zango lienyi ni vumbi,
Mu kufwa wapele mwono,
Hanga ngupwe niwenyi.`
    ]
  },

  211: {
    titulo: "Imbenu kuli Yehova",
    musica: "G. B. 10. R. S. 26",
    estrofes: [
`Imbenu kuli Yehova,
Yenu akwa hashi eswe;
Lingilenu ni kuwaha,
Kundamenu ni chiseke.`,

`Nyingikenu Iye Zambi.
Mwenawo watutangile.
Mukwa kutulisa, Iye,
Yetu tuli atu Jenyi.`,

`Wahililenu, njilenu,
Mu senge lia zuwo lienyi;
Imbilenu, sakwilenu,
Halisenu Jina lienyi.`,

`Mumu Yehova mupema:
Kuzanga chenyi chinene;
Iye Mukwa kushishika,
Ku miaka ni miaka yeswe.`
    ]
  },

  212: {
    titulo: "Ni liji lia kusakwila",
    musica: "R. S. 29. B. H. B. 169",
    estrofes: [
`Ni liji lia kusakwila,
Kristu mungumuhalisa;
Yenu akwetu, imbenu:
Mwene Yesu hanakumbu.`,

`Napwile mu utanguko,
Namba kutoka ni mwongo;
Liji liahetamo ndusu:
Mwene Yesu hanakumbu.`,

`Mwe mupi kakunguzeza,
Mazanga kunguzeyesa,
Ni Liji ngunamuhumu:
Mwene Yesu hanakumbu.`,

`Mba munguhetamo mwilu,
Kulifwa nenyi liakulu;
We uwape ni ulemu:
Mwene Yesu hanakumbu.`
    ]
  },

  213: {
    titulo: "Laula mbunge, tala Yesu",
    musica: "R. S. 488",
    secao: "Ya Kuwayila",
    estrofes: [
`Laula mbunge, tala Yesu
Meso je makomoka;
Tala mu uhenya watwama,
Yakuhimo milonga.`,

`Muze mu ululi weswe
Mwilu kanasoloka,
Ni manyinga kakulweza,
Ngiya ye ya kunjila.`,

`Amutwikile milonga,
Ye yeswe ha kulusu;
Zambi wamutwikileyo,
Chocho wakukulile.`,

`Zambi Mwene makutwala
Kuze kwa kwala mesa,
Ni kuwaha makulweza
Chihanda che chipema.`,

`Chikuma chino chipema,
Ndo ku miaka, ye yeswe;
Nichimwe muchikahasa
Kutuchiza kuli Iye.`
    ]
  },

  214: {
    titulo: "Zambi, twakusakwilila",
    musica: "R. S. 497",
    estrofes: [
`Zambi, twakusakwilila
Tangwa lino lia kuhwima;
Kuno tuli kumeso je;
Kuhalisa utukwase.`,

`Se Mwene watushikile,
Ngwenyi, Nukatwame hamwe;
Mba tuli ku mesa yenyi.
Kwiwuluka kufwa chenyi.`,

`Twakunyonga lamba lienyi.
Wevwile Yesu ha shili;
Shili yetu yeswe pundu,
Wambachile ha kulusu.`,

`Ha mbolo tunasakwila,
Musenge wa vinyu nawa;
Yize ya kutwiwulwisa.
Kufwa chenyi ni manyinga.`,

`Chamwenemwene wafwile,
Alioze wahindukile.
Ni wahilukile mwilu.
Mwene kumejila yetu.`
    ]
  },

  215: {
    titulo: "Kuchi, Zambi yetu",
    musica: "S. S. 230",
    estrofes: [
`Kuchi, Zambi yetu,
Wavwile mu mbunge
Kutwechela Yesu
Kufwa ha Kavwale?
Mwapwile vumbi linene,
Kumwecha atulamwine.`,

`Kuchi, Mwene Yesu,
Evwile mu mbunge,
Kukatuka mwilu
Hanga atukule?
Mwapwile vumbi linene.
Hali yetu waliechele.`,

`Kuchi, Zambi yetu,
Wavwile mu mbunge.
Kutuma Spiritu.
Atulembejeke?
Mwapwile vumbi linene
Watumine Spiritu ye.`,

`Chatutamba yetu,
Mbunge yeswe kwecha,
Kulemesa Yesu,
Ni kumusakwila.
Tukwase kumuwayila,
Ni kumuhalisa nawa.`
    ]
  },

  216: {
    titulo: "Mwene wetu, tunejila kuno",
    musica: "R. S. 948",
    estrofes: [
`Mwene wetu, tunejila kuno.
Mukulimona meso ni Yena;
Hano ni kwoko lia ufulielo,
Ku vumbi lie twalijikijila.`,

`Hano twafupa kulia ye mbolo,
Chinyingi cha mujimba wa Mwene;
Hano twakwiwuluka ku vinyu,
Manyinga a kujimuna shili.`,

`Shili hi yetu, ululi hi we,
Uhiso wetu, Yena wasamba;
Kashika twakuhwima mbunge pe,
Ni ululi we ni manyinga je.`,

`Kuya tukwete; ha kukatuka,
Yizulie yino kumayichiza;
Alioze Yena hehi wasala.
Lie Tangwa lietu, ni mwe Kafunga.`,

`Ni Yena hamwe twakutambuka,
Mu ungeji wetu wa hano hashi;
Hano kutuchi kulinduluka.
Se mwilu twakumona chifuchi.`,

`Mwene Yesu, twakusakwilila.
Unatutetekela mu jila;
Kasongo ketu, twakukukaula,
Ndo mwilu te mukatuhetesa.`
    ]
  },

  217: {
    titulo: "Tata yetu twakundama",
    musica: "G. B. 557",
    estrofes: [
`Tata yetu twakundama,
Mu lie Jina lia Mwané;
Yetu, ana je, twazanga
Kutwama kumeso je.`,

`Ku milonga hitwasamba,
Ku manyinga a Mwané;
Ni Spiritu watufumba,
Tata yetu, Jina lie.`,

`Kulu twachamanganyine,
Te kusuku ni Yena;
Alioze Yena ni vumbi,
Watwanjile ku utoke.`,

`Yena wakonekenene
Yetu yihungumuke;
Watuzukile ni zango,
Tupwe mwilu ni Yena.`,

`Ni mazalo a ulamwino,
Ku chitamba che twize:
Ni ku vumbi lie linene,
Hamwe tuwahilile;`,

`Twivwe Yena ngwe, Chatamba
Kuwahilila hamwe;
Nawana mukwa kutoka,
Wafwile, mwono akwete.`,

`Tata yetu, eswe mwilu
Kakuwahililamo;
Shimbu amona muli yetu
Mana, tachi ni zango.`,

`Kulutwe mba mutukaswa
Kumeso je nikwamba,
Vulie miaka yeswe Vulie!
Kuli Tata ni Mwana.`
    ]
  },

  218: {
    titulo: "A Mwene, tunakufupu",
    musica: "G. B. 42",
    estrofes: [
`A Mwene, tunakufupu,
Kumeso je tufukame;
Tumisa kama misayo,
Haliapwa utuwahise.`,

`Mba tunakusakwilila
Manyinga, e alemu te;
O hanatukundamisa,
Tusangalise Jina lie.`,

`Hanatunjisa mwe mwilu,
Yuma ya hashi yisale;
Twafupa kwivwa yeswe ye.
Kuzanga che ni vumbi lie.`,

`Ha huma lie akusele
Je mbimbo, ngwe chipangula;
Ni moko je, ni lumbu lie,
Tunafupu kukumona.`,

`Mu muno kundama kama,
Tukuse che chipangula;
Ni vumbi utuwahise,
Ni yetu tukuwayile.`
    ]
  },

  219: {
    titulo: "Ufumane Zambi",
    musica: "G. B. 540",
    estrofes: [
`Ufumane, Zambi,
Se hali yetu wechele Mwané,
Ngwe che chawana chahiana yeswe;
Ufumane, Zambi.`,

`Kechi kutwaha, nyi?
Se wechele kulu che chahiana,
Muze niumwe kamuzangile;
Kechi kutwaha, nyi?`,

`Yakunjika Mwana,
Kashika woma weswe wahola,
Ni manyonga akalu kaswama,
Yakunjika Mwana.`,

`Iya matuhisa?
Se Kristu yafwa mba yahinduka,
Atuhakwile kuli mwe Tata,
Iya matuhisa?`,

`Zambi wasambisa;
Vumbi lienyi mulialumuka nyi?
Mba iya mahasa kutuhisa?
Zambi wasambisa:`
    ]
  },

  220: {
    titulo: "Yesu, twakwiwuluka",
    musica: "77 76",
    estrofes: [
`Yesu, twakwiwuluka
Lamba lieswe lia Yena,
Ni yinyengo ya kufwa;
Yesu twakuwayila!`,

`Kavwale, ku Kavwale,
Ha kulumbama keke;
Mumu watuzangile;
Yesu, twakuwayila!`,

`Milima yafukile
Mutwe we, mba wafwile;
Chisalakanyi wate;
Yesu, twakuwayila!`,

`Yesu, unahinduka;
Shili wayijimuna;
Ku mahietu mutuya,
Yesu, twakuwayila!`,

`Kumutwivwa kulutwe,
Kandukenu, — liji lie;
Mwilu mutuya hamwe
Ni Yena mu uhenya!`
    ]
  },

  221: {
    titulo: "Kulita ni Maliji je",
    musica: "R. S. 485. & Lloyd",
    estrofes: [
`Kulita ni maliji Je
Ni mbunge kuzeya.
A Kristu Mwene, shiko lie,
Twakukwiwuluka.`,

`Ngesemane twiwuluke,
Ni lamba lie lieswe,
Kupinda che, manyinga je;
Twakukwiwuluka.`,

`Lie lamba watuvwilile,
Linene zango lie!
Kashika ni mbunge yeswe.
Mutukwiwuluka.`,

`Ni muze mukahiluka,
Mwe mu uhenya we,
Ngwe Mwana-Panga, mwe Mwene,
Mutukwiwuluka.`
    ]
  },

  222: {
    titulo: "Ha ye mbolo ni vinyu",
    musica: "B. H. B. 49 (Metro. 77 76)",
    estrofes: [
`Ha ye mbolo ni vinyu,
Ye yinyingi ya Kristu,
Ha maliji a mwilu,
Mwene, twasakwila.`,

`Mbolo ni vinyu tuhu,
Ye yilayi ya pundu,
Kuli Mwene ni mwilu,
Mwene twasakwila.`,

`E maliji atwale
Ku mutondo, Kavwale:
Ambe ngwo. Nukundame,
Mwene twasakwila.`,

`E maliji a mahietu,
A kutalikisako,
Ndo mungwiza lingenu,
Mwene, twasakwila.`,

`E, ndo meza, ye mbolo.
Che chizulie cha Mwene,
Yafwa mba yahinduka,
Mwene, twasakwila.`,

`E, ndo meza, musenga,
Ngwe manyinga a Mwene,
Ni liji ni mbunge pe,
Mwene, twasakwila.`
    ]
  },

  223: {
    titulo: "Nutalenu atu jenyi",
    musica: "G. B. 175",
    estrofes: [
`Nutalenu, atu jenyi,
Nukamone uhenya;
Talenu Mukwa chinyengo
Eswe kanafukama,
Vulie! Vulie!
Musenu chipangula.`,

`Vulie! Vulie! Mwene wetu,
Mwe Chitunu Yesu ngwo.
Mba wazezukile mwilu,
Mu uhenya mwalimo.
Vulie! Vulie!
Musenu chipangula.`,

`Amuchimbungwine atu.
Akekwine Mwene wo;
E asandu ni angelo,
Eswe kamulemesa;
Vulie! Vulie!
Musenu chipangula.`,

`Panjikenu, kule eswe,
Achi-ivwenu liji ngwo,
Mwene Yesu kanaleme,
Muno uwahililo;
Vulie! Vulie!
Musenu chipangula.`
    ]
  },

  224: {
    titulo: "Chilamwina chetu, Vulie!",
    musica: "S. S. 255. G. B. 175",
    estrofes: [
`Chilamwina chetu, Vulie!
Unatwama mu uhenya;
Mwilu e angelo eswe,
O kakukuhalisa.
Kuwatela!
Mwene, unatukula.`,

`Chilamwina chetu, Vulie!
Chipwe atu a hashi
Akulelesele, Mwene,
Haliapwa unaleme.
Kuwatela!
Mwene, unatufwila.`,

`Chilamwina chetu, Vulie!
Chipwe matusekesa,
Mutuwahilila lume,
Twaliendela ni Yena.
Kuwatela!
Hiunatutusula.`,

`Chilamwina chetu, Vulie!
Tweya washi, uyule.
Sambukila hashi yipwe;
Mutukemba ni mbunge.
Kuwatela!
Hiunatulamwina.`
    ]
  },

  225: {
    titulo: "Twajingilika fuka",
    musica: "R. S. 626",
    estrofes: [
`Twajingilika fuka, Mwene Yesu, hi lie,
Nikuwaha mu mbunge, twalá chiyulo che,
Ni twakuwahilila kumona zango lie,
Ku mikanya ya kufwa, ndo ku uhenya we.`,

`Twewuluka luyinda wa mbunge ye, Mwene,
Muze mikanya yeswe yalangumukine,
Yachupika mu kufwa, Yena Mukwa keke,
Manyinga je wechele, hali yetu eswe.`,

`Yena wahindukile. lamba lie hiliahwa;
Watuvwilile kufwa, kuchi kafwa nawa;
Shili, kufwa ni lamba, yeswe yahwa pundu,
Ni twakuwahilila ni Yena, Chitunu.`,

`Se atuchupikile mu kufwa che, Mwene.
Ni Yena twahinduka, ni kwivwa chiseke;
Ni kuka lia manyinga unatulamwina;
Hamwe ni Yena Mwene ngwe ngeji mutwenda.`
    ]
  },

  226: {
    titulo: "Ha kunyonga kufwa",
    musica: "R. S. 573",
    estrofes: [
`Ha kunyonga kufwa cha Yesu
Chize amwene ha kulusu;
Chakoka kulilelesa,
Kulichichimieka kenu.`,

`Ni chize mungulisamba,
Kufwa cha Kristu, Zambi yami;
Yilelu yangupemena,
Mungwecha ku manyinga Jenyi.`,

`Ku mutwe, moko ni molu.
A kumusulumiokena.
Mujimba ngengu, chipupu,
Cha vumbi, chinge ni lamba.`,

`Ya hashi yeswe kachi te
Ya yami, ya kulambula,
Mulambu hindu ukepe.
Kuuchi kamuhashila.`,

`Kuzanga chenyi chinene,
Changutamba kulisela
Ni mbunge ni mwono weswe,
Kapinji kenyi wa miaka.`
    ]
  },

  227: {
    titulo: "We mutwe autuwile",
    musica: "R. S. 68",
    estrofes: [
`We mutwe autuwile
Ni mbimbo jisasu,
Wazala uhenya unene;
We mutwe wa Kristu.`,

`Kuwaha cha eswe mwilu,
Ni cha yetu nawa;
Usolole kuli yetu
Kuzanga cha Yena.`,

`Kulusu ye ni lie lamba,
Hali yetu pundu;
Yeswe yapwile milima,
Haliapwila pangu.`,

`Lamba lie lieswe hiliahwa.
Uli mu uhenya pe,
Hamwe twakulishimwinya,
Twatala kwiza che.`,

`Hali yetu kulusu ye,
Mwono ni kuwaha;
Chitapo chamwenemwene.
Chatela ku miaka.`
    ]
  },

  228: {
    titulo: "Mukwa yinyengo, Mwene",
    musica: "R. S. 89",
    estrofes: [
`Mukwa yinyengo, Mwene,
Mwana Zambi wejile,
Hanga atulamwine;
Aleluya! Chilamwina!`,

`Atu amukekwine;
Hali yami wahile,
Hanga angusambise;
Aleluya! Chilamwina!`,

`Yetu twakulichisa,
Yesu wakulinanga,
Watwechelele, kuka;
Aleluya! Chilamwina!`,

`Amuzundwile kufwa,
Mba wambile, Hichahwa
Mwilu mwali haliapwa;
Aleluya! Chilamwina!`,

`Kumeza Mwanangana;
Kule jenyi matwala;
Mba kumutwimba nawa,
Aleluya! Chilamwina!`
    ]
  },

  229: {
    titulo: "Manyinga a yitapo",
    musica: "R. S. 217. G. B. 287",
    estrofes: [
`Manyinga a yitapo.
Atehukineko,
Kafwikile kukukila
Ana a Izalele.`,

`Kristu Mwana-panga,
Shili yatuchiza,
Ku mulambu wa manyinga,
Alemu ahiana.`,

`Ni ufulielo tuse
Kwoko ha mutwe we,
Ni mbunge jetu jazeya,
Tulishikishiile.`,

`Yilemu ya shili
Watumbachilile.
Ha mutondo wa luyinda,
Hali yetu eswe.`,

`Twakuwahilila,
Uhiso unahu;
Tufumanyisenu Mwene.
Kuli lye twimbenu.`
    ]
  },

  230: {
    titulo: "A Zambi ya vumbi",
    musica: "B. H. B. 185",
    estrofes: [
`A Zambi ya vumbi,
Ni hamu tuneza!
Ni Kristu tuli ni yinji,
Se katulamwina;
Tunakuwayila pundu,
Nikwiwuluka mwe Kristu.`,

`Haliapwa woma, ka,
Twize ku meso je;
Ni sambukila twakwivwa,
A Mwene, zango lie!
Hitunawane ni Zambi,
Kristu hakumba mwe mupi.`,

`Upeme wa Mwene,
Uzalo uwape!
Hiunatuhandununa,
Uwahililo we.
Watulanjile ni ndando,
Tuneza ni uhaliso.`
    ]
  },

  231: {
    titulo: "Tunaswila kuno",
    musica: "R. S. 216",
    estrofes: [
`Tunaswila kuno.
Vumbi liatukoka,
Tulienu mbolo ni vinyu,
Mukumwiwuluka.`,

`Kuno Zambi kwali,
Mukutulongesa
Manyonga a mbunge yenyi,
Zango hali yetu.`,

`Mbunge jetu ja tó;
Twamusakwilila
Upeme wa keke yenyi.
Kuyema cha vumbi.`,

`Mu mbolo twamona
Chizulie cha Mwene.
Mujimba wenyi chitapo,
Ha shili wafwile.`,

`Ye vinyu kuno ngwe
Manyinga ja Yesu,
Yasolola che chinyingi.
Zambi hatukula.`,

`Mutuheta mwilu,
Kuhalisa hindu,
Mutwimbila Mwene wetu.
Ku miaka ni miaka.`
    ]
  },

  232: {
    titulo: "Ngwetu, e manyinga alemu",
    musica: "R. S. 399",
    estrofes: [
`Ngwetu, e manyinga alemu.
Mwene wechele,
Muze, hanga atukule,
Wafwile.`,

`Ngwetu, e manyinga alemu,
Manyinga a Yesu.
Hamwangana hali yetu.
Angengu.`,

`Ngwetu, e manyinga alemu,
A kutukula,
Katupemesa ni wano,
Ku miaka.`,

`Ngwetu, e manyinga alemu,
A kutomesa;
No mwe mupi kanapeme,
Kanawa.`,

`Ngwetu, e manyinga alemu.
A kutunjisa,
Kumeso ja Mwanangana.
Woma ka.`,

`Ngwetu, e manyinga alemu,
A Mwene, bi nye,
Eswe kanamono pundu,
Zango lie.`
    ]
  },

  233: {
    titulo: "Iya ku Mbeteleme",
    musica: "R. S. 34. S. S. 66",
    estrofes: [
`Iya ku Mbeteleme.
Atu awayilile?
Iye Yesu Mwene wetu,
Iye Chilamwina chetu,
Mwanangana ni Mwene,
Vulie! tumuwayile.`,

`Iya ha ye kulusu,
Wafwile hali yetu,
Iya hanahinduka,
Mba ni mwono katwama?
Iya ngwenyi, Mungwiza.
Atu jami mukwanda?`
    ]
  },

  234: {
    titulo: "Yesu wapombele",
    musica: "R. S. 352. S.S. 152",
    estrofes: [
`Yesu wapombele mu fuka lienyi,
Machitata tangwa ahinduke.`,

`Mwene wahindukile,
Nikukumba akwa kole eswe;
Wahwishile tachi ja milima pwi
Mu lie pangu Mwene wanjililile
Ni mwono; kanasambe!
Kristu wahindukile!`,

`Lie fuka afungile chamokomoko,
Yinyingi ha liwe ya uhuka wo.`,

`Kufwa chahonene kuzuka Mwene.
Jila Mwene wami wapulile.`
    ]
  },

  235: {
    titulo: "Manyinga a yitapo",
    musica: "B. H. B. 171",
    estrofes: [
`Manyinga a yitapo.
Mwakono akuhi;
Kuyilumba chakuhi nawa,
Kufwinjila kenu mwishi;
Se manyinga eka ahichile,
Akolo, atela kutomesa mbunge.`,

`Twakusakwilila
Manyinga a Mwané;
Manyinga a usambiso,
O atupemesene pe.
Chipwe lamba, ni kufwa ni shili,
Ni mwe Satana nawa wamukumbile.`,

`Twakusakwilila
Vumbi lie ngwe sanga,
Linene mukujimuna
Ye shili yeswe yahiana.
Tata, Mwana, ni Spiritu hamwe;
Tusakwile Zambi, atatu te umwe.`,

`Twakusakwilila
Chize twafuliela;
Twalijikijila nacho,
Ndo che chimene mu kucha;
Ha lamba chatuvwisa kuwaha.
Ngwe kwota mwalwa muze hahwa malelwa.`,

`Twakusakwilila
Chipangula chetu;
Se muchikalindujoka,
Cha mwono ni cha uhenya;
Cha mbwika, ngwe chitwamo cha Zambi,
Cha wanangana wenyi ni wa Mwanenyi.`
    ]
  },

  236: {
    titulo: "Yesu, manyinga a Yena",
    musica: "R. S. 312. S. S. 177",
    estrofes: [
`Yesu, manyinga a Yena,
Mazalo a kungufuka;
Ni ululi we nalisamba,
Chikuto chami cha uhenya.`,

`Ha tangwa lia upatwilo
Ku songo, mungukamana,
Ni shili ka, chipwe woma,
Chipwe sonyi kumeso je.`,

`Milonga yeswe nahila,
Wakuhi kungusumayo;
Ni kufwa kumunguchina,
Ha kuhinduka cha mwono.`,

`Mwene wami, nasakwila,
Mungusakwila ku miaka;
Lie vumbi lia kusoloka,
Liatela kungukukila.`,

`Mwene Yesu, musono akwo
Evwise kama lie Sango;
Ku manyinga hanga asambe,
Ni ululi we azale.`
    ]
  },

  237: {
    titulo: "Malenge jami a shili",
    musica: "B. H. B. 152",
    estrofes: [
`Malenge jami a shili hapatuka,
Natusuka:
Tumuchichimiekenu vumbi lienyi.
Wangufwila.`,

`A kufwa! chichi kukuvwila woma,
Ngunasambe:
Yesu watehwine manyinga jenyi.
Ngengu hashi.`,

`E ngwo! Yesu wanguvwilile lamba,
Lia kuhiana!
Jila ya mwono Iye wapulile,
Kahinduka.`,

`Kahinduka! itenu lie Sango, akwetu;
Mwilu mwali!
Ni yetu hamwe nenyi twahinduka.
Tunasambe.`,

`Twatwaminyina Mwene kusoloka,
Ngwe mutumbu;
Lie pangu lienyi liatuminyikina
Ha ufuku.`
    ]
  },

  238: {
    titulo: "Che kuwaha nakuchivwa",
    musica: "G. B. 373",
    estrofes: [
`Che kuwaha nakuchivwa
Mushi lia kulusu ye;
Sambukila ni chiseke,
Kakungwaha, mwe Mwene.`,

`Kuno ngunahwimi pundu,
Mumu hangusambisa;
Ngunamono ulamwino,
Mumu hamuhindwisa.`,

`Vumbi linji wanguhele,
Muze wangufwilile,
Changutamba kusakwila
Ni kumwaha ye yeswe.`,

`Mbunge yami yiwayile
Yoze wangukulile:
Mwimbile ni miaso yinji.
Milambu ngumwechele.`
    ]
  },

  239: {
    titulo: "Mwene, ngunakuwayila",
    musica: "Y. L. C. 168",
    estrofes: [
`Mwene, ngunakuwayila,
Se wangufwilile;
Mu mbunge yami nanyonga
Lamba lia Kavwale.`,

`Ngwiwuluke Ngesemane,
Luyinda ungunyongese,
Ngwiwuluke kuzanga che
Kuze ku Kavwale.`,

`Nakutala ku fuka lie,
Kushimo haliapwa.
Ngusenye, ngukulambule.
Se vumbi lia Yena.`,

`Ngupwe ni mbunge yipema,
Ya kukaula pundu,
Chipwe manguhungumiona,
Munguwaha hindu.`,

`Mwene, kuzanga cha Yena
Chikangushinjeke
Kutwala ni kwambujola
Liji lia Kavwale.`
    ]
  },

  240: {
    titulo: "Chikalakala cha hina",
    musica: "B. H. B. 283",
    estrofes: [
`Chikalakala cha hina
Ndusu chapulika;
Mba ku Chitwamo cha vumbi,
Yesu kanamana.`,

`Manyinga a kusapwila
Kulutwe lia ngunja,
Ni yito yenyi, yinyingi.
Chitanga hichahwa.`,

`Ngwenyi, Hichamanunuka,
Kuze ku mutondo;
Mwe Hako lye Haliapwa,
Ku meso ja Tato.`,

`Cheswe hichahwa twahwima,
Chakola ku miaka;
Iye Chitapo, kuli Iye
Twanjila muchima.`,

`Mba hamwe tweche milambu
Ku Jina lia Kristu;
Kulemba chetu ni mimbo
Yizezuke mwilu.`
    ]
  },

  241: {
    titulo: "Yesu Kristu wafwile",
    musica: "S. S. 158",
    estrofes: [
`Yesu Kristu wafwile, Aleluya!
Hanga atulamwine. Aleluya!
Mu fuka wapombele, Aleluya!
Mwene wahindukile. Aleluya!`,

`Mwaso twakumwimbila Aleluya!
Yesu mwe Mwanangana, Aleluya!
Lamba watuvwilile Aleluya!
Chocho katulamwina. Aleluya!`,

`Ha kulusu wafwile, Aleluya!
Shili ayichijile. Aleluya!
Iye Swana ya Mwilu, Aleluya!
Mukwa uhenya mwe Yesu. Aleluya!`,

`Zambi twakuhalisa Aleluya!
Vumbi linji watwaha. Aleluya!
Tusakwilenu helu, Aleluya!
Tata, Mwana. Spiritu. Aleluya!`
    ]
  },

  242: {
    titulo: "Halinga chitanga",
    musica: "G. B. 696. B. H. B. 268",
    estrofes: [
`Halinga chitanga
Cha kutulamwina;
Hasela ululi,
Nawo kutujika;
Zango lia kutuwahisa,
Linatuhete ku miaka.`,

`Chikolo chawashi,
Jila yino yaha,
Yahweka kanawa,
Ni zango ni mwalwa;
Muma musandu twanjila.
Hanga tutwame ku miaka.`,

`Hatwama ha ngunja,
Sasendote kapwa;
Manyinga alemu
Anatupemesa;
Ni hamu mutukundama,
Woma hanaukatwisa.`,

`Kuli Mwana-panga
Tumwehe ulemu:
Yafwa, yahinduka.
Ni katwama mwilu,
Yatuzanga, yatukula.
Hatupwisa wanangana.`
    ]
  },

  243: {
    titulo: "Mwene Yesu, kuli Yena",
    musica: "B. H. B. 140. R. S. 48",
    estrofes: [
`Mwene Yesu, kuli Yena,
Chiseke twakutambula,
Tweya, tuhwimise mbunge,
Ya Yena utunyongese;
Tukwase ha kukutala.
Yena, wakutuyukisa.`,

`Yuma ya hashi yahona
Mbunge jetu kukuchiesa;
Se Sango lie twapanjika,
Yuma yikwo hitwambila;
Mwilu mutukakumona,
Yena, wakutuwahisa.`,

`Mwilu Yena watumwene,
Ni yipi yatulumbwile;
Wejile mukutufwila,
Watwaha mwono wa miaka;
Kashika twakusakwila
Yena, wakutusambisa.`,

`Ndo tangwa mukatwijila,
Twazanga kwononokena
Maliji je, nikumbila
Shili ya kutupihisa;
Hanga tulifwe ni Yena,
Mwene, wakutupemesa.`
    ]
  },

  244: {
    titulo: "Nafwila Jina lia Yesu",
    musica: "R. S. 485",
    secao: "Ya Kuchichimieka Mwene",
    estrofes: [
`Nafwila Jina lia Yesu,
Nakulilemesa,
Ngwe mwaso mu matwi jami,
Lia kungupemena.`,

`Lialweza zango lia Mwene,
Masoji nawa ka.
Liangukoka kufuliela,
Ni woma kumbila.`,

`Lie Jina Yesu, nafwila,
Nafwila kulivwa,
Ulemu walio nahona
Weswe kwambulula.`,

`Lie Jina lino ngwe vumbi,
Lia kulembejeka;
Mu jila lianguwahisa,
Mwilu liangutwala.`,

`Muze ni akwa usandu,
Ni shili nawa ka;
We waso waha mungwimba,
Wa zango lia Yesu.`
    ]
  },

  245: {
    titulo: "Jina lia Yesu lipema",
    musica: "R. S. 4",
    estrofes: [
`Jina lia Yesu lipema,
Nafwila kulivuluka,
Mumu ngunevu kuwaha,
Jina lia Mwene Yesu.`,

`Yesu, Jina lipema,
Yesu, tangwa ha tangwa.
Yesu, twambujolenu
Jina lia Mwene Yesu,`,

`Lie Jina lienyi linene.
Mungulivuluka kweswe;
Lia kunguhwimisa wate,
Jina lia Mwene Yesu.`,

`Ngunafwila Jina lienyi,
Liawahisa mbunge yami;
Lie Jina liahiana eswe,
Jina lia Mwene Yesu.`,

`Akwetu, tuhalisenu
Lie Jina lia Mwene wetu;
Mba mutuhalisa mwilu
Jina lia Mwene Yesu.`
    ]
  },

  246: {
    titulo: "Yesu, Kasendo kami",
    musica: "R. S. 753",
    estrofes: [
`Yesu Kasendo kami,
Mwanangana Iye;
Wahiana eswe hashi,
Ngunazange Mwene.`,

`Yesu, Yesu,
Kasendo kami Yesu;
Niumwe weka wa kuyukisa,
Ngwe mwe Kasendo Yesu.`,

`Nyi Satana mazeza.
Yesu hehi mapwa;
Liji lienyi lipema
Woma kukatwisa.`,

`Mwene kakutuzanga.
Kuzanga chahiana;
Kafunga wa kukwasa
Alelu kukumba.`
    ]
  },

  247: {
    titulo: "Mwe Zambi Yehova",
    musica: "R. S. 274",
    estrofes: [
`Mwe Zambi Yehova hanalakenya,
Kulamwina waze mamufuliela.`,

`Aleluya! hichahwa,
Yami hinafuliela,
Ku manyinga a Yesu kangulamwina.`,

`Kachi nevwa kuswalajala ni mwongo,
Hindu Yesu mangufunga ndo ku songo.`,

`Wa akwetu anji kanatwama mwilu,
Maliwana nikwimbamba kuli Yesu.`,

`Ana akepe kanajingilika Mwene,
Nikuwahilila ni mwaso wa keke.`,

`Mba kulutwe mutukalifutula no,
Nikulemesa Yoze watufwilile.`
    ]
  },

  248: {
    titulo: "Muchima lia mbunge yami",
    musica: "R. S. 697",
    estrofes: [
`Muchima lia mbunge yami
Yesu kakutwamamo,
Ngunevu liji lia vumbi,
Muli mwene hwimako.`,

`Nguli ni Mwene Yesu,
Nguli ni Mwene Yesu,
Kashika ngunayuku.`,

`Hanji yuma hano hashi
Nakuyindama nayo,
Yesu kakunguyukisa,
Mbunge mawahisayo.`,

`Chipwe hano munguswala.
Chichi kunenganyana,
Hindu Mwene mangunyonga,
Neye manguhwimisa.`
    ]
  },

  249: {
    titulo: "Mwene Yesu, Vulie! Vulie!",
    musica: "R. S. 277",
    estrofes: [
`Mwene Yesu, Vulie! Vulie!
Vumbi wanguvwilile.
Kumungukuchichimieka,
Mumu wanguzangile.`,

`Tambula! Tambula!
Mbunge yami tambula.`,

`Zambi Tata wangumwene
Nikutwema mu shili.
Hindu Yesu wamwechele
Angukule ku upinji.`,

`Vumbi lie linene!
Mumu wangukulile.`,

`Yami napwile kandaka,
Hindu wanguzangile.
Wangukulile ni vumbi.
Wangupwisa ngwe mwané,`,

`Haliapwa ngunatá;
Wangupwisa ngwe mwané.`,

`Mwene. twakusakwilila
Yeswe watulingile.
We ulamwino watwaha
Hamwe ni Spiritu ye.`,

`Uhenya twakwaha
Mumu watulamwina.`
    ]
  },

  250: {
    titulo: "Mu wenyi kwenda",
    musica: "Brilho Celeste. S. & S. 582",
    estrofes: [
`Mu wenyi kwenda ndo ha milundu.
Ni mu mihwahwa, hindu pangu:
Kristu mayaya hamwe ni yami,
Nguli ni yenu, ngwenyi Yesu.`,

`Uhenya kwilu, uhenya kwilu,
Zalisa mbunge yami, mwané:
Aleluya nguye nikwimba.
Kristu niwami, Vulie! Vulie!`,

`Chipwe milima yeza kufuka,
Mwe Chilamwina mangukwasa;
Iye lie Pangu kulichi kahwa,
Hamwe ni yami kumayaya.`,

`Pangu lipema lia kutemwina
Ku shimbo jami ndo ku mahio;
Mungumukaula hehi, Kafunga,
Vulie kumwaha ha ulamwino.`
    ]
  },

  251: {
    titulo: "Kuzanga che chahiana",
    musica: "S. S. 620",
    estrofes: [
`Kuzanga che chahiana chinyingi,
Mwene Yesu, Chilamwina chami;
Alioze mbunge yami yafupa
Che kuwaha cha zango lie wika.
Kunyingika.`,

`Kuzanga che maliji chahiana,
Hindu, Mwene, ungukwase kama,
Mivumbo yami yikambulwile
Eswe maliji je apema pe,
Matangwa eswe.`,

`Kuzanga che chahiana malilu,
Ni sonyi jeswe ja ye kulusu;
Kufwa chahonene kujimuna
Lie fuji lia vumbi lia ku miaka;
Nguzalise.`,

`Muze, Mwene, mungukakumona,
Watwama ha ngunja ya uhenya,
Mungukanyingika kuzanga che,
Kutoha, kusuha, ni unene.
Yami ngwimbe.`
    ]
  },

  252: {
    titulo: "Umwe wa kuhiana eswe",
    musica: "R. S. 108 S. S. 65",
    estrofes: [
`Umwe wa kuhiana eswe,
Kanazange.
Kanazange nyenyi eswe,
Kanazange.
Nyi akwetu matumbila,
Nyi makwasa, nyi machinda,
Hindu yono keshi kwonga
Kanazange.`,

`Mwono te kumunyingika,
Kanazange.
Chize hanalingi, nyonga,
Kanazange.
Ni manyinga hatulanda,
Mba mu puya hatufupa,
Kwe ku limba hatuneha,
Kanazange.`,

`Yesu mwe Kasendo Iye,
Kanazange.
Kakwechacha ye yiwape,
Kanazange.
Mba kuwaha ha kumwivwa.
Hehi nenyi nikutwama,
Kujamina hali Iye,
Kanazange.`,

`Mwene kakukonekena,
Kanazange.
Kakuchinda akwa kole.
Kanazange.
Ye yiwape matumwesa,
Ni kweswe yipema wika.
Ndo ku uhenya matutwala,
Kanazange.`
    ]
  },

  253: {
    titulo: "Mwe Yesu ngunamono",
    musica: "R. S. 281",
    estrofes: [
`Mwe Yesu ngunamono.
Mwana-panga Iye,
Ni shili yami yeswe
Wangumbachilile.`,

`Ku uhiso wami nawa,
Wangusambishile,
Se ku manyinga jenyi,
Hangutomesa pe.`,

`Yesu mwe Mwene wami,
Nalembela yeswe,
Wahindwisa musongo,
Ni kukula mbunge.`,

`Chinyengo ni yilemu.
Nayecha kuli Iye,
Wachiza yipi yeswe,
Angulembejeke.`,

`Nakuhwimisa mbunge
Hali Yesu Mwene;
Kakungukangayika,
Nawaha muli Iye.`,

`Nafwila Jina lienyi,
Chilamwina, Mwene,
Ngwe lupembo mupema
Jina lienyi lipwe.`,

`Ngunazange kulifwa
Ni Yesu mupema;
Wa vumbi ni wa zango,
Musandu wa Tato.`,

`Nazanga kupwa nenyi.
Mu uhenya wa mwilu
Ni kwimba ni asandu
Kulemesa Yesu.`
    ]
  },

  254: {
    titulo: "Yesu, ngunakufuliela",
    musica: "R. S. 399",
    estrofes: [
`Yesu, ngunakufuliela,
Mba Yena wika;
Mwono wa ku miaka yeswe,
Nafupa.`,

`Ku ukonekeno wa shili,
Nakufuliela;
Keke ni vumbi lia Yena
Nazuka.`,

`Kungutomesa ku yipi,
Nakufuliela;
Ku manyinga je nazanga
Kutoma.`,

`Kungutwala matangwa eswe,
Nakufuliela;
Yuma ye yeswe yipema
Mungwaha.`,

`Kungukolesa mu jila,
Nakufuliela;
Mungukufuliela wika
Ndo miaka.`
    ]
  },

  255: {
    titulo: "Yesu, unanguzange",
    musica: "R. S. 428",
    estrofes: [
`Yesu, unanguzange,
Muli Yena nguswame,
Nyi chinyengo kuchili,
Ni lamba ngunapinji:
Ni muze manguzeza.
Kundama, Chilamwina;
Mwilu ungusongwele,
Mbunge yami tambula.`,

`Che chiswamo chakuhi
Cha mbunge yami yipi,
Shina mu manyinga je
Ngunatomo pelele.
Yena, ngunafuliela,
Mwene wami wa miaka,
Ndo mungunjila mwilu.
Ngufunge kama, Kristu.`,

`Vumbi lie kuliakwoka
Shili yami kuchiza;
Musono ngunasambe,
Mu mbunge ngunawaha:
Fuji lia mwono, Yena.
Pwila yeswe kuhwisa;
Spiritu angufumbe
Upale wa Liji lie.`
    ]
  },

  256: {
    titulo: "Mushi nguli lia mapulwa",
    musica: "S. S. 541",
    estrofes: [
`Mushi nguli lia mapulwa ja Zambi
Kumangufunga matangwa eswe;
Ngunafuliela Yesu Mwene wami,
Nguli niwenyi, wangukulile.`,

`Mushi nguli, ngunahwimi.
Iya matuhandununa?
Mushi nguli lia mapulwa jenyi,
Muze kuswama ndo miaka.`,

`Mushi nguli lia mapulwa ja Zambi.
Iye Mukwa kungulembejeka.
Chichi kuchikima mu mbunge yami,
Hamwe nenyi ngunawahilila.`,

`Mushi nguli lia mapulwa ja Zambi,
Tangwa ha tangwa nikuswamamo:
Kashika woma wa yipi wakuhi,
Makanguhwimisa ndo ku songo.`
    ]
  },

  257: {
    titulo: "Vumbi lia kuhiana helu",
    musica: "R. S. 32. S. S. 161",
    estrofes: [
`Vumbi lia kuhiana helu
Lia milonga ye yeswe,
Zango lienyi hiliahiana;
Limbenu, kule eswe!
We uhenya!
Mu mbunge ngupukune.`,

`Chika muchikatuchiza
Kuli Kristu, mwe Mwene?
Muli Iye haliapwila
Eswe tuli atu je.
Miaka yeswe!
Mwe mu moko ja Mwene.`,

`Nyi maswana a Zambi twapwa;
Hamuwika ni Mwene;
Ngwo, Uhaliso wa miaka
Ukapwe ku Jina lie.
Twapwa hamwe!
Hamwe ku miaka yeswe.`
    ]
  },

  258: {
    titulo: "Mbunge yami, panjika",
    musica: "R. S. 565. S. S. 365",
    estrofes: [
`Mbunge yami, panjika
Kuli mwe Chilamwina;
Kanakuhula ngwenyi,
Mba unanguzange nyi?`,

`Funge nakutuswile,
Mweji nakuwukile;
Watoka nawanyine,
Meso nalawishile.`,

`Pwo mahichika mwana?
E, mahasa, Yami ka;
Chichi kukwehukako,
Ndo mwilu munjilamo.`,

`Zango liami liahiana,
Kulichi kwalumuka;
Liakumba yuma yeswe,
Zango lia miaka yeswe.`,

`Ku songo lia Jila ye,
Mwilu mu uhenya pe;
Mukatwama ni Yami,
Mba unanguzange, nyi?`
    ]
  },

  259: {
    titulo: "E mukwetu, unamono",
    musica: "R. S. 5. S. S. 745",
    estrofes: [
`E, mukwetu, unamono lamba, nyi?
Ni mulungajala ni luyinda, nyi?
Nyonga, walule ye yiwape yinji,
Mba mukomoka chize hanalingi.`,

`Alulako yiwape yeswe,
Nyonga, mba waluleyo yeswe;
Yeswe Zambi hanayilingi,
Mba mukomoka ha vumbi lia Mwene.`,

`Unaleme mumu yipikalo ye?
Ni mutondo unaleme naye, nyi?
Nyonga, walule ye yiwape yinji.
Mba mwopwa nikwimba miaso ye yinji.`,

`Mba mutala akwo ni ye yikumba yo.
Chilakenyo cha chihinga nyongaho:
Nyonga, walule ye yiwape yinji.
Ku mahienu mwilu, fweto ye yinji.`,

`Mba mukachi ka ye jita uliko:
Kanda ulifwita, Zambi kwaliko:
Nyonga, walule ye yiwape yinji,
Zambi Mwene makakukwasa kanji.`
    ]
  },

  260: {
    titulo: "Yesu, Mukwa kungukula",
    musica: "G. B. 175. S. S. 255",
    estrofes: [
`Yesu, Mukwa kungukula,
Jina lie lipema pe:
Yena wika mu uhenya,
Jina lie linaleme.
Wangukula!
Hiunangulamwina.`,

`Mu malowa natwemene,
Funge ya mwe Satana;
Yangutwala yoze mwene,
Ndo mwe Kristu wejile.
Kangukula!
Yesu wangupulwile.`,

`Te niwami ndo ku miaka,
Kasendo kami, Mwene!
Zambi Mwene, mba niwami.
Jina lipema wate.
Kangukula!
Iye wangukulile.`,

`Muze mwilu mu uhenya
Mungumona ni meso;
Chocho kulifwa ni Yena,
Munguwahililamo.
Wangukula;
Mungukakuhalisa.`
    ]
  },

  261: {
    titulo: "Mwe mushi lia kulusu",
    musica: "G. B. 448",
    secao: "Kwenda cha mukwa Kristu",
    estrofes: [
`Mwe mushi lia kulusu
Nafwila kumana;
Chihuhumuke cha liwe
Linene mu puya.`,

`Lie zuwo lia kuswamamo,
Kuhwima mu jila,
Kuchina mwalwa ha muchima,
Ni yeswe ya kupiha.`,

`Mba muno ngunawaha,
Ngwe anji musono,
Se vumbi linasoloka,
Ni we usambiso;
Ngwe Zambi walotesele
Yakomba chipupu.
Chocho kulusu kuli yami
Yapwa ndalo ndo mwilu.`,

`Ha kulusu ya Yesu
Namona ku mbunge,
Mujimba wa Mwene wami,
Te wangufwilile;
Ngunasela shindakenyo,
Ni ngunakomoka,
Nguli mutu wamokomoko,
Neye kakunguzanga.`,

`Mwe mushi lia kulusu,
Shinaho kutwama,
Changutamba kumuvwisa
Chiseke ni uhenya.
Yeswe hashi muyikahwa.
Kusala nichimwe;
Ku shili ngunevu sonyi.
Nalisamba kuli Iye.`
    ]
  },

  262: {
    titulo: "Cha kutuwahisa",
    musica: "R. S. 946",
    estrofes: [
`Cha kutuwahisa,
Kulikata chetu,
Chize cha kutuwanyisa,
Chili ngwe cha mwilu.`,

`Kumeso ja Tata,
Twakulemba wate;
Mba yipi hanji yipema
Twakuyivwa hamwe.`,

`Mba twakulikwasa
Se lamba twakwivwa;
Nyi kachi umwe malila
Eswe twakuchivwa.`,

`Muze mutushika
Ni akwetu hano,
Tunyongenu kuliwana
Mwilu kutwama no.`
    ]
  },

  263: {
    titulo: "Tuwahililenu umwe",
    musica: "R. S. 564",
    estrofes: [
`Tuwahililenu umwe ni umwe,
Mba tuliendelenu ni mbunge yimwe,
Se Zambi Mukwa kuwahisa eswe,
Tumuhalisenu ni mbunge yeswe.`,

`Mba tupanjikenu ndongo ja Zambi,
Mwene atufumbe, tuli anenyi;
Tulinangenu ku yeswe yipi,
Twivwenu kanawa maliji jenyi.`,

`Ku yeswe ya Zambi tutayizenu,
Lie Sango Lipema twambujolenu,
Tulenu che kwiza cha Mwene wetu,
Kumejila yetu, mutuya mwilu.`
    ]
  },

  264: {
    titulo: "Se tunende nenyi",
    musica: "R. S. 459. S. S. 642",
    estrofes: [
`Se tunende nenyi,
Liji lienyi pangu,
Ni uhenya katutemwina;
Twapemena Iye;
Kanatwama hamwe,
Twafuliela, twakwononoka.`,

`Fulielenu, ni ononokenu,
Hanga twivwe chiseke muli Mwene Yesu.`,

`Nyi chizulie chipwe,
Hanji lelwa limwe,
Kakuhumbulayo chawana,
Soji ni kuyamba,
Ni wakuhi woma,
Twafuliela, twakwononoka.`,

`Nyi yilemu yinji,
Nyi yinyengo hashi,
Iye kevwe matwononona
Nyi luyinda hano,
Matuwahisaho,
Twafuliela, twakwononoka.`,

`Twakulishimwinya
Ni kuwahilila,
Mba mutuya hamwe ni Mwata,
Chize mamba tuté.
Matutuma tuye,
Twafuliela, twakwononoka.`
    ]
  },

  265: {
    titulo: "Kweswe hamwe ni Yesu",
    musica: "R. S. 423. S. S. 627",
    estrofes: [
`Kweswe hamwe ni Yesu hi kawape,
Kweswe mangutetekela hashi te,
Kechi kanguhichika ndo ku songo.
Hamwe nenyi kashika kenu mwongo.`,

`Kweswe, kweswe, woma kwivwa, ka,
Kweswe hamwe ni Yesu hikuwaha.`,

`Kweswe te ni Yesu ukawami, ka,
No akwetu machina, mba Yesu, ka;
Chipwe mangutwala mu jila yipi,
Hikuwaha wika Yesu ni yami.`,

`Kweswe hamwe ni Yesu kenu yipi,
Mu milima, mu ufuku, mu utoji,
Se nanyingika mwilu mungunjila.
Mu mahiami ni Yesu mukutwama.`
    ]
  },

  266: {
    titulo: "Kungunevu Liji lienyi",
    musica: "R. S. 297",
    estrofes: [
`Kungunevu liji lienyi,
Kungunevu liji lienyi,
Kungunevu liji lienyi,
Ungukaule kweswe mu jila.`,

`Nguye kweswe mangutwala,
Nguye kweswe mangutwala,
Nguye kweswe mangutwala,
Hamwe nenyi kweswe, woma ka.`,

`Chipwe lamba nguye nenyi,
Jila yeswe nenyi ndo songo.
Nyi mangweseka ni kahia,
Hindu kwenda nenyi ndo songo.
Vumbi linji mangumwesa,
Ni kumaya hamwe ni yami.`
    ]
  },

  267: {
    titulo: "Mwene Yesu, munguliecha",
    musica: "R. S. 581",
    estrofes: [
`Mwene Yesu, munguliecha
Kuli Yena mulambu;
Tambula mujimba wami.
Ngwe chitapo chisandu.`,

`Mungulihana! Mungulihana!
Mbunge yeswe ni mujimba mungulihana!`,

`Ku chitwamo che cha vumbi
Kumungulilelesa,
Se ngunahi, ngunaliumbu,
Mbunge kungutomesa.`,

`Ye ya hashi chazangile,
Ya kwilu ngunafupu,
We upite we wa vumbi,
Kashika ngunayuku.`,

`Zalisa spiritu yami
Ni kuwaha cha Mwene;
Tachi je ungwehe kama,
Hanga ngukupemene.`
    ]
  },

  268: {
    titulo: "Mungumunehena kuchi?",
    musica: "R. S. 688",
    estrofes: [
`Mungumunehena kuchi?
Yesu mwe Chilamwina.
Ku molu jenyi mulambu,
Ngunafupu kutwala.`,

`Milambu kuli mwe Yesu,
Nafupa chimwe kwecha,
Yamwenemwene yilemu,
Mwene kumuwahisa.`,

`Mungumunehena kuchi?
Ni mivumbo ni limi,
Lia kwambulwila akwetu,
Sango Lipema lienyi.`,

`Mungumunehena kuchi?
Molu a kutambuka,
Mu jila yenyi yipema.
Mu ngano kumukaula.`,

`Mungumunehena kuchi?
Moko, ngumulingile
Yize ya kumupemena,
Akwa lamba ngukwase.`,

`Mungumunehena kuchi?
Mbunge ya kumufupa;
Mbunge ya kulikehesa,
Mwene kumulemesa.`
    ]
  },

  269: {
    titulo: "Kuzanga cha Mwene Yesu",
    musica: "R. S. 126. S. S. 648",
    estrofes: [
`Kuzanga cha Mwene Yesu,
Kungufwila ha mutondo,
Akangulamwine pundu,
Kuchahiana yeswe!`,

`Kuzanga chenyi chahiana!
Kuzanga chenyi chahiana!
Kuzanga cha Mwene Yesu
Kuchahiana yeswe!`,

`Yinyengo yenyi yinene,
Je mbimbo nawa ha mutwe.
Hanga ngupwe nenyi hamwe,
Kuchahiana yeswe!`,

`Ye sambukila muli Iye,
Kasendo wamwenemwene,
Yawana yenyi yiwape,
Kuchahiana yeswe!`,

`Kuwaha ni Mwene hehi,
Kuhwima mu mbunge yami,
Kutalatala nichami,
Kuchahiana yeswe!`
    ]
  },

  270: {
    titulo: "Ku kuzanga cha mwe Tata",
    musica: "R. S. 939",
    estrofes: [
`Ku kuzanga cha mwe Tata
Mutuwaha.
Vumbi lienyi se chawana,
Tunawaha.
Ni manyinga hatuwuka,
Mba ni vumbi twakuyuka,
Kwoko lienyi liatufuka,
Mutuwaha.`,

`Chipwe ndusu mu luyinda
Mutuwaha.
Se ulamwino upema,
Tunawaha.
Ni chiseke tujamine,
Ni mihuko yinji twime.
Ni kutwama muli Mwene,
Mutuwaha.`,

`Tunatalatala Mwene.
Mutuwaha.
Mba nikufuliela twimbe.
Tunawaha.
Che kuzanga chenyi kwivwa.
Ni yipema matuhoka,
Chipwe mwono, chipwe kufwa,
Mutuwaha.`
    ]
  },

  271: {
    titulo: "Usele ye ola",
    musica: "S. S. 608",
    estrofes: [
`Usele ye ola, shimwinya kanji,
Utwame ni Yesu, ukalie liji;
Likate ni ana a Zambi eswe,
Ufupe uwape kuli Mwene we.`,

`Usele ye ola, mbila ya hashi;
Ushimbule shimbu kumeso jenyi;
Mba nikumutala mulifwa nenyi.
Akwenu mamona kulifwa chenyi.`,

`Usele ye ola, akusongwele,
Akutetekele matangwa eswe;
Kuwaha muwivwa ni lamba lieswe,
Hindu yekelela, umufuliele.`,

`Usele ye ola, uhwime mbunge,
Akakwononwese ku shimbi jeswe;
Ku fuji lia zango makutwalako.
Mukatela pundu milimo mwilu.`
    ]
  },

  272: {
    titulo: "E, kangutwala kweswe",
    musica: "S. S. 542",
    estrofes: [
`E, kangutwala kweswe, ngwe
Maliji jenyi apema pe;
Kweswako yami nakuya,
Ni kwoko lienyi katwala.`,

`Kangutwala, kangutwala,
Ni kwoko lienyi katwala.
Ngupwe kambaji ka Mwene.
Ni kwoko lienyi katwala.`,

`Yinyengo yinji yipweho.
Chiseke chinji chipweko;
Hindu munguhwima kama,
Ni kwoko lienyi katwala.`,

`Ni kwoko lie ngukwateko,
Ni kanda ngulinyengaho;
Nyi chipi, chipwe chipema,
Ni kwoko lienyi katwala.`,

`Milimo muyikahwako,
Ku vumbi mungukumbaho,
Mba Mwene mwilu kumeza,
Ni kwoko lienyi matwala.`
    ]
  },

  273: {
    titulo: "Muze lamba kumuliza",
    musica: "R. S. 425",
    estrofes: [
`Muze lamba kumuliza
Ngwe kakundukundu pwi,
Mungufupa kwa kuswama,
Mu chizulie cha Zambi.`,

`Mangusweka, mangusweka,
Muze yipi kuyichi kwiza;
Mangusweka, mangusweka,
Mushi lia kwoko lienyi.`,

`Chipwe yikola muyiza,
Chipwe vumbi lia Mwene,
Mumu Iye kanguzanga,
Hanga angulongese.`,

`Chipwe a kulinwa meza,
Ni yipi ya Satana,
Hindu Mwene mangufunga.
Ni chiseke mangwaha.`,

`Ye kulusu mungumbata,
Shimbu ngunende hashi:
Mwene Yesu mangufunga,
Mumu nguli niwenyi.`
    ]
  },

  274: {
    titulo: "Chinapeme kufuliela",
    musica: "R. S. 426",
    estrofes: [
`Chinapeme kufuliela
Mwene Yesu mu jila;
Kuhwima ha liji lienyi,
Kechi katuhichika.`,

`Mwene Yesu, nafuliela,
Yena Chikwashi chami,
Mwene Yesu, weza kama
Ku ufulielo wami.`,

`Chinapeme kufuliela
Ku manyinga a Yesu,
Mumu kanatupemesa
Pundu ku shili yetu.`,

`Chinapeme kufuliela
Kutambula chawana,
Kuli Iye, Yesu Mwene
Mwono ni sambukila.`,

`Nawaha kumufuliela
Ngwe Kasendo mupema;
Haliapwa ni yami kwali
Ndo ku songo lia miaka.`
    ]
  },

  275: {
    titulo: "We ulamwino wahiana",
    musica: "R. S. 165, ou 455",
    estrofes: [
`We ulamwino wahiana,
Ngwe fuji lipema pe;
Lia kuvwelwoka ku miaka.
Vumbi linanguhete.`,

`Lianguheta, lianguheta,
Vumbi lia kukomwesa,
Lia kuvwelwoka ku miaka,
Vumbi lia kukomwesa.`,

`Yami nguli ngwe katutu,
Hindu wakungufwila;
Uwahililo wa mwilu,
Niwami ndo ku miaka.`,

`Mwene Yesu, nakufwila,
Mungulweza vumbi lie;
Sango lie mungwambujola,
Jina lie ngulemese.`
    ]
  },

  276: {
    titulo: "Yesu kakututambieka",
    musica: "R. S. 489. S. S. 762",
    estrofes: [
`Yesu kakututambieka,
Ha lamba hano hashi,
Tangwa ha tangwa kakwamba,
Mukwa Kristu, ngukaule.`,

`Ha shakulu e tumbaji,
Ku chitende evwile.
Ahichikile usoko,
Ni yeswe hali Iye.`,

`Yesu kakututambieka,
Ku upite wa hashi,
Chize cheswe cha kukwika,
Mukwa Kristu, nguzange.`,

`Ha kuwaha, ha luyinda.
Twalinga, ni tuname,
Mwene hindu katambieka,
Mukwa Kristu, nguzange.`,

`Yesu kakututambieka,
Chilamwina, tupwe nye.
Mbunge jetu tweche kama,
Tukuvumbike yeswe.`
    ]
  },

  277: {
    titulo: "Yami mungufuliela",
    musica: "S. S. 836",
    estrofes: [
`Yami mungufuliela
Yesu wika mu jila;
Tangwa ha tangwa hindu,
Mungufuliela Yesu.`,

`Yesu mungufuliela,
Shimbu mwono muusala;
Ndo mungunjila mwilu,
Mungufuliela Yesu.`,

`Mwe Spiritu ya Mwene,
Kumawahisa mbunge;
Shimbu kakungutwala,
Yesu mungufuliela.`,

`Nyi hapema mba ngwimbe;
Chipwe hapi nguliumbe;
Chipwe woma ngunevu,
Mungufuliela Yesu.`,

`Fuliela musono uno,
Fuliela ndo ku songo,
Kachi yipema kenu,
Mungufuliela Yesu.`
    ]
  },

  278: {
    titulo: "Mu lamba lieswe namona",
    musica: "R. S. 386. S. S. 566",
    estrofes: [
`Mu lamba lieswe namona,
Hanji mbimbo jangutuwa;
Nyonga limwe liawahisa,
Kuwakungunyonga.`,

`Kuwakungunyonga,
Kuwakungunyonga,
Chichi kwivwa woma nawa,
Kuwakungunyonga.`,

`Yipi yangujingilika,
Yizulie yayo yangufuka,
Mbunge yami yewuluka,
Kuwakungunyonga.`,

`Yipi kwiza, yipi kuya,
Yipema hanji luyinda;
Ni Yesu hehi nawaha,
Kuwakungunyonga.`
    ]
  },

  279: {
    titulo: "Yena Zambi wa miaka",
    musica: "R. S. 367. S. S. 574",
    estrofes: [
`Yena Zambi wa miaka,
Uli we mwono wami;
Kweswe mu jila ni Yena,
Nguye ni kwenda hehi.`,

`Hehi ni mwe Zambi, hehi ni mwe Zambi,
Kweswe mu jila ni Yena,
Nguye nikwenda hehi.`,

`Yuma hano chafupile,
Ni chiseke cha hashi;
Shina mbunge yami yeswe
Nguye nikwenda hehi.`,

`Hehi ni mwe Zambi, hehi ni mwe Zambi,
Shina mbunge yami yeswe
Nguye nikwenda hehi.`,

`Zambi, ungufunge kama,
Ungusongwele yami.
Ndo ni Yena munguheta
Mwilu kutwama hehi.`,

`Hehi ni mwe Zambi, hehi ni mwe Zambi,
Ndo ni Yena munguheta
Mwilu kutwama hehi.`
    ]
  },

  280: {
    titulo: "Chilamwina kupwa hamwe",
    musica: "R. S. 9. S. e H. 573",
    estrofes: [
`Chilamwina kupwa hamwe,
Ukawami mba kenu;
Hehi ni mwe Mwene wami,
Angukwate ni kwoko.`,

`Chichi kevwa woma ko,
Angutwale kweswako,
Kumunguya nikuwaha,
Ngano jenyi kukaula.`,

`Chilamwina kupwa hamwe,
Ufulielo nahona.
Iye mangulembejeka,
Mayevweta, mba natá.`,

`Chilamwina kupwa hamwe,
Jila yeswe munguya,
Mu kangonga ni mu mwalwa,
Hamwe mu jita yeswe.`,

`Chilamwina kupwa hamwe,
Mwene angusongwele,
Ndo ku lwiji munguheta.
Nikuzauka kawape.`
    ]
  },

  281: {
    titulo: "Kumunguya mu jila",
    musica: "R. S. 882",
    estrofes: [
`Kumunguya mu jila ya kulusu,
Ku mahiami ndo mwilu:
Mungumonamo ndo ku chikolo,
Mu lie pangu lia kulusu.`,

`Ye jila ya kulusu,
Ya kutwala ndo mwilu:
Ni chiseke te, hanga ngukumbe,
Mu jila ya kulusu.`,

`Kumunguya mu jila ya manyinga,
Se Mwene wendelemo;
Munguhetamo muze mu uhenya,
Mba kutwama mu uhwimino.`,

`Hano mungumbila yuma ya hashi,
Kwenda nayo nawa, ka;
Kangulakenya mba natayiza,
Kuli Mwene, wangutata.`
    ]
  },

  282: {
    titulo: "Muuli mwalwa muno",
    musica: "R. S. 381. S. S. 872",
    estrofes: [
`Muuli mwalwa muno mu mbunge,
Wa uhenya zwalala;
Kuwahiana uze wa tangwa.
Te Yesu we mwalwa.`,

`Muuli mwalwa, muuli mwalwa,
Sambukila yili mu mbunge.
Muze Yesu matutemwina;
Muuli mwalwa mu mbunge.`,

`Muuli mwaso muno mu mbunge,
Wa kuhalisa Yesu;
Mwene kanawivu kawape,
Maliji a vumbi.`,

`Muli vumbi muno mu mbunge,
Muze ni Mwene hehi;
Mwono waha unatemwisa.
Yitemo ya vumbi.`,

`Muuli uwape muno mu mbunge,
Ni kusakwila pundu;
Ha yiwape Mwene katwaha,
Ni chihinga mwilu.`
    ]
  },

  283: {
    titulo: "Tutwale kama, Yehova",
    musica: "S. S. 524",
    estrofes: [
`Tutwale kama, Yehova,
Ngeji muno mu puya,
Tunalele twehe tachi,
Tutwale ni kwoko lie.
Mbolo kwilu!
Tulise ndo ku miaka.`,

`Fuji lia mwono jikula,
Meya a kutuwuka;
Lie nguji lia lelwa, Yena,
Ndusu muno mu puya;
Mukwa tachi!
Upwe tachi ja yetu.`,

`Shimbu hano mutuchenda,
Mumu ha kuzanga che;
Utufunge, Chilamwina.
Hehi tulalaminye,
Nikuhwima!
Muno ni kuzanga che.`,

`Chilamwina, tweya kama,
Se usona twakwivwa,
Tulishimwinye ni Yena.
Zango lie tunyingike;
Tweya, Mwene!
Wize, twala atu je!`
    ]
  },

  284: {
    titulo: "Yesu kakungusongwela",
    musica: "S. S. 522",
    estrofes: [
`Yesu kakungusongwela
Chika munguchihona?
Chichi kumuyambashana,
Mumu kanashishika.`,

`Sambukila muli Iye,
Ya kwilu kunazuka,
Mumu chipwe mu luyinda
Yesu kakungukwasa.`,

`Yesu kakungusongwela,
Kakungulembejeka;
Kakungwaha vumbi lienyi,
Mbolo ya mwono nawa.`,

`Kachi pwila ya mu mbunge
Mungwivwa, mangunwisa,
Meya aze kechi kahwa
Ndo ku miaka ni miaka.`,

`Yesu kakungusongwela,
Zango lienyi linene;
Washikile kungutwala
Mwilu hamwe ni Mwene.`,

`Muze munguheta kuze
Ku uhenya wenyi pe,
Mungwimbamba miaka yeswe,
«Te wangusongwelele.»`
    ]
  },

  285: {
    titulo: "Yesu, kukufuliela ngunapale",
    musica: "S. S. 468",
    estrofes: [
`Yesu kukufuliela ngunapale,
Musongo wa shili ukanguwuke;
Ni hashi ni mwilu weka wakuhi,
Wafwilile akwa shili, mba yami.`,

`Se wakunguzanga ngunasakwila,
Vumbi lie linene, ngunakomoka;
Yesu ngunapale kukufuliela.
Unguwuke kama, ndotolo Yena.`,

`Yesu kukufuliela ngunahase,
Ha liji likulu wasonekene;
Muze mangulongesa, Spiritu ye,
Mbunge ya kupanjika mba ungwehe.`,

`Yesu liji wambile nafuliela,
Mweswe meza, mba chichi kamuhuma;
Liji lie lia pundu. liamwenemwene,
Ku manyinga je akolo ngusambe.`
    ]
  },

  286: {
    titulo: "Ngulweze longeso",
    musica: "R. S. 432. S. S. 571",
    estrofes: [
`Ngulweze longeso lia Yesu,
Ngulweze vumbi lia Kristu,
Ngumone mwe Chilamwina,
Zango lienyi, yangufwila.`,

`Longeso lia Yesu,
Longeso lia Yesu,
Ngumone mwe Chilamwina,
Zango lienyi, yangufwila.`,

`Longeso lia Yesu ngulweze,
Ngunyingikise kawape,
Spiritu apwe longeshi,
Alweze yuma ya Mwene.`,

`Longeso lia Yesu ku Liji
Ngulishimwinye ni Mwene,
Likolo, mba ngulizuke.
Nikwivwa liji lienyi pe.`,

`Longeso lia Yesu ha ngunja,
Upite mwilu wahiana,
Longeso lia wanangana,
Meza kwiza ni uhenya.`
    ]
  },

  287: {
    titulo: "Yenu ngeji, mba kulihi",
    musica: "R. S. 681",
    estrofes: [
`Yenu ngeji, mba kulihi
Ni milumbu munuya?
Yetu tuli mu ungeji,
Mwanangana hachamba.`,

`Mu yikulo ni milundu,
Mba tunayi mwilu, ngwetu,
Mba tunayi mwilu, ngwetu,
Ku chifuchi chipema.
Mba tunayi mwilu, ngwetu,
Ku chifuchi chipema.`,

`Twambulwile, ngeji, chize
Nunatalatalako?
Ni mazalo te pelele,
Ni yipangula momo.`,

`Mututwama ni mwe Kristu.
Twakunwa e meya a mwono,
Mututwama ni mwe Kristu.
Ku chifuchi chipema.
Mututwama ni mwe Kristu.
Ku chifuchi chipema.`,

`Ngeji, tuye hamwe ni yenu,
Ku chifuchi chipema?
Tulifutule, tweyenu,
Mutunusambilila;`,

`E, tweyenu eswe hamwe,
Kristu kanatatatata.
Kristu kanatatatata.
Ku chifuchi chipema.
Kristu kanatatatata.
Ku chifuchi chipema.`
    ]
  },

  288: {
    titulo: "Wakuhi Kasendo",
    musica: "R. S. 110. S. S. 904",
    estrofes: [
`Wakuhi kasendo ngwe mwe Yesu,
Niumwe! Niumwe!
Mahasa kuwuka mbunge jetu,
Niumwe! Niumwe!
Mwene kakutuvwila keke,
Masongwela matangwa eswe;
Wakuhi weka ngwe Mwene Yesu,
Niumwe! Niumwe!`,

`Musandu wakuhi ngwe mwe Kristu,
Niumwe! Niumwe!
Mukwa kushimbika ngwe mwe Mwene,
Niumwe! Niumwe!
Umwe mwanenyi kumamwehuka?
Niumwe! Niumwe!
Machinda umwe chivulumunyi?
Niumwe! Niumwe!
Ngwe Mwene Yesu wakuhi weka,
Niumwe! Niumwe!
Kunjila mwilu matukanjisa?
Niumwe! Niumwe!`
    ]
  },

  289: {
    titulo: "Liji lipema wambile Zambi",
    musica: "S. S. 543",
    estrofes: [
`Liji lipema wambile Zambi.
Mu kutuhuzulula mbunge,
Mu jila yetu ya kuya mwilu.
Ngwenyi, Mungunusongwelamo.`,

`Matusongwela, matusongwela.
Matusongwela, mwe Mwene.
Mu jila ya ululi ya kwilu.
Iye kumatusongwelamo.`,

`Kachi mwe Satana matuzeza,
Ni tachi jinatuhu jeswe,
Tunyongenu nikulikoleza,
Matusongwela, kwe kweswe.`,

`Muze ku songo mutukaheta,
Ha kusutuka mwono,
Chize chene matwamba Zambi,
Ngwenyi, Mungunusongwelamo.`
    ]
  },

  290: {
    titulo: "Nachamanganyine tuhu",
    musica: "R. S. 451. S. S. 862",
    estrofes: [
`Nachamanganyine tuhu
Ndo Yesu wejile,
Ni mwalwa wa zango lienyi,
Wangupangulwile,`,

`Mwalwa, mwalwa mweswe mu mbunge,
Mwalwa, mwalwa mu jila yeswe;
Se wanguchijile milonga yami,
Mwalwa nguli nawo wa zango lienyi.`,

`Malelwa no mafuka pwi,
Kangonga munene,
Milima kweswe ni kulá,
Mu mbunge zwalala.`,

`Mu pangu lienyi ngunende,
Tunalishimwinya:
Yami mungulikoleza.
Mu yeswe ya hashi.`
    ]
  },

  291: {
    titulo: "Maswalale a Yesu",
    musica: "G. B. 525",
    secao: "Ye jita ipema",
    estrofes: [
`Maswalale a Yesu. likolezenu!
Tukaulenu jila yatwala kwilu,
Yesu Tetekeli ni Mwanangana,
Tatuyenu kulutwe, kanda tumana!`,

`Maswalale a Yesu, likolezenu!
Tetekeli Iye, tumukaulenu.`,

`Ku Jina lia Yesu akwa Satana
Eswe kumachina, kumamwangana.`,

`Eswe mutwakumba ku tachi ja Zambi,
Tatuyenu kashika, ivwenu mutambi.`,

`Kulusu ya Yesu chinyingi chetu,
Twalinunga hamwe, tuli mandumbu.`,

`We mujimba umwe, uze wa Kristu;
Che kutalatala chetu kwiza cha Yesu.`
    ]
  },

  292: {
    titulo: "Putuka ni Zambi",
    musica: "R. S. 946",
    estrofes: [
`Putuka ni Zambi
Mu kucha chimene,
Hetula meso, ufupe
Upale wa Mwene.`,

`Pakula mukanda
Wa Zambi, utange.
Hanga manyonga je eswe
Apwe apema pe.`,

`Liendela ni Zambi
Ku milimo yeswe,
Ku mahienu ni mu ungeji
Upwe nenyi hamwe.`,

`Shimwinya ni Zambi,
Mbunge ye hetula;
Vuluka yipema yenyi,
Ha yeswe sakwila.`,

`Likate ni Zambi
Ndo songo lia tangwa;
Shikisa yipi ye yeswe,
Makukonekena.`,

`Hwimako ni Zambi.
Ufuku ndo kucha;
Makwaha tulo apema,
Ndo makuhindwisa.`
    ]
  },

  293: {
    titulo: "Tutakamenu, akwetu",
    musica: "R. S. 52",
    estrofes: [
`Tutakamenu, akwetu,
Tukaulenu Mwene;
Mwe Tetekeli yetu
Kumaya kulutwe.
Tulimike ni yipi,
Mu Jina lia Yesu,
Hando lietu munene,
Kristu Mwene wetu.`,

`Tutakamenu, akwetu,
Akwa kole kwali,
Ni tunjiliji anji,
Twendenu ni tachi.
Tukwatenu katana,
Twandenu lukepwe,
Tupwenu ni utunu,
Hanga tukakumbe.`,

`Tutakamenu, akwetu.
Mwe Satana kwali:
Jita yino yikalu,
Mana jenyi anji.
Mba kanda twivwa woma
Tunyongononenu.
Chipangula kuchili,
Matwahacho mwilu.`
    ]
  },

  294: {
    titulo: "Kanda ukaliecha",
    musica: "R. S. 679",
    estrofes: [
`Kanda ukaliecha akakuzeze,
Ukumbe ku tachi ja Yesu Mwene;
Litachike ndusu kulizeyesa,
Tala kuli Yesu, kumakupulula.`,

`Chilamwina umwite,
Akukwase, afunge,
Kanafupu kulinga,
Kumakupulula.`,

`China atu api, enda ni Mwene.
Lie Jina lia Zambi lemesa kweswe;
Nyonga ha Maliji, mbunge yipema,
Tala kuli Yesu, kumakupulula.`,

`Chipangula Zambi meza kutwaha,
Ni ku ufulielo mutukakumba;
Chilamwina chetu tachi matwaha,
Tala kuli Yesu kumakupulula.`
    ]
  },

  295: {
    titulo: "Muze mungumanununa",
    musica: "R. S. 366. S. S. 949",
    estrofes: [
`Muze mungumanununa yeswe,
Ni munguheta mwilu kawape,
Chino wika, hehi nenyi kupwa,
Ndo ku miaka yeswe we uhenya.`,

`Muukapwa we uhenya,
Kuli yami, we uhenya.
Muze mungutala meso jenyi,
Uno we uhenya kuli yami.`,

`Muze ku vumbi lienyi liahiana,
Te mwilu makangwaha muhela,
Chino, kumeso jenyi kutala,
Ndo ku miaka yeswe we uhenya.`,

`Akwetu anji makapwa muze,
Uwahililo unene uze,
Mwene alinge mwese, nguyuke,
Ndo ku miaka yeswe we uhenya.`
    ]
  },

  296: {
    titulo: "Mwene, uhanjike",
    musica: "R. S. 835",
    secao: "Ya kulikunda ni Mwene",
    estrofes: [
`Mwene, uhanjike ngukwivwe.
Ngunatate Liji lie:
Usona nevwa kulivwa,
Unguvwiselio, Mwene;
Se ngunakupanjika,
Yeswe Yena mungwamba.`,

`Mwene, uhanjike ni yami,
Hanga ngukunyingike,
Hanjika. ngukaule washi,
Shimbo ujikolese;
Kwa kulia mapanga je,
Mu chizulie cha liwe.`,

`Hanjika, yami mukepe,
Kanda unguvulama,
Unangunyingika wate,
Mu mbunge nakufwila,
Lia kuyukisa mbunge,
Hanjika, nguwahise.`,

`Mwene hanjika, munguya
Cheswe Liji mungwivwa;
Ni chiseke kwononoka,
Liji lieswe kukaula;
Se ngunakupanjika,
Mwene, hanjika kama.`
    ]
  },

  297: {
    titulo: "He hi ni Yena, hindu hehi",
    musica: "R. S. 584",
    estrofes: [
`Hehi ni Yena, hindu hehi,
Chilamwina, ungukoke yami;
Kutwama hehi ngunazange,
Kuze nguhwime, Mwene, ngufunge.`,

`Chishi ni chuma kulambula
Mwe Mwanangana wami mupema;
Hindu nguneza chize chene,
Ku yipi yeswe ungutomese.`,

`Hehi ni Yena, Mwene wami,
Chichi kuyuka ni yuma hashi.
Ngwehe ye yuma yize yene
Ya Yena Mwene, hanga nguyuke.`,

`Yeswe mungwivwa hano hashi,
Nguli ni Yena, mba hindu hehi;
Mba mungutwama mwilu hamwe,
Hehi ni Yena ku miaka yeswe.`
    ]
  },

  298: {
    titulo: "Kafunga ketu, utusongwele",
    musica: "S. S. 533",
    estrofes: [
`Kafunga ketu, utusongwele,
Ndo ku mahietu mwilu muwape,
Tufunge ni ufuku ni mwalwa,
Kanda tukapianguka.`,

`Yesu, Mwene,
Se Yena Mwene uli ye Jila,
Yesu, Mwene, kanda tukapianguka.`,

`Kachi malelwa mafuka mwilu,
Ni Liji lie n we pangu mu jila,
Chipwe kangonga mapupa pundu,
Kanda tukapianguka.`,

`Twalela, mba ututakamise,
Ndo mutuheta, Mwene, tufunge;
Mba ni uwahililo mutwamba,
Kanda tukapianguka.`
    ]
  },

  299: {
    titulo: "Yehova Kafunga kami",
    musica: "G. B. 414. S. S. 562",
    estrofes: [
`Yehova Kafunga kami.
Mba chichi kahona;
Mu kelo kangupombesa,
Ku meya apema.`,

`Kakuhuzulula mbunge,
Ni kakungutwala
Mu majila a ululi,
Mumu Jina lienyi.`,

`Chipwe mu chikulo nawa
Cha kufwa mungwenda,
Hindu chichi kwivwa woma,
Mungulembejeka.`,

`Kumeso ja akwa kole
Walulika mesa;
Unanguwayisa mutwe,
Musenge unazala.`,

`Utu ni keke ndo miaka
Muyikangukaula:
Ni mu zuwo lia Yehova
Mupwe muma mwami.`
    ]
  },

  300: {
    titulo: "Chilamwina, twala kama",
    musica: "G. B. 335. S. S. 1164",
    estrofes: [
`Chilamwina, twala kama
Yetu muno mu puya;
Hiunatukula wana
Ni kukumba Satana.
Pwako hamwe!
Jila yeswe ndo mwilu.`,

`Ni zango watulanjile,
Zango lize linene;
Tachi je jatunehene.
Tachi ni zango, Mwene
Wa uhenya!
Henya hali atu je.`,

`Se mu puya mwahululu,
Jila yetu yatwala,
Mumu uli hamwe ni yetu
Tunahamuka kuya,
Tunakolo!
Hehi uli, A Mwene.`,

`Muze jila muyitoka,
Mba twamana ni woma,
Yena mukatusongwela,
Ha ufuku ni mwalwa.
Kumutwenda!
Kutuchi kapianguka.`,

`Ni muze mutwivwa zala.
Mukatulisa maná;
Nyi kusumuka ni pwila,
Meya mukatunwisa.
Twakuwaha!
Mwene, mwe Chilamwina.`
    ]
  },

  301: {
    titulo: "Yesu, ku kulusu ye",
    musica: "R. S. 390. S. S. 134",
    estrofes: [
`Yesu, ku kulusu ye kwanguvwelwokela,
Anguwuke ku mbunge, e manyinga a Yena.`,

`Kulusu ye, Yesu, nafwila kunyonga,
Chize mungulisamba, manyinga a Yena.`,

`Ku kulusu ye Yesu, vumbi lianguwana,
Kuze pangu lia mwono liangusolokela.`,

`Mwana-panga wa Zambi, Yesu ngwiwulwise
Kufwa che matangwa eswe, kuchina mavulie.`,

`Yesu, ku kulusu ye munguchifuliela,
Ndo mwilu kuli Yena kumungukaheta.`
    ]
  },

  302: {
    titulo: "Ye mbolo ya mwono",
    musica: "R. S. 2",
    estrofes: [
`Ye mbolo ya mwono ngupalwile,
Ngwe ku Ngalileya wahanyine;
Mba nguye ni Yena nikuwaha;
Te Liji lie mulinguyukisa.`,

`Ye mbolo ya mwono ngupalwile,
Ngulise ngwe waze ku chitende;
Manyonga jami eswe ungwolwele.
Ni molu jami ungufungiele.`,

`Lie Liji lia Yena ngufukwile,
Ngwe ku Ngalileya matangwa eswe;
Mba nikuliendela mutuyaya,
Ni mwono we kumungusolwela.`,

`Ni Liji lia Yena nguwahise,
Ngwe waawahishile ku chitende:
Ufunge wa mbunge mba kumuuhwa.
Ni keke ni yeswe munguwana.`
    ]
  },

  303: {
    titulo: "Mbunge yitoma ungwehe",
    musica: "S. S. 1162",
    estrofes: [
`Mbunge yitoma ungwehe,
Mba shili uchize,
Ni manyinga ungupemese,
Mwene, ngutomese.`,

`A Kristu mbunge ungwehe,
Yipwe chitwamo che,
Muze ndo miaka muyulamo,
A Mwene, unjile.`,

`Ungwehe mbunge kuhwima,
Ya kuhola kulu;
Ku Liji lie ngunapanjika,
Ungufumbe, Kristu.`,

`Ku mbunge ya kuhomboka,
Yesu, ukundame;
Mu mbunge yami ngunafulwa,
Kristu unguyukise.`,

`Upite hanji chiseke,
Kenu yinanguse;
Mwene, naliumba kuli Yena,
Kristu ungukuchise.`
    ]
  },

  304: {
    titulo: "Te zala ni pwila",
    musica: "C. & F. 11",
    estrofes: [
`Te zala ni pwila
Ngunevu mu mbunge,
Meya a mwono, Yena,
Ungwehe, mba ngunwe.`,

`Te uli ye Mbolo
Ya mwilu, ya miaka.
Ni Mbolo ya mwono
Ungulise kama.`,

`Yakulinduluka;
Ngukamulingile,
Yehova wangutengele,
Ngunakufuliela,`,

`Mwene, ngusongwele;
Mukwa kunguzanga,
Yena nguwahise.`,

`Hano hindu nguli
Mu puya yinene;
Mwene, Mwono wami,
Ni yami utwame.`
    ]
  },

  305: {
    titulo: "Mbunge yami, kuyahwima",
    musica: "G. B. 389",
    estrofes: [
`Mbunge yami kuyahwima,
Ni miaso nakwimba,
Nazuka yuma ya kwilu.
Spiritu mapa chiseke,
Upite wanguhingisa,
Wangwaha Liji lie;
Ni tachi ja Mwene.`,

`Ngunazange meya a mwono,
Muli Yesu Mwene;
Wa zango ni keke,
Ni mwaso waha mungwimba,`,

`Munguwimba haliapwila,
Ni ku miaka yeswe.
Mwe Mwene wangufwilile.
Kafunga kami Iye;
Ni kwilu kanguhakwila,
Ngunevu chiseke.`,

`Uhaliso kuli Yesu,
Ni kuli mwe Tata,
Mungumuwayila hano
Ni kwilu ku miaka.`
    ]
  },

  306: {
    titulo: "Tumone Yesu",
    musica: "R. S. 406",
    estrofes: [
`Tumone Yesu, mwe Kasongo Mwene,
Matusongwela ku miaka yeswe;
Tumone Yesu, atutakamise,
Ndusu mu jita hanga tukole.`,

`Tumone Yesu, lie Liwe linene.
Vumbi lia Mwene liatuseleho:
Nyi kufwa, chipwe lamba muno muze,
Mulisa kenu kutuchizaho.`,

`Tumone Yesu, we uwahililo,
Tuwahe nenyi ku miaka yeswe;
Yiwape yetu kuyinahu hano,
Cheswacho, Mwene atuyukise.`,

`Tumone Yesu Iye kevwe wika,
Mba chiseke mu mbunge mutwivwa;
Tumone Yesu, Mwene Chilamwina,
Lie Tangwa, mba ufuku muukahwa.`
    ]
  },

  307: {
    titulo: "Mwe Chilamwina",
    musica: "R. S. 843",
    estrofes: [
`Mwe Chilamwina wangufwilile,
Wangutuswile, Mwene wami;
Kuzanga chinji, ngumuvumbike,
Lamba wevwile hali yami.`,

`Nguli niwé, Chilamwina,
Kuwaha chinji kukunyingika.`,

`Mwe Chilamwina, kakunguzanga.
Makangufunga ndo ku miaka;
Kuzanga chinji kakungumwesa,
Mu jila kakungusongwela.`,

`Keshi kuhona, Kasendo kami,
Hehi ni Mwene mungukaula;
Chiswamo chami, mba ngunahwimi,
Kakunguzanga, chipwe lamba.`
    ]
  },

  308: {
    titulo: "Zango yena, Mwene Yesu",
    musica: "G. B. 398, R. S. 16",
    estrofes: [
`Zango Yena, Mwene Yesu,
Wakwenda hamwe ni yami!
Ngunalieche kuli Yena,
Uzalise kama mbunge,
Ni unguwahise.`,

`Pangu Yena, Mwene Yesu,
Kuwakungukaula kweswe;
Upangulwise mu mbunge,
Uwahise, ise, utemwine.
Ngwe mwalwa zwalala.`,

`Uwahililo wami, Yena,
Kuwakungulembejeka,
Mu chinyengo, mu luyinda,
Maliji je apema pe,
Mahwimisa mbunge.`,

`Chilamwina, Mwene Yesu,
Kuwaha cha mbunge yami,
Yami nakuchichimieka;
Mwono we wangwechelele,
Mukungulamwina.`
    ]
  },

  309: {
    titulo: "Chilamwina, ngutwale",
    musica: "R. S. 370",
    estrofes: [
`Chilamwina, ngutwale,
Jila yeswe kawape;
Hehi te ni lumbu lie,
Ngutwame mu zango lie.`,

`Ungutwale;
Chilamwina, ngutwale,
Kwenda kawape kweswe.
Chilamwina, ngutwale.`,

`We uchinyino Yena,
Ku lie lamba mu jila,
Hehi ni Yena, Mwene,
Ngukufuliele cheswe.`,

`Ngutwale, Chilamwina,
Muze mwono muuhwa,
Ku chifuchi cha mwalwa,
Muze masoji moma.`
    ]
  },

  310: {
    titulo: "Hanjika ni yami",
    musica: "G. B. 409",
    estrofes: [
`Hanjika ni yami,
A, Mwene Yesu!
Mu mbunge nguhwime,
Ngwivwe Liji lie.`,

`Hanjika! mungwivwa,
Ngunakutate;
Ungutakamise,
Lweza upale we.`,

`Kuchili kuyema
Ku Maliji je;
Ungulise kama,
Kulia cha mwono.`,

`Mwene, ngunalembe,
Mana ungwehe,
Ni malinjekela,
A ku shimbi je.`,

`Ngwendese mu jila
Ya upale we;
Mwe muze nguwahe
Matangwa eswe.`
    ]
  },

  311: {
    titulo: "Se nayindama",
    musica: "S. S. 550",
    estrofes: [
`Se nayindama, kwata kwoko liami,
Shina ni Yena chijimo kwenda;
Se wanguzanga, kwata kwoko liami,
Mba mwongo wakuhi, ni woma ka.`,

`Ngukundamise, kwata kwoko liami,
Ku mbunge ye nguwane chiseke;
Nguchine yipi, kwata kwoko liami,
Kuchina molu masenunuka.`,

`Muno milima, kwata kwoko liami,
Yafuka lie pangu lia meso je;
Mba ngumone uhenya wa ululi,
Ni chiseke mungwimba miaso ye.`,

`Chipwe ha kufwa kwata kwoko liami,
Se Yena wangunjilililemo;
Pangu mwilu litemune mu jila,
Mba nikuwaha munguhetako.`
    ]
  },

  312: {
    titulo: "Kafunga ka mapanga je",
    musica: "G. B. 625",
    estrofes: [
`Kafunga ka mapanga je,
Mukwa kushishika cheswe,
Ku Liji lie tupanjike,
Hanga ukatuwahise.`,

`Liji lituhuzulule,
Yuma ya hashi tuyeche,
Yeswe hiyatusekela;
Twafupa kukunyingika.`,

`Lamba lietu wanyingika,
Ni zango wakutukwasa,
Mwilu unatuhakwila,
Muwiza mukututwala.`
    ]
  },

  313: {
    titulo: "Muze meza Mwene wetu",
    musica: "R. S. 664. S. S. 1000",
    secao: "Kwiza cha Mwene",
    estrofes: [
`Muze meza Mwene wetu,
Mutukakungamako,
Mu uhenya ni mwe Kristu,
Mutukakungamako.`,

`Mutukakungama mwilu,
Mu uhenya, mu uhenya mwilu;
Mutukakungama mwilu,
Kumeso ja Mwene wetu.`,

`Mutupwa matangwa eswe
Hamwe ni Yesu Mwene;
Kechi kalihandununa,
Ndo ku miaka yeswe.`,

`Ndo Mwene mutumumona,
Mutumbata yilemu;
Vumbi lienyi mulilita,
Mba mutuheta mwilu.`,

`Mba kulutwe lia kashimbu
Mwilu mutukapwamo;
Mwene wetu kumakeza,
Meza kutuchizaho.`
    ]
  },

  314: {
    titulo: "Shimbu likepekepe linasala",
    musica: "S. S. 910",
    estrofes: [
`Shimbu likepekepe linasala,
Tukaule ni tutate mwe Mwene;
Yesu kumahiluka susumuku,
Mukwijila akwa kukaula Mwene.`,

`Shimbu likepekepe linasala,
Kulweza atu jila ya mwono;
Mba muze meza kututwala mwilu,
Matwaha chiseke ni uhwimino.`,

`Kashimbu hano lamba ni chinyengo,
Mwilu yakuhi yeswe ya yize;
Kashika tatuyenu nikukumba,
Te mwilu uwahililo unene.`,

`Kashimbu hano mba mwilu mutuya,
Kumona Yesu meso ni meso;
Ku malelwa kumeza kwiza Mwene,
Kutwala akwa kusamba ku mahio.`,

`Mazalo atoma matwaha Mwene,
Yipangula ya uhenya nawa;
Mba miaka yeswe mututwama nenyi,
Kuliendela ni Yesu mu uhenya.`
    ]
  },

  315: {
    titulo: "Muze che chitavwi memba",
    musica: "R. S. 528. S. S. 983",
    estrofes: [
`Muze che chitavwi memba, ni mwaka muusulako,
Ni mu kucha che chimene mwilu to;
Muze kule mwe musali malikungululako,
Ha kutambikako, mungukapwako.`,

`Muze maatambikako.
Ni mukanda mautanga,
Ni majina maatanga,
Ha kutambikako, mungukapwako.`,

`Kucha chize kwa kengulu afu muli Kristu no
Ni uhenya makahindukilako;
Waze atongwele Mwene makakungulukamo
Ha kutambikako, mungukapwako.`,

`Tukalingilenu Mwene mwalwa ni ufuku pwi,
Sango lietu vumbi ni kuzanga ngwo.
Ndo we mwono muusula, ni milimo hiyahwa.
Ha kutambikako, mungukapwako.`
    ]
  },

  316: {
    titulo: "Kumuwiza, Chilamwina",
    musica: "R. S. 526",
    estrofes: [
`Kumuwiza, Chilamwina!
Kumuwiza, mwe Mwene!
Malimi akutayize,
Chatutamba, twimbile.
Kumuwiza, we uhenya
Wa ku kufwa che, Mwene,
Watutemwina mu jila.
Ungeji wetu weswe.`,

`Kumuwiza! Kumuwiza!
Kumutulitakana.
Kumuwiza! Mutumona,
Mutulifwa ni Yena.`,

`Kumuwiza! Kumuwiza!
Yesu, tunakuzange.
Mba mutukawahilila,
Muze muyula kweswe.`,

`Kumuwiza! Mwene wami,
Mba masoji makahwa;
Chinyengo kuchichi kapwa
Ha chimene chiwape.`,

`Kumuwiza! Chilamwina,
Chatutamba kuwaha;
We uhenya upwa haha!
Weswe wa ku kufwa che.`,

`Kumuwiza! Tunatale,
Kuchi kashimbulako;
Chipwe tangwa, chipwe ola,
Kutwanyingikineyo.`,

`Kumuwiza! kwe ku mesa,
Tuli yela ja chino,
Shimbu tunalishimwinya,
Chiwulwiso chenacho.`
    ]
  },

  317: {
    titulo: "Meso ni meso ni Yesu",
    musica: "R. S. 421",
    estrofes: [
`Meso ni meso ni Yesu,
Chilamwina chami Iye;
Kumumona ngunafupu,
Mumu wangufwilile.`,

`Meso ni meso ni Mwene,
Mu chifuchi cha mwilu;
Mu uhenya wenyi weswe
Mungukamona Yesu.`,

`Haliapwila chahashile
Kumumona kanawa;
Alioze tangwa lize
Masoloka zwalala.`,

`Muze mwilu hamwe nenyi.
Munguwahililamo,
Mumu yuma yeswe yipi
Chichi kayimonako.`,

`Meso ni meso kumona
Yoze wangukulile;
Mwilu mungumunyingika,
Yoze kananguzange.`
    ]
  },

  318: {
    titulo: "Yesu kumeza",
    musica: "R. S. 522",
    estrofes: [
`Yesu kumeza, liji lipema;
Mejila waze hanaasambisa,
Mwene kumeza hashi kuyula;
Yesu kumeza nawa.`,

`Yesu kumeza, kumeza, Mwene!
Yesu kumeza, nawa!
Kalumukenu! Mba eswe akevwe:
Yesu kumeza, nawa!`,

`Meza Mwene, afu mahinduka,
A kulizanga kumaliwana;
Hamwe nenyi malikungulwila,
Yesu kumeza nawa.`,

`Meza Mwene, anenyi kuzuka;
Hashi zungo lieswe mamanyisa,
Ni wuli, ni shili ni usona;
Yesu kumeza nawa.`,

`Chamwenemwene, Yesu kumeza,
Ngwe mu mukanda wenyi washika;
Ana jenyi Mwene maatwala.
Yesu kumeza nawa.`
    ]
  },

  319: {
    titulo: "Ha lie tangwa lia kuwaha",
    musica: "S. S. 159",
    estrofes: [
`Ha lie tangwa lia kuwaha muze makeza Yesu,
Ni uhenya wenyi mutukamona;
Ku yifuchi atu jenyi makaasanyika mwilu,
Che kukungama cha yetu chipema!`,

`Che chipema! Che chipema!
A kusamba kukungama mu chifuchi cha Zambi;
Che chipema! Che chipema!
Muze mejila mwe Yesu anenyi!`,

`Muze a kupomba kufwa a Yesu mahinduka,
Ha kupakula mafuka, mutambi,
Ni a mwono maliwana hamwe ha kuzezuka;
Che kukungama cha kuwahilila!`,

`Muze mutumona meso che chihunda cha pangu,
Ni mwe lwiji yoze wa meya a mwono;
Ni muchitusolokela cheswe twachifuliela;
Che kukungama cha kusakwilila!`,

`Wate, Mwanangana Yesu kechi kashimbulako,
Meza kwiza, hehi lili lie tangwa;
Ni kamunomuno yetu kumakatwalumuna,
Mu kulifwa nenyi pundu ku miaka,`
    ]
  },

  320: {
    titulo: "Ye milima muyihwa",
    musica: "R. S. 411. S. S. 975",
    estrofes: [
`Ye milima muyihwa,
Muchiza che kucha,
Lie tangwa ngunafwila,
We mwalwa upema;
Ufuku walayile,
Kamwihi chimene;
Uhenya wika muze
Mwimbo lia Mwene.`,

`Kristu Iye lie Fuji
Lia vumbi liahiana;
Hashi napanjikile,
Mwilu munguyuka;
Ngwe mwe kalunga-lwiji.
Lie vumbi linene;
Uhenya wika muze
Mwimbo lia Mwene.`,

`Ni vumbi ni ululi
Wanguwahishile,
Ni ku chinyengo chami
Wasolwele keke;
Mungusakwila Zambi,
Wangusongwelele,
Muze mungukaheta
Mwimbo lia Mwene.`,

`Ndungi matala Mwene,
Mahina jenyi, ka;
Chichi kalalukila,
Chipangula mapa;
Alioze mungutala
Ye yito ku moko:
Mwe Mwana-panga mwali.
Mwimbo lia Mwene.`
    ]
  },

  321: {
    titulo: "Muze mwono wa hashi",
    musica: "R. S. 364",
    estrofes: [
`Muze mwono wa hashi muukangupatukila.
Ni ku maha Zambi mungukaheta;
Mwene wami munene Yesu, mungunyingika,
Mapwa mutangu kungusambilila.`,

`Mungumusela chinyingi,
Mwilu ha kumumona meso;
Mungumusela chinyingi.
Ha ye yito ya mbambo ha moko.`,

`Che kuwaha mungwivwa ha kumumona Mwene.
Kumusakwila ni mbunge zwalala;
Lie vumbi wangusela hashi matangwa eswe
Ni mwilu wangwesekela muhela.`,

`Mba akwetu ha sali no kanatusanyiká,
Waze kulu azaukile mu kufwa;
Mukwawana kulutwe changuvwisa usona,
Yesu shina mungulianga kufupa.`,

`Ni mazalo atoma ndusu mu yikolo pe,
Kumangunjisa mu chihunda chenyi;
Mungwimbilamo miaso ni chiseke mu mbunge.
Hamwe ni Yesu masoji akuhi.`
    ]
  },

  322: {
    titulo: "A Mwene, Yena ngwe ngeji",
    musica: "G. B. 397",
    secao: "Ya umbachiso",
    estrofes: [
`A Mwene Yena ngwe ngeji,
Ku ulungi hashi;
Twalemba, upwe mu muno.
Twehe chiwape che.`,

`Ukwase kama akwetu,
Amone zango lie;
Mu mbunge jo ashishike
Kumeso je, Mwene.`,

`Wehe kama yiwape ye
Mu mbunge jo ene;
Yikumba yo uyokese,
Ni sambukila ye.`,

`Ni kulizanga cho cheswe
Akakuvumbike;
Akalikwase kawape,
Akawahilile.`,

`Atale ku mahio mwilu,
Ni atwame hano
Ngwe ana je, akuzange,
Ndo kwiza cha Mwene.`
    ]
  },

  323: {
    titulo: "Mwene uwahise wano",
    musica: "R. S. 511",
    estrofes: [
`Mwene, uwahise wano,
Akwa kulimbata;
Umbachiso ukolese,
Ni hashi ni mwilu.`,

`Akendu mu majila je;
Akwononokene;
Ni mbunge yeswe akaule
Lie Liji lia Yena.`,

`Chipwe yinyengo muyiza,
Alikwase hamwe;
Zango ni vumbi lia Yena
Lipwe mu zuwo lio.`,

`Mba ndo ku songo lia mwono
Aliendele hamwe;
Ndo mu uhenya wa mwilu
Akawahilile.`
    ]
  },

  324: {
    titulo: "We mutambi kuunahiohio",
    musica: "R. S. 634",
    secao: "Ha Kutwala Sango",
    estrofes: [
`We mutambi kuunahiohio kanawa,
Twalenu lie pangu!
Atu kwatusula ni kwalamwina,
Twalenu lie pangu!`,

`Twalenu lie Sango Lipema,
Kwe kweswe lipanguke;
Twalenu lie Sango Lipema,
Kwe kweswe lipanguke.`,

`We mutambi hitunevu musono,
Twalenu lie pangu!
Ni milambu twaneha kuli Zambi,
Twalenu lie pangu!`,

`Vumbi lia Mwene lilumbame kweswe,
Twalenu lie pangu!
Atu ende hamwe nenyi mu jila,
Twalenu lie pangu!`,

`Tulikolezenu kumulingila,
Twalenu lie pangu!
Kwononona chetu mututambula.
Twalenu lie pangu!`
    ]
  },

  325: {
    titulo: "Kusuku kanatwama",
    musica: "R. S. 628",
    estrofes: [
`Kusuku kanatwama mu milima,
Akwa kutoka anji mu shili;
Mba iya maya ni kwaambulwila
Sango lia Yesu lia vumbi lienyi?`,

`Chiyulo cheswe cha Yami,
Chiyulo cheswe cha Yami,
Yenu nwambujole lie Sango Lipema,
Mba hamwe ni yenu nguli.`,

`Talenu, se mapito anji awashi,
Akwa kufuliela, njilenumo;
Twalenu kweswe Maliji a Zambi,
Mukwatusula ku malenge jo.`,

`Chinenu kufwa. Zambi katambieka,
Chinenu kufwa, twambulwile eswe;
Yesu wafwile mukutulamwina,
Mwono wa ku miaka twambujole.`,

`Lipupwisenu, tukamone tangwa,
Muze mavungu eswe makemba;
Makahetama ni kumulemesa,
Mwe Mwanangana, ngwo, Aleluya!`
    ]
  },

  326: {
    titulo: "Yetu kutwakukuwa",
    musica: "R. S. 39",
    secao: "Ya Mwaka wa Kucha",
    estrofes: [
`Yetu kutwakukuwa ye mbuto yipema,
Ni Zambi yetu mwilu kakuyisokesa.
Mba Iye kakutwaha ni mwalwa ni vula.
Hanga mbuto yikeme, tunamusakwila.`,

`Yawana yipema,
Mwilu yakatuka;
Sakwilenu, Sakwilenu,
Mwe Chihanyi chetu.`,

`Iye Mukwa kutomba ni kakukolesa
Yeswe ya hano hashi ni ya mu tetela.
Kakutwaha yitemo, malisa tujila,
Ni hali yetu nawa kakutunyongena.`,

`Tunasakwilila Tata, ha yeswe yipema,
Ha mwaka wa kulima ni wa kucha nawa:
Ha mwono ni ha tachi ni kulia chipema.
Ni mbunge jetu, Tata, tunakusakwila.`
    ]
  },

  327: {
    titulo: "Kuwenu ye mbuto",
    musica: "R. S. 463",
    estrofes: [
`Kuwenu ye mbuto, Liji lia mwe Tata,
Kuwenu chimene ndo ufuku, ngwo;
Tulikolezenu mwaka wa che kucha;
Mutwiza kuwaha ni mitonga to.`,

`Nikuzala to, ni kuzala to,
Kumutwiza kucha ni mitonga to.
Nikuzala to, ni kuzala to,
Mutwiza kuwaha ni mitonga to.`,

`Kuwenu ha mwalwa, chipwe mu mufuka.
Kanda twivwa woma wa chishika, ngwo;
Te kulutwe kucha, mutwiza kuhwima,
Mutwiza kuwaha ni mitonga to.`,

`Yénu nikulila, kuwilenu Mwata.
Chipwe nwalifwita ngwe nunahono;
Mutusanguluka, matusambilila;
Mutwiza kuwaha ni mitonga to.`
    ]
  },

  328: {
    titulo: "Ola ya kulemba te",
    musica: "R. S. 582. S. S. 303",
    secao: "Ya Kulemba",
    estrofes: [
`Ola ya kulemba te, mbunge jifukame.
Kuli Yesu mwe Mwene tukunguluke;
Kachi mutufuliela, kachi matufunga:
Ola ya kuhwimisa! Kupwako chipema!`,

`Ola yiwape! Ola yiwape!
Ola ya kuhwimisa! Kupwako chipema!`,

`Ola ya kulemba te, Chilamwina meza.
Ni kutuvwila keke matupanjika:
Ye yipikalo yeswe kuli Iye kwecha;
Ola ya kuhwimisa! Kupwako chipema!`,

`Ola ya kulemba te, unalungajala?
Ambulula yinyengo ye kuli Mwata;
Vumbi lienyi linene, yeswe kumachiza
Ola ya kuhwimisa! Kupwako chipema!`,

`Ola ya kulemba te, nikumufuliela,
Twakutambula yize twakuyihona;
Nikujamina pundu. chocho mutuhwima;
Ola ya kuhwimisa! Kupwako chipema!`
    ]
  },

  329: {
    titulo: "Ye ola yipema yino",
    musica: "R. S. 560",
    estrofes: [
`Ye ola yipema yino,
Hanangutambika muno,
Kumeso ja Tata kupwa,
Yeswe mungulumbununa;
Mu lamba ni yipikalo
Munguwana uhwimino,
Satana mungumuchina,
Ola yino ya kulemba.`,

`Ye ola yipema yino,
Ku mbunge ngunahwimimo;
Se Yoze wa kushishika,
Haliapwa manguwahisa.
Iye kanangutambika,
Ngumufuliele kanawa,
Ngumwechele yipikalo.
Shimbu mungulemba muno.`,

`Ye ola yipema yino,
Yiwape mangumwesayo.
Ndo Mwene makangwijila.
Mba mwilu munguzezuka.
Mwene makangwalumuna.
Chipangula makangwaha:
Ha kuya mungwiwuluka
Ola yino ya kulemba.`
    ]
  },

  330: {
    titulo: "Mwene, tulawise",
    musica: "R. S. 65",
    estrofes: [
`Mwene, tulawise,
Olola kwoko lie,
Amba ni liji linene,
Tuvwise ndongo je.`,

`Mwene, tulawise,
Tuli kumeso je,
Uhanjike, Mwene wetu,
Mba utuwahise.`,

`Mwene, tulawise,
Ku tulo twa kufwa;
Haliapwa utufujele
Ni mwiku wa Yena.`,

`Mwene, tulawise,
Hanga zala twivwe
Ha mbolo ya miaka yeswe;
Mwene, tukuchise.`,

`Mwene, tulawise,
Lemesa Jina lie;
Mwe Spiritu atukwase
Kulaula mu mbunge.`
    ]
  },

  331: {
    titulo: "Kasengo mupema Yesu",
    musica: "R. S. 559 S. S. 319",
    estrofes: [
`Kasendo mupema Yesu,
Ye milonga yetu se,
Walitwikileyo yeswe,
Hanga tuyishikise,
Kevwe twalilimbalimba,
Twalitwika yilemu,
Mumu kutwatwalileyo
Kuli mwe Mwene wetu.`,

`Kachi chuma cha kuzeza,
Kachi luyinda mweka:
Yena kanda ulinyenga,
Lweza Mwene we wika.
Weka wakuhi ngwe Yesu,
Kutuchiza chinyengo:
Yeswe twakuyisa kenu,
Kuli Mwene twalayo.`,

`Kachi twalilimbalimba
Ni yilemu ya hashi,
Twala ku Chiswamo chetu.
Yesu Iye Chikwashi.
Kachi akwenu makumbila,
Twala kuli Mwene we;
Moko jenyi makufunga,
Kumuwivwa chiseke.`
    ]
  },

  332: {
    titulo: "Kafunga ketu munene",
    musica: "R. S. 600",
    estrofes: [
`Kafunga ketu munene,
Uhwimino wa atu je.
Mu Jina lie kuno tuli,
Tuvwise kama lie Liji.`,

`Haliapwa utulongese,
Mbunge jetu jihomboke,
Mukana we wa mapanga.
Tulise kama, Kafunga.`,

`Yikalu yeswe ya hashi,
Che kwonga, yipi ni shili,
Yinatupihisa mbunge,
Kashika utuwahise.`,

`Kafunga ketu mupema.
Watuzangile ndo kufwa;
Yikola yetu ya mbunge,
Ni vumbi lie uyichize.`
    ]
  },

  333: {
    titulo: "Nyi yiteli yinaleme naye",
    musica: "R. S. 592",
    estrofes: [
`Nyi yiteli yinaleme naye,
Hapwa kulemba! hapwa kulemba!
Nyi yinyengo ya kutuwa mbunge,
Zambi makuwahisa.`,

`Hapwa kulemba! Hapwa kulemba!
Kuli mwe Zambi mwilu;
Wakuhi mukwa kulifwa nenyi,
Tata Zambi ya mwilu.`,

`Kachi lamba ni kunenganyana,
Hapwa kulemba! Hapwa kulemba!
Nyi walela, unafupu mana,
Zambi kumakakwaha.`,

`Chipwe kufwa, hanji unapinji,
Hapwa kulemba! Hapwa kulemba!
Mukazuka vumbi lienyi linji,
Zambi kumakukwasa.`
    ]
  },

  334: {
    titulo: "Vula muwape wa Zambi",
    musica: "S. S. 306",
    estrofes: [
`Vula muwape wa Zambi,
Lino lie liji pundu;
Kumakanoka he hashi,
Wa kuli Mwene kwilu.`,

`Vula muwape,
Vula muwape, ngwenyi,
Watwaha kamwe kakepe,
Hindu munji twafupa.`,

`Vula muwape wa Zambi.
Atutumine, Mwene!
Kuhuzuluka tunechi,
Kulita ni Liji lie.`,

`Vula muwape wa Zambi,
Tuma musono uno;
Tunakulembe, Yehova,
Nokesa vula mwilu.`
    ]
  },

  335: {
    titulo: "Zambi apwe hamwe",
    musica: "R. S. 942. S. S. 298",
    estrofes: [
`Zambi apwe hamwe ni yenu,
Ni mu jila anutwale,
Anukwase yenu eswe;
Zambi apwe hamwe ni yenu.`,

`Ndo mutuheta, eswe hamwe,
Ndo ku molu ja Yesu mwilu;
Ndo mutuheta, eswe hamwe;
Zambi apwe hamwe ni yenu.`,

`Zambi apwe hamwe ni yenu,
Ni mapulwa jenyi Mwene,
Anufunge, anulise;
Zambi apwe hamwe ni yenu.`,

`Zambi apwe hamwe ni yenu,
Chipwe lamba munumona,
Anulembejeke kama;
Zambi apwe hamwe ni yenu.`,

`Zambi apwe hamwe ni yenu,
Anutwamise ni vumbi,
Anulamwine ku yipi;
Zambi apwe hamwe ni yenu.`
    ]
  },

  336: {
    titulo: "Spiritu ni pangu lie",
    musica: "S. S. 199",
    estrofes: [
`Spiritu, ni pangu lie
Ku mbunge nguwahise;
Kwalajala chinyisa,
Nguzalise ni mwalwa.`,

`Spiritu, ni tachi je
Ukangutakamise;
Ngunalele, ngukwase,
Hanga ngukajikize.`,

`Spiritu, ni chiseke
Chinyengo unguchize;
Ngukwimbile musono,
Mumu wangwaha mwono.`,

`Spiritu, ngutomese
Ku shili ni uhenge;
Hanga ngukulingile,
Chipwe ku miaka yeswe.`
    ]
  },

  337: {
    titulo: "Zambi Iye Zango mwene",
    musica: "R. S. 6",
    secao: "Ya Sango Lipema",
    estrofes: [
`Zambi Iye Zango mwene,
Mba matangwa eswe ngwe
Yuma yeswe yatulweza,
Zambi lie Zango Iye.`,

`Aleluya! ambulula.
Chikuma chipema pe;
E ngwo, Zambi Iye Pangu,
Zambi lie Zango Iye.`,

`Zambi Iye Zango mwene,
Ambulwila Sango pe,
Yesu kutufupa yeza,
Zambi lie Zango Iye.`,

`Zambi Iye Zango mwene,
Twivwe keke lino nyi?
A milima twambulwile,
Zambi lie Zango Iye.`,

`Zambi Iye Zango mwene,
Lino Sango liaha ngwe.
Mu mukanda tunatange,
Zambi lie Zango Iye.`,

`Zambi Iye Zango mwene,
Fulielenu lie Liji,
Hanga Kristu anulamwine,
Zambi lie Zango Iye.`
    ]
  },

  338: {
    titulo: "Mwe Zambi watuzangile",
    musica: "R. S. 114. S. S. 17",
    estrofes: [
`Mwe Zambi watuzangile,
Yetu akwa kufwa;
Kashika Yesu wejile,
Mukutulamwina.`,

`Zambi ni vumbi lienyi,
Watumine Yesu,
Mukufwila akwa shili.
Haze ha kulusu.`,

`Tuli ni Sango lipema.
Maliji a mwono;
Waze akwa kufuliela,
Machina uhiso.`,

`Tuyenu nikwambujola,
Lufuma wa Yesu,
Ndo tangwa mutumumona.
Mwilu mu mahietu.`
    ]
  },

  339: {
    titulo: "Chamwenemwene",
    musica: "S. S. 367",
    estrofes: [
`Chamwenemwene che chikuma,
Ngwo, wafwile mwe Yesu,
Mukulamwina akwa shili,
Tuvwisenu akwetu.`,

`Chikuma che chipema.
Se Yesu wafwile,
Eswe mamufuliela,
Maasambisa wate.`,

`Lamba lienyi mba hiliahwa,
Hamuhingisa mwilu,
Ha chindume cha mwe Zambi,
Mwono wa uhindukilo.`,

`Yito yichili ha mutwe,
Ya chipenya cha mbimbo
Ni ha moko ni ha molu
Amutuwile mbambo.`,

`Yito ya kunyingikisa
Vumbi watuvwilile;
Se kufwila atu eswe
Zambi wamutumine.`,

`Twiwulukenu, akwetu,
Yesu kumeza nawa
Mukutwala atu jenyi,
Mwilu kuli mwe Tata.`
    ]
  },

  340: {
    titulo: "Tala Ngeji ku pito",
    estrofes: [
`Tala Ngeji ku pito lia mbunge,
Kakungongwela matangwa eswe;
Yesu achili nikukutata,
Ika te kusolo kumunjisa?`,

`Kanamana ni usona wa mbunge,
Kazanga kukwaha che kuwaha;
Vumbi mevwila akwa kole jenyi,
Lienalio vumbi lienyi liahiana.`,

`Nyi mwe Kasendo wamwenemwene?
E, ngwo, Mwenawo mupema wate;
Iye watulile mwono wenyi.
Yivulumunyi akaalamwine.`,

`Katuka, mba tumusakwilenu,
Mbila, mukwetu, shili ye yeswe;
Hichikayo ya kwonwona mbunge,
Ngeji wa mwilu hanga anjile.`
    ]
  },

  341: {
    titulo: "Mweswe mukwa kwivwa",
    musica: "R. S. 93. S. S. 389",
    estrofes: [
`Mweswe mukwa kwivwa, ambulula,
Mukuvwisa eswe Sango Lipema;
Ku yifuchi anji kanda alivwa,
Mweswe wa kutá, eze.`,

`Mweswe wa kutá, mweswe wa kutá,
Tutwalenu liji lia kulakenya,
Zambi Tata yetu kanazange eswe,
Mweswe wa kutá, eze.`,

`Mweswe mukwa kwiza kanda ashimbula,
Pito lichili liawashi, anjile;
Mumu Yesu Jila ya mwono Iye.
Mweswe wa kutá, eze.`,

`Mweswe wa kutá, lie Liji lia Zambi,
Lia kusambilila mwe mukwa shili;
Ku manyinga a Yesu, hanga asambe,
Mweswe wa kutá, eze.`
    ]
  },

  342: {
    titulo: "Ivwenu mikelenge",
    musica: "R. S. 151. S. S. 356",
    estrofes: [
`Ivwenu mikelenge
Ya lie Sango Lipema,
Kuyinatushinjiliza
Ulamwino chawana.`,

`Zambi yatuzanga,
Mwanenyi yecha hano,
Eswo a kumufuliela
Kumatambula mwono.`,

`Ivwenu! Kuhiohia.
Ku yifuchi, mba kweswe;
Ivwenu! Chawana,
Lie Sango Lipema pe.`,

`Ivwenu mikelenge
Ya lie Sango Lipema,
Neyo yinatulakenya
Chiwanyino chipema.`,

`Ye mbolo ya mwono
Nguli nayo, nukalie,
Ni milonga yenu ngengu
Muyikatoma yeswe.`,

`Ivwenu mikelenge
Ya lie Sango Lipema,
Neyo yinatutoweza,
Ngwo. Kanda nushimbula.`,

`China nikawashi,
Kanda nukalaluka,
Chipwe kutala kunyima.
Mokomoko munufwa.`,

`Ivwenu mikelenge
Ya lie Sango Lipema,
Neyo yinatuwahisa,
Ngwo, Manukonekena.`,

`Lie Sango Lipema
Kuli eswe lineza,
Hanasemuka musono
Chilamwina, mwe Mwene.`
    ]
  },

  343: {
    titulo: "Zambi ku vumbi lienyi",
    musica: "S. S. 667. G. B. 379",
    estrofes: [
`Zambi ku vumbi lienyi
Watumine Mwanenyi,
Ha kulusu wafwile,
Hali yetu, mwe Mwene.`,

`Tala uhenya wenyi,
Kwe kumeso ja Mwene!
Wa kulweza akwa shili
Che kuzanga cha Zambi.`,

`Shili ni kufwa yahwa,
Yesu hanahinduka;
Mwene mu uhenya mwali,
Che kuwaha cha Zambi!`,

`Eswe a kufuliela,
Mwono kakutambula;
Eswe a kushikisa
Kuli mwe Mwene wika.`,

`Mwene kumeza nawa.
Kumeza kututwala;
Mba mutukemba mwilu
We ulemu wa Yesu.`
    ]
  },

  344: {
    titulo: "Ungwambulwile Sango",
    musica: "R. S. 132. S. S. 1131",
    estrofes: [
`Ungwambulwile Sango
Lia yuma ya mwilu;
Lia kungulumbunwina
Kuzanga cha Yesu.`,

`Ungwambulwile kama,
Ni maliji ashi,
Se chishi mana anji,
Nguli mukwa shili.`,

`Ungwambulwile Sango,
Ungwambulwile Sango,
Ungwambulwile Sango,
Lia vumbi lia Yesu.`,

`Ungwambulwile kama,
Makoke ni vumbi,
Hanga ngwivwe kanawa
Kuzanga cha Zambi.`,

`Ungwambulwile kanji,
Ni mungupanjika;
Ngufumbe Sango lieswe,
Mba mungunyingika.`,

`Ungwambulwile wika,
Lie Sango lia Yesu
Lia kungutalikisa
Ku yuma ya mwilu.`,

`Yuma yeswe ya hashi,
Yinangupihisa.
Ungwambulwile Sango
Lia kunguwahisa.`
    ]
  },

  345: {
    titulo: "Sango lipema lia Yesu",
    musica: "R. S. 456. S. S. 43",
    estrofes: [
`Sango Lipema lia Yesu,
Ungwambulwile lieswe;
Sango Lipema lilemu,
Ha mbunge lisoneke.`,

`Ngwe e angelo chihuji,
Embile mwaso hamwe,
Uhenya te kuli Zambi,
Sango Lipema nguté.`,

`Sango Lipema lia Yesu.
Ungwambulwile lieswe;
Sango Lipema lilemu,
Ha mbunge lisoneke.`,

`Nikulitwamina kulia
Mu puya wapwilemo,
Katatu amwesekele,
Iye wakumbileko.`,

`Chipwe wakilikichile,
Yevwa yinyengo yetu;
Chiswale, amusawile,
Ni alitunyineye.`,

`Mba amuhachile mbambo.
Yevwa yikola yinji:
Yamusa mu fuka hano.
Yahindukamo, Mwene!`,

`Sango lia zango ni vumbi.
Ngulivwe cheka, nguté,
Ku meso masoji anji.
Zango lienyi linene!`
    ]
  },

  346: {
    titulo: "Afumane e manyinga",
    musica: "R. S. 104. S. S. 113",
    estrofes: [
`Afumane e manyinga,
Hali eswe ahichile;
Mwana Zambi afumane
Se kufwa watumwenene.`,

`Nahambulukile kusuku.
Lamba linji nalimwesene,
Ku manyinga ngupemese,
Mba ku mbunge mungutoma.`,

`Ngutomese kama,
Ngutomese kama,
Ku manyinga ngupemese,
Mba ku mbunge mungutoma.`,

`Mbimbo amuyinjilile,
Kulusu yalemene naye;
Lamba linene wavwile,
Mba ku kufwa wakumbile.`,

`E, ngutaleko ku manyinga.
Ngulipemese ku shili yami,
Ku manyinga ngupemese,
Mba ku mbunge mungutoma.`,

`Yami mukwa kupianguka,
Mbunge yinapiyi wate;
Ngengu ye milonga yami,
Kulisambisa chakuhi.`,

`Mwene, kuli Yena nguneza,
Ngunatá pundu ku Liji lie,
Ku manyinga ngupemese,
Mba ku mbunge mungutoma.`
    ]
  },

  347: {
    titulo: "Ngwe mapanga a kutoka",
    musica: "S. S. 472",
    estrofes: [
`Ngwe mapanga a kutoka,
Eswe twahambuluka;
Kuheta mwilu nafupa,
Kulihi yili jila?`,

`Yami Nguli ye Jila ni Umwenemwene ni Mwono;
Niumwe meza kuli Tata shina ni Yami.`,

`Maliji akwo angushima.
Akwo nakakashana;
Kuwana Zambi nazanga.
Mba iya mangukwasa?`,

`Mba kuli Kristu, ye Jila,
We Mwono ni lie Pangu,
Nguneza angusongwele,
Ku maha Tata mwilu.`
    ]
  },

  348: {
    titulo: "Liji lia kulakenya",
    musica: "R. S. 175 S. S. 425",
    estrofes: [
`Liji lia kulakenya, Liji lipema pe;
Liji liahiana eswe kuhwimisa mbunge.
Nyi lamba nyi chiseke, nyi pami, nyi woma;
Ngunevu Yesu, ngwenyi, Tweya; mba ngunatá.`,

`Tweya, tweyenu, tweya, tweyenu.
Yenu akwa yikatalo, tweya, tweyenu.`,

`Mbunge yami. te kuchi muchina Sepa lie?
Kundama kuli Mwene hanga ulikate.
Yami chishi ni tachi, shili yangulema;
Mu jila ya ululi nakuhambujoka.`,

`Nalemba, Mwene wami, ungukundamise
Hehi ni Yena, hehi linongote, ngwivwe;
Mba kweswe mungutwama, mulakenya, tweya,
Ndo ku yifuchi yeswe mungukukaula.`
    ]
  },

  349: {
    titulo: "Wangufwilile",
    musica: "R. S. 173. G. B. 245",
    estrofes: [
`Wangufwilile mwe Chilamwina.
Mba ku uhiso yangutusula;
Mweswe mafuliela kuli Mwene
Matwama ni Mwono.`,

`Mwono! Mwono! wa miaka yeswe!
Ivwenu! Ivwenu! Liji lia Yesu;
Mweswe mafuliela kuli Mwene,
Matwama ni mwono.`,

`Hali Mwene Yesu atwikile
Shili yami ni uhenge weswe;
Kashika mweswe mamufuliela,
Matwama ni mwono.`,

`Yami napwile mukwa kutoka,
Yami mukepe, mukwa kuswala;
Hindu se Mwene kangufwilile.
Natwama ni mwono.`,

`Kashika, panjikenu akwetu,
Maliji ano apema pundu;
Mweswe mafuliela kuli Yesu,
Matwama ni mwono.`
    ]
  },

  350: {
    titulo: "Mwe Yesu watukulile",
    musica: "R. S. 103",
    estrofes: [
`Mwe Yesu watukulile,
Chilamwina munene;
Mwono wenyi wawechele,
Chilamwina munene:`,

`Chilamwina munene Mwene Yesu Kristu,
Chilamwina munene mwe Mwene Yesu.`,

`Watulile mwono wenyi.
Chilamwina munene;
Kungulamwina ku shili,
Chilamwina munene.`,

`Hamwe ni yami kakwenda,
Chilamwina munene;
Ni kechi kanguhichika,
Chilamwina munene.`,

`Nakwenda hamwe ni Yesu,
Chilamwina munene;
Ndo mangutwamisa mwilu,
Chilamwina munene.`
    ]
  },

  351: {
    titulo: "Mwe Mwana-panga",
    musica: "Musical Messages, 37",
    estrofes: [
`Mwe Mwana-panga wa Zambi,
Yesu chilamwina chami;
We mwono wenyi wechele.
Se Mwene wangufwilile.`,

`Te Yesu wanguzangile,
Kashika wangufwilile.`,

`Mwe Zambi wamutumine,
Mwanenyi Yesu, mba Iye
Wangukulile ku kufwa;
Lie vumbi lienyi liahiana.`,

`Nawahilila chikolo,
Te mwilu mungutwamamo;
Nafuliela kuli Mwene,
Te Yesu wangufwilile.`,

`Mba muze mangutambika,
Hamwe ni anenyi kupwa;
Kumungusakwila pundu.
Muze mungunjila mwilu.`
    ]
  },

  352: {
    titulo: "Ahachile Mwene Yesu",
    musica: "R. S. 222",
    estrofes: [
`Ahachile Mwene Yesu
Kuze ku mutondo;
Ni mumu wanguzangile,
Iye wafwileko.`,

`Wafwile! Wafwile!
Kuze ku Kavwale;
Manyinga jenyi atela,
Hali yami.`,

`Chipangula amusele
Cha mbimbo, ku mutwe;
Chocho amulelesele,
Ni amuyungile.`,

`Mba kuze ku ye kulusu,
Ivwa liji lienyi,
Ngwenyi. Tata akonekene
Chize analingi.`,

`Liji lienyi napanjika,
Ngunamuwayila;
Mwono wenyi yatumbika,
Mukungulamwina.`
    ]
  },

  353: {
    titulo: "Longeshi wahetele",
    musica: "R. S. 118. S. S. 366",
    estrofes: [
`Longeshi wahetele kuli Yesu,
Hanga amuhule ye jila pundu;
Yesu Kristu ngwenyi, Chatamba yenu
Kusemuka kwilu.`,

`Chatamba yenu eswe,
Kusemuka kwilu;
Ni yenu, chatamba chamwenemwene
Kusemuka kwilu!`,

`Ivwenu maliji, kuli yenu atu,
Ashindakenyeneho Mwene Yesu,
Ivwenu maliji, chatamba yenu
Kusemuka kwilu.`,

`Nwazanga kunjila mu uhwimino,
Ni kwimbamo hamwe ni kule miaso?
Kuzukayo yeswe chatamba yenu
Kusemuka kwilu.`
    ]
  },

  354: {
    titulo: "Yesu, kanda unguhiana",
    musica: "R. S. 280. S. S. 488",
    estrofes: [
`Yesu, kanda unguhiana,
Ungwivwe kama,
Se akwo unatambula,
Kanda unguhiana.`,

`Chilamwina,
Ungwivwe kama,
Se akwo unatambula,
Kanda unguhiana.`,

`Ku chitwamo che cha vumbi,
Ngwambe. nguswame,
Ngukufuliele.
Nikulemba ungukwase,`,

`Ku ululi we natala,
Ngukundamise;
Huzulula mbunge yami,
Ungulamwine.`,

`Yena, uhwimino wami,
We mwono pundu;
Ngwe Yena niumwe hashi,
Mba niumwe mwilu.`
    ]
  },

  355: {
    titulo: "Ambulwila akwa shili",
    musica: "S. S. 390",
    estrofes: [
`Ambulwila akwa shili.
Ngwo, Yesu maatambula;
Eswe akwa kutoka,
Iye maalamwina,`,

`Lie liji - tulitwale,
Kazanga - akwa shili;
Twambenu - liji lino,
Kazanga - akwa shili.`,

`Kundamenu, nuhwime.
Ivwenu Liji lienyi;
Kumatambula eswe,
Kanatoko mu shili.`,

`Kashika ni mbunge pe,
Ngunahwimi musono;
Yoze wangukulile
Kanguchiza uhiso.`,

`Kazanga akwa shili,
Kumaatomesa mbunge;
Chipwe yami, mwe mupi,
Mwilu akangunjise.`
    ]
  },

  356: {
    titulo: "Hali yetu akwa shili",
    musica: "(Alex. Hymns No 3.) 29",
    estrofes: [
`Hali yetu akwa shili.
Zambi wasolwele vumbi,
Se watumine Mwanenyi
Mukutulamwina:
Ha kulusu watufwilile,
Haze wamanunwine yeswe,
Mwono wa miaka watuhele,
Tunamusakwila.`,

`Wahindukile ni mwono.
Achili hamwe ni Tato.
Se Hako lietu musono,
Tunawahilila;
Kumeza nawa Mwene Yesu,
A kusamba kutwala mwilu,
Mba nikulifwa nenyi pundu,
Mutumuhalisa.`
    ]
  },

  357: {
    titulo: "Kulili pito liawashi",
    musica: "S. S. 372",
    estrofes: [
`Kulili pito liawashi,
Ku kulusu ya Yesu;
Lienalio kuli a shili,
Unjililo wa mwilu.`,

`Linene liapwa lie vumbi.
Liasela pito liawashi,
Hali - yami
Liawashi hali yami.`,

`Lia kwazulukila eswe,
Hanga afupe mwono;
Ni pichi ni chiswale te,
Kechi kafweta ndando.`,

`Lishinjikenu kunjila,
Shimbu kanda alijila;
Ya uhenya mwilu usona
Kafwa kunushi kwivwa?`,

`Lie lamba lietu lia hashi,
Ha sali mututula,
Kuwaha chetu kuchili,
Ni Mwene mutukaula.`
    ]
  },

  358: {
    titulo: "Muze Zambi ha shakulu",
    musica: "S. S. 144",
    estrofes: [
`Muze Zambi ha shakulu,
Wafumbile anenyi,
Shina ku manyinga, ngwenyi,
Kusamba chakuhi.`,

`Lie Liji liamwenemwene,
Lia Zambi Yehova;
Ha kumona e manyinga,
Mungunuzomboka.`,

`Kashika wakatukile
Mwilu, Yesu Kristu,
Mwe Mwana-panga wa Zambi,
Mukufwila yetu.`,

`Kristu chipeka cha shili
Nichimwe akwete;
Ha shili yetu wafwile,
Mukuchiza yeswe.`,

`Ku kufwa wahashishile
Lie vumbi lia Zambi,
Kusambisa ni ululi,
Ku manyinga Jenyi.`,

`Uhindukilo wa Yesu
Mukachi ka afu,
Wenawo chinyingi chetu,
Milonga yinahu.`,

`Uhiso wakuhi nawa,
Kutuchi katoka;
Ku miaka yeswe ni Yesu
Hamwe mutuhwima.`
    ]
  },

  359: {
    titulo: "Mwene wetu Yesu",
    musica: "«Chavuma»",
    estrofes: [
`Mwene wetu Yesu katuzanga,
Katuzanga, katuzanga;
Mwene wetu Yesu katuzanga,
Wejile mukutufwila.`,

`Mwene wetu Yesu waliechele,
Waliechele, waliechele,
Mwene wetu Yesu waliechele,
Hanga akatulamwine.`,

`Mwene wetu Yesu yahinduka,
Yahinduka, yahinduka;
Mwene wetu Yesu yahinduka,
Mba walisolwele nawa.`,

`Mwene wetu Yesu yahiluka,
Yahiluka, yahiluka;
Mwene wetu Yesu yahiluka,
Hamwe ni Tato kutwama.`,

`Mwene wetu Yesu matambula,
Matambula, matambula;
Mwene wetu Yesu matambula,
Eswe a kumufuliela.`,

`Mwene wetu Yesu matwijila,
Matwijila, matwijila.
Mwene wetu Yesu matwijila.
Mba mutukawahilila.`,

`Mba yenu akwetu, fulielenu:
Fulielenu, fulielenu:
Mba yenu akwetu, fulielenu:
Kuli Mwene wetu Yesu.`
    ]
  },

  360: {
    titulo: "Lie Sango lia kuhiohia",
    musica: "S. S. 129",
    estrofes: [
`Lie Sango lia kuhiohia, lipema lia Zambi;
Mba kweswe linahete, kusuku ni kwihi.
Ivwenu atu eswe, lia kunulakenya,
Kulilamwina mwono, kachi munuliumba.`,

`Mweswe makaliumba, mweswe makaliumba,
Mweswe makaliumba ha lie Jina lia Yesu;
Mweswe makaliumba, mweswe makaliumba,
Makalilamwina kuli Mwene Yesu.`,

`Yenu nwakupuputa, nunende kusuku,
Chikoka che cha shili washi hichikenu;
Pwilenu mwatemuka ni pangu lia vumbi,
Yesu wahwekesamo ku manyinga jenyi.`,

`Nwalemewa ni shili, kanda nushimbula,
Te Yesu manutata mukunuhwimisa;
Yilemu ni ya lamba wambachile kulu,
Se Mwene wayihwisa, kashika tweyenu.`
    ]
  },

  361: {
    titulo: "Manyinga kwali alemu",
    musica: "S. S. 419",
    estrofes: [
`Manyinga kwali alemu,
A kuli Imanwele,
Maswamamo akwa shili,
Atoma to mapwa.`,

`Atoma to mapwa!
Atoma to mapwa!`,

`Ha kulusu mwe muhuza,
Yalitumbikila;
Mba yami mukwa shili pwi.
Chocho mungutoma.`,

`A, Mwana-panga wa Tata.
Manyinga akumbe,
Ndo eswe a kufuliela.
Ku shili atusuke.`,

`Se namwene manyinga je
Kusulumiokena,
Mungwambujola zango lie.
Ku miaka ni miaka.`,

`Muze mu fuka lie limi
Kumulikahola,
Mwaso upema wahiana
Mungukakwimbila.`
    ]
  },

  362: {
    titulo: "Chika muchipemesa",
    musica: "R. S. 99",
    estrofes: [
`Chika muchipemesa?
E manyinga a Yesu wika.
Chika muchinguwuka?
E manyinga a Yesu wika.`,

`Manyinga alemu!
A kutomesa to;
Akuhi eka ngwo,
E manyinga a Yesu wika.`,

`Ni ha kungusambisa,
E manyinga a Yesu wika.
Ni ha kunguwanyisa,
E manyinga a Yesu wika.`,

`Ni ha kungukukila,
E manyinga a Yesu wika.
Sambukila hatwaha.
E manyinga a Yesu wika.`,

`Nakukumba no nawa,
E manyinga a Yesu wika.
Mwilu mungukaheta.
Ku manyinga a Yesu wika.`
    ]
  },

  363: {
    titulo: "Kundamenu!",
    musica: "S. S. 424",
    estrofes: [
`Kundamenu! Lie Liji lia Yesu,
Lia kuwahisa, Mwene wa mwono.
Nwakulikatalisa ni uhuka,
Kundamenu, mungunuhwimisa.`,

`Kundamenu, kundamenu,
Kundamenu, hanga ngunuhwimise,
Ngunuhwimise, ngunuhwimise.`,

`Shili yinanuvwisa yikola;
Eswe ni pami halakanenu;
Yikola kumuyihwa, ni lamba,
Ni yipi yeswe, mba kundamenu.`,

`Nyi kufwa, yenu nwakuchikima
Mu mbunge, se woma wanukumba;
Itenu fuji, mwongo ukahwe.
Kundamenu, mba mwono ngunwehe.`,

`Ni mwono ni kuhwima cha mbunge.
Yesu masela anenyi eswe;
Matangwa ano kumevwa nawa
Kuwaha cha kutwala ku miaka.`
    ]
  },

  364: {
    titulo: "Sango kuli Mwene, mba",
    musica: "R. S. 98. S. S. 411",
    estrofes: [
`Sango kuli Mwene mba, Aleluya!
Himungukwambulwilalio;
Chili mu usendo ngwe, Aleluya!
Tala, mba mutwama ni mwono.`,

`A, mukwetu, talako,
Tala kuli mwe Yesu!
Chili mu usendo ngwe, Aleluya!
Tala, mba mutwama ni mwono.`,

`Sango lia kuzanga eswe, Aleluya!
Haliapwa Sango ivwako:
Wachambile Mwene ngwe, Aleluya!
Tala, mba mutwama ni mwono.`,

`Kakushinjilizawo, Aleluya!
We mwono mukazukawo;
Chino wika, talako, Aleluya!
Tala, mba mutwama ni mwono!`
    ]
  },

  365: {
    titulo: "Eswe hanavulumuna",
    musica: "R. S. 335",
    estrofes: [
`Eswe hanavulumuna,
Se Zambi wachambile,
Kashika tunganda twenyi,
Kakwambulwila eswe.`,

`Yesu masanyika, neye
Ni vumbi malakenya,
Hanga ukwate kufuliela,
Kanda ulituna;
Achili nikutata,
Achili nikutata,
Haliapwa makutata,
Akulamwine.`,

`Te liji likwo kulili
Panjikako, ulivwe;
Zambi se watuzangile,
Mwanenyi watumine.`,

`Yesu watwamine hashi,
Nikumonaho lamba;
Watunjililile kufwa,
Mwilu kutwazulwila.`,

`Tangwa lia kulilamwina
Te musono; kulutwe
Mulikeza lia uhiso,
Kuli Yesu uchinyine.`
    ]
  },

  366: {
    titulo: "Ha kutala Yesu wafwile",
    musica: "R. S. 169",
    estrofes: [
`Ha kutala Yesu wafwile ha kulusu.
Mwono kuuli mukulichijila;
Mweswe mukwa shili, talako kuli Yesu.
Wafwile mukukulamwina.`,

`Wa, Wa, we mwono!
Ha kutala Yesu wafwile ha kulusu,
Mwono kuuli kulichijila.`,

`Kuchi te wafwile nikumbata ye shili,
Kachi kamutwikile shili ye?
Ni ku lumbu manyinga ahichile kuchi,
Kachi kongo lie kafwetele?`,

`We uhiso kuchiza masoji kahona.
Te manyinga wika maukatwisa:
Hali Yoze wika waamwangine kashika,
Shili ye yeswe langumuna.`,

`Kanda uhangulula. Zambi mwene wambile,
Ngwo, Nichimwe chasala chakuhi;
Ha songo lia miaka Kristu wasolokele,
Ye milimo wamanunwine.`,

`Zuka mba musono ni mukawahilila,
We mwono kakuhana chawana;
Ukanyingike pundu ngwo, kufwa hichahwa,
Se Yesu ni mwono katwama.`
    ]
  },

  367: {
    titulo: "Mweswe kanatá",
    musica: "R. S. 201. S. S. 400",
    estrofes: [
`Mweswe kanatá kuli Mwana-Zambi,
Ha kulusu Iye watufwilile.
We mwono wa miaka mazuka wana,
Se Yesu wakangana kulamwina.`,

`Mukwetu. Mwene kanakusanyika,
Manyinga jenyi wechelele kuka,
Hanga akukile akwa milonga,
Se Yesu wakangana kulamwina.`,

`Mweswe matayiza Maliji a Zambi,
Ngwo, Manyinga a Yesu akwete tachi
Kutomesa mbunge, machina kufwa,
Se Yesu wakangana kulamwina.`,

`Mweswe malumuka, mambila shili.
Mukunjisa Yesu mu mbunge yenyi,
Malimwesa mwono, kechi katoka,
Se Yesu wakangana kulamwina.`
    ]
  },

  368: {
    titulo: "Ahashi atokele",
    musica: "R. S. 157. S. S. 417",
    estrofes: [
`A hashi atokele mu milima,
Lie Pangu lia hashi, Yesu,
Neye wejile mukwapangulwisa.
Lie Pangu lia hashi, Yesu.`,

`Tweya ku Pangu, tweya, tweya!
Kulinapanguka zwalala;
Napupuchile, hinamona;
Lie Pangu lia hashi, Yesu.`,

`Milima yakuhi kuli anenyi,
Lie Pangu lia hashi, Yesu,
Mu pangu twendenu kunyima yenyi.
Lie Pangu lia hashi, Yesu.`,

`Mba akwa milima. nwakupuputa,
Lie Pangu lia hashi, Yesu,
Litumbikilenu, manutambula,
Lie Pangu lia hashi, Yesu.`,

`Ngwo, Mwilu mwalwa keshi kuhonamo.
Lie Pangu lia mwilu, Yesu,
Mwe Mwana-Panga Iye Pangu mwimbo.
Lie Pangu lia mwilu, Yesu.`
    ]
  },

  369: {
    titulo: "Ndotolo ku kuno kwali",
    musica: "R. S. 291. S. S. 89",
    estrofes: [
`Ndotolo ku kuno kwali,
Mukwa kulembejeka;
Maliji jenyi a vumbi,
Ivwako haliapwila.`,

`Mwaso uno upema,
Mwaso uno wahiana,
Jina lino lipema,
Yesu, Mwene Yesu.`,

`Makonekena shili ye,
Ivwako liji lienyi;
Mu jila enda ni Mwene,
Mwilu mutwama nenyi.`,

`Mba Vulie! Jina lia Yesu,
Kuvuluka nafwila,
Ulemu weswe twechenu
Kuli mwe Mwana-panga.`,

`Lie Jina lienyi linate,
Kuchinyisa we woma;
Liahiana majina eswe,
Lie Jina lia kuwaha.`
    ]
  },

  370: {
    titulo: "Shili kuyakukoka lamba",
    musica: "Umbundu 23",
    estrofes: [
`Shili kuyakukoka lamba,
Fweto, che kufwa chamuchiali;
Iya mahasa kulamwina?
Ngwetu. Yesu, twamufuliela.`,

`Akwa kufuliela chikolo,
Nyi makaula Yesu mu jila.
Matangwa eswe Iye Chikwashi,
Kechi kaambila nichimwe.`,

`Akwa Kristu, eno tumbaji,
Mana afupa, alongoloke,
Ku Maliji a Zambi mwene,
Hanga alulikise mbunge.`,

`Kufuliela malalaminya,
Malikoleza kwononoka;
Kechi kasoloka ni sonyi,
Se mwilu Mwene Yesu mwali.`
    ]
  },

  371: {
    titulo: "Kuli Yesu hiunayi",
    musica: "R. S. 171. S. S. 379",
    estrofes: [
`Kuli Yesu hiunayi kupema?
Ku manyinga unapeme, nyi?
Kuli Mwene wafuliela haliapwa?
Ku manyinga unapeme, nyi?`,

`Wapema, wapema.
Ku manyinga a Mwana-Panga?
Ni mazalo je apwa atoma to?
Ku manyinga unapeme, nyi?`,

`Ni ku lumbu lienyi kuwakwenda nyi?
Ku manyinga unapeme, nyi?
Unahwimi muli mwe Chilamwina?
Ku manyinga unapeme, nyi?`,

`Nyi Sandungi meza mukasamba, nyi?
Ku manyinga unapeme, nyi?
Mbunge muyipema ku meso jenyi?
Ku manyinga unapeme, nyi?`,

`Zulako yipuzu ya luchisa we
Wa ku mbunge, mba mukapema;
Yesu kanakangana kulamwina.
Ni manyinga mwopwa mupema.`
    ]
  },

  372: {
    titulo: "Musono hinwevwa nawa",
    musica: "R. S. 250. S. S. 381",
    estrofes: [
`Musono hinwevwa nawa,
Sango lia kuwahisa;
Haze Yesu malakenya,
Kanda numulituna.`,

`Kundamenu, kundamenu,
Kuli Yesu nutale:
Fulielenu, fulielenu,
Hanga mwono anumwese.`,

`Miaka yapalika kulu,
Nwalaluka ni shili;
Kuyilalaminya, kufwa.
Yimbile nikawashi.`,

`Tenu, tangwa liasendala,
Shimbu kanda litoka;
Chinenu ufuku muwiza,
Wa ku miaka ni miaka.`,

`Alumukenu ku mbunge,
Shili litwaminenu;
Manusambisa, mwe Zambi,
Ku manyinga a Yesu.`
    ]
  },

  373: {
    titulo: "Yenu akwetu, tweyenu",
    musica: "R. S. 390. S. S. 134",
    estrofes: [
`Yenu akwetu, tweyenu
Kuli Mwene Yesu;
Fulielenu lie Sango,
Lie lia Mwene wetu.`,

`Tweyenu, tweyenu,
Kuli Mwene Yesu;
Fulielenu ni mbunge
Kuli Mwene Yesu.`,

`Yesu watufwilile,
Mukutulamwina
Ku shili ni Satana,
Lamba ni utenu.`,

`Mwene makawahisa
Mweswe matayiza,
Nyi mbunge makunjika,
Kuli Chilamwina.`,

`Yesu kakulamwina,
Akwa shili wika,
Ku milonga ya mbunge
Mwene maatomesa.`
    ]
  },

  374: {
    titulo: "Ivwenu akwetu, Maliji",
    musica: "R. S. 249",
    estrofes: [
`Ivwenu akwetu, Maliji a Zambi,
Ni liji lia vumbi manutoweza;
Ivwenu, kuchina makanupatwila,
We mwaka wa vumbi kumuukahwa.`,

`Kanji akwetu, wanukanyamishine,
Lie Liji hanalishinjila kanji;
Chinenu, njilenu ku pito lia washi,
We mwaka wa vumbi kumuukahwa.`,

`Nyi munulituna kumakanwehuka,
Ku miaka yeswe munukalinyenga;
Kashika tweyenu shimbu Iye kwali,
We mwaka wa vumbi kumuukahwa.`,

`Ha lwaza Mwene kumakanupatwila,
Kunuchi kahasa kuze kusamba;
Itenu haliapwa, Yesu Chilamwina,
We mwaka wa vumbi kumuukahwa.`
    ]
  },

  375: {
    titulo: "Yesu kanangongwela",
    musica: "S. S. 358",
    estrofes: [
`Yesu kanangongwela,
Ngwenyi, unakatala;
Kristu makulamwina:
Azululako!`,

`Azululako! Azululako!
Kristu makulamwina,
Azululako!`,

`Yesu kanangongwela,
Heza kukulamwina;
Wakakumbile kufwa,
Azululako!`,

`Yesu kanangongwela,
Ulieche kuli Mwata;
Mbunge mayiwahisa,
Azululako!`,

`Hindu kanangongwela,
Shimbu uli ni mwaka,
Kanda uchinda Mwene, ka,
Azululako!`
    ]
  },

  376: {
    titulo: "Yinasala, mukwetu",
    musica: "S. S. 448. R. S. 273",
    estrofes: [
`Yinasala mukwetu,
Shimbo yimuwika;
Ta kuli Mwene Yesu,
Tweya haliapwila.`,

`Shimbo yimwe, shimbo yimwe.
Tangunukako;
Shikisa kuli Yesu,
Milonga ye, mukwetu;
Kanda umbila mwono
Makwaha chawana.`,

`Tayiza haliapwila,
Yinasala shimbo;
Kumakukonekena;
Kumwopwa ni mwono.`,

`Mukwetu, katukako,
Hichika ye shili;
Tangwa kanda litoka,
Mba mbunge ye kuchi?`,

`Kuli mwe Chilamwina
Tweya chizechene;
Amba ngwe, Mba nguneza,
Hanga ungulamwine.`
    ]
  },

  377: {
    titulo: "Mukapwako ku miaka, nyi?",
    musica: "R. S. 260",
    estrofes: [
`Mukapwako ku miaka, nyi?
Mbongo ya lamba yapwa nyi?
Kukumbulula chika, nyi?
Mukapwako ku miaka, nyi?`,

`Ku miaka, nyi? kulihi, nyi?
Mukapwako ku miaka, nyi?`,

`Anji matá ku lie Sango,
Hano kwehuka yipi yo;
Mba mwilu mawahilila,
Mukapwako ku miaka, nyi?`,

`Kuchi te jila yipema,
Chocho wayihambuluka?
Songo yinyengo yinji, nyi?
Mutokako ku miaka, nyi?`,

`Imanako mba fuliela,
Vumbi lia Mwene muwana,
Mba ni chiseke njila, nyi?
Muwahako, ku miaka, nyi?`
    ]
  },

  378: {
    titulo: "Kwali Ngeji ku pito",
    musica: "R. S. 102",
    estrofes: [
`Kwali Ngeji ku pito,  Anjile!
Hanangongwela shimbu;  Anjile!
Itenu shimbu kwali,
Numusambililenu,
Yesu Kristu wa mwilu.  Anjile!`,

`Azululenu mbunge,  Anjile!
Kuchi te nwalaluka?  Anjile!
Iye Kasendo kenu,
Iye, kananuzange,
Manufunga ku miaka.  Anjile!`,

`Ivwenu Liji lienyi,  Anjile!
Haliapwila nyongenu;  Anjile!
Kumanwaha chiseke,
Kumawahisa mbunge,
Chilamwina ni Mwene.  Anjile!`,

`Mba numufulielenu,  Anjile!
Iye Yesu, mwe Kristu.  Anjile!
Shili makonekena,
Mwono kumanumwesa,
Ni kumakanwijila.  Anjile!`
    ]
  },

  379: {
    titulo: "Hanamane, lili Sango!",
    estrofes: [
`Hanamane: lili Sango!
Chinasala nichimwe,
Muno tukatambulecho
Chize akalingile.`,

`Hanamane; Aleluya!
Hanamane; Aleluya!
Che chitanga hichahwa! Aleluya!
Neye maakonekena
Eswe mamufuliela.`,

`Hanamane: lili Sango!
Lia kukumba cha Mwene,
Sambukila, ukonekeno,
Ku manyinga a Mwanenyi.`,

`Hanamane; lili Sango!
Eswo a yikatalo,
Matayiza liji lino,
Mapwa mu uhwimino.`,

`Hanamane; lili Sango!
Yesu wakufwilile;
Kachi chambo mufuliela,
Kachi makulamwina.`
    ]
  },

  380: {
    titulo: "Maliji makukatuka",
    musica: "S. S. 335",
    estrofes: [
`Maliji makukatuka,
Ni meso kanda ujika,
Mbunge kanda ukalisa,
Musono mulilamwina?`,

`Musono nyi? Musono nyi?
Musono mulilamwina?
Musono nyi? Musono nyi?
Musono mulilamwina?`,

`Mba tangwa lia hamene nyi?
Kuhetako, kwiji yena!
Chikalu mukuliecha nyi?
Musono mulilamwina?`,

`Hano hashi kwawaha nyi?
Chiseke chakuhi nawa;
Kristu Chilamwina Iye,
Musono mulilamwina?`,

`Kristu kechi kulituna,
Kachi unazange mwono.
Musono nyi, muputuka?
Musono mulilamwina?`
    ]
  },

  381: {
    titulo: "Tweyenu haliapwa",
    musica: "G. B. 232",
    estrofes: [
`Tweyenu haliapwa kuli Chilamwina,
Kwali, matambula waze mashikisa;
Keshi ni utenu, keshi kuvutuka,
Kuseha chenyi-mwe kuchakuwahisa.
Tweyenu!`,

`Tweyenu haliapwa kuli Chilamwina,
Mulikeza tangwa makanupatwila;
Kanda nupangula, kanda nuhumbula,
Kuli Mwene Yesu liechenu haliapwa
Tweyenu!`,

`Tweyenu haliapwa kuli Chilamwina,
Chikwiko chakuhi, jila kuyahweka:
Utenu wa Zambi Kristu watambwile,
Uhenge ni shili wanumbachilile.
Tweyenu!`,

`Tweyenu haliapwa kuli Chilamwina,
Mwene hanamane milimo, hiyahwa.
Zambi hahindwisa Mwanenyi ku kufwa,
Kuhwima cha mbunge kuchili kashika.
Tweyenu!`
    ]
  },

  382: {
    titulo: "Kulila masoji",
    musica: "S. S. 337",
    estrofes: [
`Kulila masoji.
Chipwe nikulinyenga,
Kenu kungutomesa,
Kenu kungulamwina,
Se chamokomoko.`,

`Yesu wanguzangile,
Yesu wangufwilile,
Yesu wahindukile,
Chilamwina Yesu!`,

`Chipwe ni yitanga.
Ni yeswe nakunyonga,
Chipwe yize nakwivwa,
Kenu kungwalumwisa,
Se yamokomoko.`,

`Kushimbula, kuchi?
Kwonga cha mwe Satana,
Nyi munguchipanjika,
Mungutoka ku miaka.`,

`Kushimbula, kufwa!
Nyi mungufuliela
Kuli mwe Chilamwina,
Iye mangupulula,
Mwono kumangumwesa,
Nyi mungufuliela.`
    ]
  },

  383: {
    titulo: "Chizechene, nguneza te",
    musica: "R. S. 292. S. S. 473",
    estrofes: [
`Chizechene, nguneza te,
Kuli Yesu Kristu Mwene.
Se wangulakenya, ngwize,
Yena Mwana-panga wa Zambi.`,

`Chizechene, chashimbwile,
Mukulitomesa mbunge;
Anguswile manyinga je,
Yena Mwana-panga wa Zambi.`,

`Chizechene, ngutambule.
Ngutomese, ngusambise,
Mumu nafuliela wate,
Yena Mwana-panga wa Zambi.`,

`Chizechene, haliapwila,
Kuli Yena. Mwana-panga
Yami nalitumbikila,
Yena Mwana-panga wa Zambi.`
    ]
  },

  384: {
    titulo: "Mba tangwa lia che",
    musica: "R. S. 622. S. S. 866",
    secao: "Shindakenyo",
    estrofes: [
`Mba tangwa lia che chiseke,
Muze natongwele Mwene;
Mbunge yami, yilikwize,
Kuwaha chami, chinene!`,

`Tangwa lia chiseke!
Se Yesu wangukosele!
Yafumba ngulembe, ngulé,
Nguwahe matangwa eswe.
Tangwa lia chiseke!
Se Yesu wangukosele.`,

`Hakolesa we usendo,
Niwenyi, Iye niwami;
Hanangukoko, ngukaule
Lie Liji lia Zambi yami.`,

`Haliapwa nahwima mbunge
Kuli Yesu nafuliela;
Chichi kukatuka kevwe,
Yiwape yenyi nguzuke.`
    ]
  },

  385: {
    titulo: "Wafupile ni vumbi",
    musica: "R. S. 141. S. S. 59",
    estrofes: [
`Wafupile ni vumbi,
Yami mukwa shili;
Mba ha yipaya yenyi
Yangumbata nenyi:
Mba e angelo embile.
Ndo malilu anyikine.`,

`Che kuzanga chenyi!
E manyinga jenyi!
Mba lie vumbi liangukokele
Ndo mu limba, lize lia Mwene.`,

`Wakosele je mbandu,
Ja shili yami pwi;
Yitumbo yenyi yasa
Kuhindwisa yami;
Ngwenyi ngwo, Yena mwanami,
Ngunafwila Liji lienyi.`,

`Natwama ni chiseke,
Kumeso ja Mwene;
Napukuna yawana
Ya mwono ni keke;
Mba ndo ku miaka ni miaka,
Mwene mungumusakwila.`,

`Haliapwa nakutata,
Che kwiza cha Mwene;
Kulutwe kumunguya,
Kutwamamo hamwe;
Mwilu ndo miaka ni miaka
Ngwe ndungi yenyi mupema`
    ]
  },

  386: {
    titulo: "Mungukemba Sango lino",
    musica: "R. S. 66",
    estrofes: [
`Mungukemba Sango lino,
Kristu wanguzangile,
Se wakatukile mwilu.
Ha Kavwale wafwile.`,

`Mungukemba Sango lino.
Kristu wangufwilile.
Hamwe ni akwa usandu.
Eswe mu uhenya pe.`,

`Te ngwe panga natokele.
Yesu wanguwanyine;
Wangutwalile kawape,
Jila yenyi ngukaule.`,

`Mba nalemanyine chize!
Wanguwukile Yesu;
Meso pwi ni woma wunji,
Yangutusula pundu.`,

`Nyi matangwa a milima,
Nyi chinyengo mu jila,
Hindu Mwene hamwe kwali,
Mangutwala kanawa.`
    ]
  },

  387: {
    titulo: "Liwe lia miaka yeswe",
    musica: "S. S. 237",
    estrofes: [
`Liwe lia miaka yeswe.
Muli Yena nguswame;
Meya ni manyinga je,
Aze a ku lumbu lie,
Anguwuke mu mbunge,
Angupemese mweswe.`,

`Hi yitanga yami ko
Mangusambisa nayo;
Hi kuzangazanga ko
Hi kulilalila ko.
Yamokomoko yeswe,
Mwene, ungulamwine.`,

`Ni milambu kwecha, ka,
Ku kulusu natala;
Ungujike uzalo we.
Unguvwile vumbi lie.
Mupi ngukuchinyine,
Ungupemese, Mwene.`,

`Ngunatate kwiza che,
Chipwe kufwa chihete.
Muze munguya mwilu
Mungukumona, Kristu,
Liwe lia miaka yeswe,
Muli Yena nguswame.`
    ]
  },

  388: {
    titulo: "Lie Sango kwambulula",
    musica: "R. S. 606. S. S. 46",
    estrofes: [
`Lie Sango kwambulula,
Ngunazange chimwe.
Lia Yesu ni lia zango,
Lia Yesu, mwe Mwene.`,

`Lie Sango kwambulula,
Ngunazange chimwe,
Kungunayuku nalio,
Se liamwenemwene.`,

`Lie Sango kwambulula,
Kungunazange chimwe,
Lie Sango, lie likulu
Lia Yesu ni zango.`,

`Lie Sango kwambulula,
Ngunazange chimwe,
Kuliahiana masango.
Ngulishikishile;`,

`Lie Sango kwambulula
Ngunazange chimwe,
Se kuliakungukwasa,
Mba nguliambulwile.`,

`Lie Sango kwambulula,
Ngunazange chimwe,
Eswe malinyingika,
Mafupa alivwe;
Mba ha kuheta mwilu,
Mungwimbamo mwaso,
Lie Sango, lie likulu.
Lia Yesu ni zango.`
    ]
  },

  389: {
    titulo: "Muli Kristu nawanyine",
    musica: "R. S. 301. S. S. 853",
    estrofes: [
`Muli Kristu nawanyine,
Ni muli mweka, ka,
Sambukila ni chiseke,
Nafupile mwaka.`,

`Niumwe shina mwe Kristu,
Wakunguyukisa;
Ni zango, mwono, uwahililo,
Mwene, muli Yena.`,

`Nafupile uhwimino,
Hi Yena ko. Mwene,
Ha kukupalika kwazu.
Zango liangwokele.`,

`Napanjikile ya hashi,
Kuyuka chakuhi;
Nahetamine mu kunwa,
Yahwa, yangulenya.`,

`Kuheha mba nafupile,
Hi Yena ko. Mwata;
Ndo vumbi liangulawisa,
Upeme kumona.`
    ]
  },

  390: {
    titulo: "Miaka yinji nalilengele",
    musica: "R. S. 773",
    estrofes: [
`Miaka yinji nalilengele,
Te chazangile Yesu Mwene;
Chanyongene wangufwilile
Ku Kavwale.`,

`Vumbi linene liapwileko,
Ni keke ni ukonekeno;
Hingunawane uhwimino
Ku Kavwale.`,

`Ku maliji a Zambi namwene
Shili yami, nachikimine,
Mumu woma ndo natalile
Ku Kavwale.`,

`Hinaliecha kuli mwe Kristu,
Mwene wa mbunge yami pundu:
Miaso nakuyimba ya mwilu
Ku Kavwale.`,

`Zango lia Zambi kuliahiana,
Vumbi lienyi kungulamwina;
Chau chinene yangutungila
Ku Kavwale.`
    ]
  },

  391: {
    titulo: "Ku vumbi lia Zambi",
    musica: "R. S. 351. S. S. 897",
    estrofes: [
`Ku vumbi lia Zambi napwile ngeji,
Ni chevwile woma niumwe ha shili;
Mbunge chalisele kunyingika Yesu,
Yehova Mwenawo we Ululi wetu.`,

`Ha kwivwa lie Sango lia lamba lienyi,
Ku meso ejile masoji anji;
Yami chanyongene milonga yami.
Amutwikileyo, Mukwa ululi.`,

`Lie pangu lia mwilu liangulawisa,
Ni kungulweza uhiso kulutwe;
Nachikimine ha kunyonga ha kufwa,
Chatambile Yesu kungulamwina.`,

`Ku Liji lia Yesu napanjikile,
Ni ku Jina lienyi nafuliela;
Nanwine ku meya a mwono, nayukile.
Yehova Yesu, Iye Ululi wetu.`
    ]
  },

  392: {
    titulo: "Nguli wa Yena",
    musica: "R. S. 561. S. S. 607",
    estrofes: [
`Nguli wa Yena, Liji lie nevwa,
Zango lie ngunafuliela;
Mwene, ngunafupu kuzezuka,
Ungukoke kuli Yena.`,

`Ungukoke, hehi, A Mwene,
Ku kulusu ya Yena;
Ungukoke hehi, hehi. A Mwene,
Kuli Yena mu uhenya.`,

`Ungusele ku uvumbiko we,
Ku tachi ja vumbi lie.
Ngutaletale ku che kwiza che,
Nikuzeyela Yena.`,

`Ngunawahilila kulikunda
Hamwe ni Yena, Mwene,
Nakulemba, se unalakenya,
Hanga tulishimwinye.`,

`Zango lie linene, kuliahiana,
Linahete kusuku;
Kenu ngunase kulinyingika,
Ndo munguheta mwilu.`
    ]
  },

  393: {
    titulo: "Liji lia Yesu nevwile",
    musica: "R. S. 174. S. S. 216",
    estrofes: [
`Liji lia Yesu nevwile,
Ngwo, Tweya kuli yami,
Shachila hano mutwe we
Ha tulo ya Yami.`,

`Mba kuli Yesu nejile,
Ngwe mukwa chinyengo.
Uhwimino nawanyine,
Ni uwahililo.`,

`Liji lia Yesu nevwile,
Ngwo, Tala chawana,
Meya a mwono ngunakwehe,
Hetama mukunwa.`,

`Mba nejile kuli Yesu,
Nanwine ku mwono,
Pwila yahwa, ngunayuku,
Mwono nguli nawo.`,

`Liji lia Yesu nevwile,
Ngwo, Hashi milima,
Mba tala Yami, Pangu lie,
Mungukupangwisa,`,

`Natalile kuli Yesu,
Mutumbu ni Tangwa,
Munguya mu pangu pundu,
Ndo songo lia miaka.`
    ]
  },

  394: {
    titulo: "Ku shimbi ya uhiso",
    musica: "R. S. 186",
    estrofes: [
`Ku shimbi ya uhiso twasamba,
Se Mwene Yesu wamwene kufwa;
Kamuwika ahichile ngengu
Manyinga jenyi, kunahu.`,

`Kamuwika watufwilile,
Yeswe lukombo wamanunwine;
Tulemesenu Mwene Yesu,
Se watukulile, Yesu.`,

`Kulu twasamba, wakuhi utenu,
Mwe Zambi matuselawo kenu;
Se Yesu watufwetelele
Milonga yetu, ye yeswe.`,

`Ana a Zambi, usoko waha;
Lie vumbi liatumwesa chawana;
Kunyima kufwa, haliapwa mwono;
Tusakwilenu musono.`
    ]
  },

  395: {
    titulo: "Hitunevu liji, ngwo",
    musica: "R. S. 200. S. S. 1079",
    estrofes: [
`Hitunevu liji, ngwo,
Yesu kakulamwina!
Lifumanyisenuko,
Yesu kakulamwina!`,

`Nutwalenu lie Sango,
Ku yifuchi, mba kweswe,
Atu eswe akevwe,
Yesu kakulamwina!`,

`Sango lia kuwahisa,
Yesu kakulamwina!
Kuli akwa kutoka,
Yesu kakulamwina!`,

`Zango lienyi linene.
Vumbi lienyi liahiana,
Se wafwilile eswe,
Yesu kakulamwina!`,

`Helu heswe imbenu,
Yesu kakulamwina!
Ku kufwa hanakumbu,
Yesu kakulamwina!`,

`Ha matangwa a lamba,
Ni masoji ku meso,
Helu lia kulila ngwo,
Yesu kakulamwina!`,

`Fuji yitwale Liji.
Yesu kakulamwina!
Ndo kusuku lihete,
Yesu kakulamwina!`,

`Hashi eswe akevwe,
Akamuchichimieke,
Amwimbile, awahe,
Yesu kakulamwina!`
    ]
  },

  396: {
    titulo: "Mwene Yesu mba Iye",
    musica: "R. S. 795",
    estrofes: [
`Mwene Yesu mba Iye
Mwana Zambi pundu;
Neye wahichikile
Uhenya wa mwilu;
Wejile hano hashi
Mukungulamwina;
Wafwile hali yami,
Mwene Chilamwina.`,

`Lie vumbi lienyi hali yami,
Lie vumbi hali yami.
Te yami chivulumunyi,
Lie vumbi hali yami.`,

`Yesu wahindukile,
Achili ni mwono;
Mwilu mwe Hako Iye,
Kumeso ja Tato.
Mumu kufwa cha Mwene
Ni mwono natwama;
Mu mbunge ngunahwimi
Nikuwahilila.`,

`Kumeza nawa, Yesu,
Mukungutambula,
Ni kungutwala mwilu,
Muze mungutwama
Hamwe ni atu jenyi.
Nikumusakwila;
Se wapwile ni vumbi,
Lie vumbi liahiana.`
    ]
  },

  397: {
    titulo: "Mbunge yami, yapwile",
    musica: "108. Alex. H. (2.) 51",
    estrofes: [
`Mbunge yami yapwile ni yipi, yilá pwi,
Yesu wayichijile, yanguvwila vumbi;
Mwene wangufwilile, mukungulamwina,
Ni mungumusakwila, Kasendo wa miaka.`,

`Milonga yami yeswe.
Yangukonekena;
Kashika ngunawaha,
Zambi kanguzanga.`,

`Kweswe ngunendangana, chipwe mungutoka,
Zambi hehi matwama, kechi kangumbila;
Mafunga ndo ku songo, ni mangusongwela;
Ni mungumusakwila, Kasendo wa miaka.`,

`Fuji kumeza Mwene, mukungutambula;
Hamwe ni a kusamba mungumuhalisa;
Shimbu nguchili hano, ngunamuvumbika,
Ni mungumusakwila, Kasendo wa miaka.`
    ]
  },

  398: {
    titulo: "Wakonekenene",
    musica: "R. S. 269. S. S. 475",
    estrofes: [
`Wakonekenene
Milonga yami pwi,
Manyinga wangwechelele,
Ye fweto ya shili.`,

`Milonga yami
Yangulayisa,
Angukukilileyo
Kuli Yesu wika.`,

`Mwene, nanyingika.
Te tachi je wika,
Jahasa kungwalumwisa,
Mba mwono kungwaha.`,

`Napwile ni mwongo
Wa mbongo ya lamba;
Natetele kuli Yesu,
Mba yangulamwina.`,

`Ku upale wa Mwene,
Chiseke nakwivwa;
Manyinga jenyi atela,
Kufunga ku lamba.`
    ]
  },

  399: {
    titulo: "Kristu Iye Chilamwina",
    musica: "S. S. 306",
    estrofes: [
`Kristu Iye Chilamwina,
Chilamwina munene;
Shili yangulimbalimba.
Kristu wangutuswile.`,

`Mwe Chilamwina,
Mwe Chilamwina chami.
Manyinga jenyi lie kuka,
Mwe Chilamwina chami.`,

`Naoninyine ku uhiso,
Mwene wangutambwile;
Wakuhi nawa we mwongo,
Se wangulamwinyine.`,

`Ukonekeno ngukwete,
Ni usambiso wa Mwene,
Ni ulamwino ni chiseke;
Se wangulamwinyine.`,

`Ha kuvumbuka. uhenya,
Mungukamona Mwene;
Ni mungukawahilila
Se wangulamwinyine.`
    ]
  },

  400: {
    titulo: "Hashi kenu kuwahisa",
    musica: "R. S. 715",
    estrofes: [
`Hashi kenu kuwahisa mbunge
Ku manyinga a Yesu nguswame,
Kwe ku kulusu ngunafukama,
Manyinga a Yesu angukose pelele.`,

`Nafwila mwe Yesu,
Se wangufwilile;
Waliechele hali yami, ha Kavwale.`,

`Napwile nikutwema mu shili;
Napwile ndungo ya yipi yinji;
Nevwile woma Zambi kumona,
Hindu angukosele pe ni manyinga.`,

`Yami te funge, yangutusula,
Mba kapuputa, hindu namona;
Yami te mufu, yanguhindwisa,
Lie vumbi lia Yesu kumungusolola.`
    ]
  },

  401: {
    titulo: "Yetu ngeji hano hashi",
    musica: "R. S. 488",
    estrofes: [
`Yetu ngeji hano hashi
Ha ufuku twakwenda
Miaso twakuyimba hamwe.
Shimbu lieswe mu jila`,

`Mwaso wetu umuwika,
Wa kuhalisa Yesu;
Jila yetu yimwe nawa,
Ya kututwala mwilu.`,

`Tangwa lia kuwahilila
Mulikeza kashimbu;
Mwene kumakatwijila,
Mba muukahwa ufuku.`
    ]
  },

  402: {
    titulo: "Muze meza Mwene Yesu",
    musica: "R. S. 659. S. S. 1140",
    secao: "Ya ana",
    estrofes: [
`Muze meza Mwene Yesu.
Mukutwala eswe,
Ana jenyi, ni manyinga
Waalanjile.`,

`Ngwe e matongonoshi,
Mwilu mahenyahenya;
Muze hamwe ni Mwene,
Makatemuka.`,

`Anji makakunguluka
Mu chifuchi chenyi;
Waze a kutoma mbunge,
Niumwe masala.`,

`Ana akepe, ana akepe.
A kwononokena;
Eno wa kwafwila Mwene,
Chamwenemwene.`
    ]
  },

  403: {
    titulo: "Yesu kanangufwila",
    musica: "R. S. 670",
    estrofes: [
`Yesu kanangufwila,
Che chikuma chipema,
Ana eswe wafwila,
Ni akepe maakolesa.`,

`Mba wangufwila!
Mba wangufwila!
Mba wangufwila!
Lie Liji lia Mwene.`,

`Wanguzanga, wafwile,
Lilu angwazulwile;
Kumanguchiza shili,
Hanga ngunjile nenyi.`,

`Yesu kumangukwasa
Muze mungwivwa lamba,
Yesu kwilu, kakwiza,
Mukungulembejeka.`,

`Wangufwila, twakwenda
Hamuwika mu jila.
Ndo mwilu mangutwala,
Kachi mungumukaula.`,

`Chilamwina, tambula
Mbunge yami ya Yena,
Yena wangufwilile,
Hanga ngukapwe mwané.`
    ]
  },

  404: {
    titulo: "Kuchili chihunda",
    musica: "G. B. 564",
    estrofes: [
`Kuchili chihunda
Cha Zambi, cha uhenya.
Muze ni shili, niyimwe yipi
Kuyichi kanjila.`,

`Yesu Chilamwina,
Ngutambule kama,
Utomese mbunge yami yipi,
Shili uyichize.`,

`Hanga ngukamane,
Lie tangwa ku songo,
Hamwe ni eswe akwa ululi,
Kusamba ni mwono.`,

`Ni ku miaka yeswe,
Mungusakwilila;
Manyinga je wechelele kuka,
Mukungukukila.`
    ]
  },

  405: {
    titulo: "Amama yaneha",
    musica: "R. S. 683",
    estrofes: [
`Amama yaneha
Ana jo kuli Yesu;
Tumbaji mba aahumine,
Ngwo, Hilukenu eswe;
Mba Yesu waamwene kuya,
Yalinga mwese, nikwamba,
Echenu e ana eze kuli Yami.`,

`Natambula ana,
Ni mungwakangayika.
Kumungupwa ngwe ndeji yo,
Kanda nwahilwisa;
Kachi mangwaha mbunge jo,
Mapwa ni Yami mwa-mwono;
Echenu e ana eze kuli Yami.`,

`Wasolwele vumbi
Kuli ana waze eswe,
Alioze tununu anji
Kanda amunyingika;
Mukanda kautangile,
Lie Liji kanyingikine;
Echenu e ana eze kuli Yami.`,

`Mba nyi ana amwe
A ku mavungu hashi,
Matá ku Liji, mambila
Mahamba jo eswe:
A Zambi, echa vumbi lie
Kusoloka kuli eswe,
Hanga ana eswe eze kuli Yena.`
    ]
  },

  406: {
    titulo: "Mu kondo ya Mwe Yesu",
    musica: "R. S. 663. S. S. 57",
    estrofes: [
`Mu kondo ya mwe Yesu,
Ha tulo ya Mwene,
Kuzanga changufuka,
Munguhwima kawape;
Ivwa liji lia angelo
Liaheta kuli yami,
Mwe mu chifuchi mwilu,
Muze maha Zambi.`,

`Mu kondo ya mwe Yesu,
Ha tulo ya Mwene;
Kuzanga changufuka.
Munguhwima kawape.`,

`Mu kondo ya mwe Yesu,
Milalu yakuhi;
Kuzeza kenu muze,
Kulichisa chakuhi.
Makangułembejeka,
Chichi kuyambashana,
Iye mangufungamo,
Muze masoji, ka.`,

`Chiswamo chami, Yesu,
Iye yangufwila,
Lie Liwe lia shakulu,
Kumungumufuliela.
E, ngulihumikize,
Ngutate ndusu ufuku,
Mu kucha che chimene
Munguheta mwilu.`
    ]
  },

  407: {
    titulo: "Ezenu kuli Chilamwina",
    musica: "R. S. 123",
    estrofes: [
`Ezenu kuli Chilamwina.
Liji lienyi liatulumbunwina;
Mukachi ketu kakumana,
Nikutulakenya.`,

`Chiseke ha kulifutula
Hamwe ni Mwene Chilamwina;
Ni mbunge jetu mujitoma
Mu mahietu mwilu.`,

`Ezenu ana, kananwambe.
Ezenu hanga numukaule;
Mutongolenu apwe Mwene,
Kanda nulaluka.`,

`Nyongenu nawa, kwali kuno.
Ononokenu ku yiyulo;
Ivwa kuhiohia liji lino,
Itenu, anami.`
    ]
  },

  408: {
    titulo: "Kuli Yesu, kuli Yesu",
    musica: "R. S. 105",
    estrofes: [
`Kuli Yesu. kuli Yesu,
Kuli Yesu tweya;
Tweya kuli Yesu,
Kuli Yesu tweya.`,

`Chilamwina, Chilamwina.
Chilamwina Yesu;
Yesu Chilamwina,
Chilamwina Yesu.`,

`Haliapwila, haliapwila.
Haliapwila tweya.
Tweya haliapwila,
Haliapwila tweya.`
    ]
  },

  409: {
    titulo: "Zambi, ngupwise kapangu",
    musica: "R. S. 661",
    estrofes: [
`Zambi, ngupwise kapangu.
Hanga ngupanguke,
Kumeso je ni ja akwetu,
Hano hashi kweswe.`,

`Zambi, ngupwe ngwe chitemo.
Hanga nguwahise
Akwetu nakutwama no,
Chipwe ana akepe.`,

`Zambi, ngupwise ngwe mwaso,
Hanga nguwahise
Waze ali ni chinyengo,
Ngukaalembejeke.`,

`Zambi, ngupwe ngwe mukombo.
Hanga ngukolese
Waze tachi keshi najo,
Mu jila yo yeswe.`,

`Ngwe kapangu ni chitemo,
Mwaso ni mukombo,
Ni mbunge yami ni tachi.
Ngukukaule pundu.`
    ]
  },

  410: {
    titulo: "Mwe Kafunga Yesu",
    musica: "R. S. 667. S. S. 1153",
    estrofes: [
`Mwe Kafunga Yesu, watuwahisa.
Watukangayika, woma nawa ka;
Mba tumukaulenu kweswe matwala,
Hanji kwe kwa kelo, chipwe mu puya.`,

`Mwe Kafunga ketu, twivwe kuwaha
Te mu mbunge jetu kakuyevweta,
Kakutwononwesa ni liji mushi.
Matutetekela, weka wakuhi.`,

`Mwe Kafunga ketu, watufwilile,
Mba mapanga jenyi, waasapwilile
Ni manyinga jenyi, wechele ngengu,
Mba chilayi matwaha cha mwe Spiritu.`,

`Yesu mwe Kafunga matulamwina,
Nyi yipi muyiza, mayikatwisa;
Nyi kufwa muchiza, ni milima pwi,
Mba woma wakuhi, mutuya nenyi.`
    ]
  },

  411: {
    titulo: "Kachi kuli Yesu",
    musica: "G. B. 643",
    estrofes: [
`Kachi kuli Yesu
Mungufuliela.
Mba mu mbunge yami,
Manguwahisa.`,

`Nguye kuli Yesu,
Nguwahilile;
Kakufupafupa
Ana ngwe yetwe.`,

`Kachi kuli Yesu
Mungufuliela,
Shili yami yeswe
Makonekena.`,

`Kachi kuli Yesu
Necha mwono wami,
Mwene mangutwala
Ndo ku mahienyi.`,

`Ana a kuwaha
Munguwana muze;
Mungumona Yesu
Mu uhenya pe.`
    ]
  },

  412: {
    titulo: "Kwali mwe Kasendo ketu",
    musica: "R. S. 657. G. B. 640",
    estrofes: [
`Kwali mwe Kasendo ketu helu lia malelwa,
Vumbi lienyi linene, keshi kwalumuka;
Lie Jina lienyi Yesu. tumulemesenu,
Ni kumusakwilila, se watufwilile.`,

`Kuli kwa kuhwima kwetu helu lia malelwa,
Waze afwila Yesu makahinga kama;
Mutuchina usona, ni lamba, ni shili
Ku kuze miaka yeswe kwaholela yipi.`,

`Ku kuze ku mahietu helu lia malelwa,
Kuze ayile Yesu mukutwesekela;
Mutuliwana nenyi, meso kulimona.
Ni hamwe mututwama, kachi twakumutá.`,

`Kuuli mwaso wetu uwape helu lia malelwa,
Tulialia a kuwaha eswe kumakemba;
Yesu watufwilile, ezenu akwetu,
Hashi tumukaulenu, mwilu tuzukenu.`
    ]
  },

  413: {
    titulo: "Tuli ana akepe",
    musica: "R. S. 677",
    estrofes: [
`Tuli ana akepe, tuli twanuke,
Hindu twafuliela Liji lia Mwene.
Ngwenyi, Waze malianga kungufupa,
E tusendo twami, kumakanguwana.`,

`Tusendo twa Yesu, liji liwape,
Liatupemena, se liamwenemwene.
Tusendo twa Yesu. mutuya nenyi,
Iye matuwala ni kwoko lienyi.`,

`Tumwononokenu matangwa eswe.
Mwilu tukatwame ni Mwene hamwe.`
    ]
  },

  414: {
    titulo: "Lie Sango nakufwila",
    musica: "R. S. 656. S. S. 1156",
    estrofes: [
`Lie Sango nakufwila,
Lia kwamba angelo;
Ngwe Yesu Mwanangana
Watwamine hano.`,

`Nguli mwe mukwa shili,
Hindu nanyingika,
Wejile angulamwine,
Mumu wangufwila.`,

`Yesu mwe Chilamwina
Wapwile ngwe mwana,
Kulweza atu jenyi
Akapwe apema.`,

`Kachi mu ngano jenyi
Nakaula kanawa,
Kechi kangwecha nawa,
Mumu wangufwila.`,

`Munguhetula miaso
Ya vumbi lia Mwene;
Se shimbu chamumwene.
Hindu kakungwivwa.`,

`Mukuya nenyi mwilu,
Kanangulakenya;
Mukwimba ni angelo,
Mumu wangufwila.`
    ]
  },

  415: {
    titulo: "Tweya kuli Yesu",
    musica: "G. B. 388",
    estrofes: [
`Tweya kuli Yesu,
Kakukufupa,
Mukwa kukufwila,
Tweya kuli Yesu.`,

`Tweya kuli Yesu,
Ngwenyi ngwo. Senya;
Kumakakukwasa,
Tweya kuli Yesu.`,

`Tweya kuli Yesu,
Makulamwina,
Mba kumakufunga,
Tweya kuli Yesu.`,

`Tweya kuli Yesu,
Makonekena
Ni shili ni lamba,
Tweya kuli Yesu.`,

`Tweya kuli Yesu,
Kanda ulituna,
Kanda uliseka,
Tweya kuli Yesu.`,

`Tweya kuli Yesu.
Tweya musono,
Mba zuka we mwono.
Makwahawo Yesu.`
    ]
  },

  416: {
    titulo: "Ivwenu akwetu, sango lietu",
    musica: "R. S. 881",
    secao: "Ya akwa coro",
    estrofes: [
`Ivwenu akwetu, sango lietu,
Ku kufwa twatwamine.
Wejile umwe, Mukwa uhenya,
Mukutufwila eswe.`,

`Iya watulamwinyine?
Yesu Kristu Iye Mwene.
Ngwe kuchi mba? Watufwila.
Kulihi ali?
Chamwenemwene mwilu nikuhakwila.`,

`Angelo kenu atusele,
Chipwe yoze wa lutwe.
Ha kulusu mwe Mwana Zambi
Hali yetu wafwile.`,

`Mutá kuli mwe Chilamwina,
Nikushikisa yeswe?
Utambule ukonekeno
Ni kuhwima cha mbunge.`
    ]
  },

  417: {
    titulo: "Mwe Mukwa kungukula",
    musica: "R. S. 919",
    estrofes: [
`Mwe Mukwa kungukula kwali,
Kumeza cheka hashi, ngwo;
Chinyingi nasa mwono kuuli,
Mu kwoko lienyi tachi, ngú.`,

`Chinyingi nasa Yesu kwali,
Kumeza hashi cheka, ngwo
Chinyingi nasa mwono kuuli,
Mu kwoko lienyi tachi, ngủ.`,

`Chinyingi nasa kanajame,
Liakola. Liji lia Mwene;
Chipwe kufwa muchinguheta,
Mungukamumona meso.`,

`Chinyingi nasa ha chihela,
Muze yami mungutwama;
Mumu Iye kananguzange,
Kulutwe makangwijila.`
    ]
  },

  418: {
    titulo: "Ku Kavwale! ku mutondo!",
    musica: "S. S. 116",
    estrofes: [
`Ku Kavwale! Ku mutondo,
Mwene Yesu wafwileko;
Manyinga waamwangine,
Wakulile atu jenyi.`,

`Ku Kavwale! Ku Kavwale!
Manyinga waamwangine;
Ku Kavwale! Ku Kavwale!
Mwono wenyi wawechele.`,

`Ku mutondo yamanyisa
Chitanga; yatulamwina;
Yakumba Satana mwene.
Yahwekesa jila mwilu.`,

`Mwene Yesu waliechele
Hali yami, ku Kavwale!
Kufwa cha sonyi ni uswí.
Milima pwi ha Kavwale!`
    ]
  },

  419: {
    titulo: "Wafwile! Wafwile!",
    musica: "S. S. 171",
    estrofes: [
`Wafwile! wafwile! Mukwa chinyengo,
Shili yetu amutwikileyo,
Haze kushi lia utenu wa Zambi,
Mba wakumbile akwa kole jetu.`,

`Mwene Mukwa mwono, mba watufwilile;
Mwene Mukwa mwono, mba watufwilile;
Haliapwila kanatwama ni mwono,
Musono kanatwama ni mwono.`,

`Mwene Mukwa mwono, mba watufwilile;
Haliapwila kanatwama ni mwono,
Wahindukile. achili ni mwono,
Katwama ku chindume cha Tato,
Mukuhakwila yetu, atu jenyi,
Ku tachi jenyi kumutujikiza.`,

`Kumeza cheka, ivwa Liji lienyi,
Lia kulakenya, liamwenemwene;
Kumatwijila, matutwala mwilu,
Kutwama nenyi ku miaka yeswe.`
    ]
  },

  420: {
    titulo: "Mwene, utushike kama",
    musica: "R. S. 945",
    secao: "Ya Kumanunwina",
    estrofes: [
`Mwene, utushike kama,
Mbunge jetu uzalise;
Zango lie ni sambukila,
Che kukumba utwehe.
Huzulula
Yetu muno mu puya.`,

`Twasakwilila chikolo
Sango lie lipema pe,
Mihuko ya ulamwino
Muli yetu yokese;
Tukakaule
We umwenemwene we.`,

`Muze mukatutambika
Mutukatuka hano;
Mukatutwala ndo mwilu,
Mutuwahililamo;
Ndo ku miaka
Kupwa hamwe ni Yena.`
    ]
  },

  421: {
    titulo: "Tusakwilenu mwe Zambi",
    musica: "G. B. 253",
    estrofes: [
`Tusakwilenu mwe Zambi.
Tusakwilenu Mwana;
Tusakwilenu Spiritu.
Ni ha Maliji nawa.`,

`Tusakwilenu ha mwono,
Uze wa miaka yeswe.
Tata, Mwana, ni Spiritu
Tusakwilenu eswe.`
    ]
  },

  422: {
    titulo: "A Yesu, Kafunga kami",
    musica: "R. S. 445",
    estrofes: [
`A Yesu, Kafunga kami,
Ufuku unguhwimise,
Mu milima ungufunge.
Ndo chimene ngulaule.`,

`Musono wangukwasanga,
Kisu, kisu, A Mwene;
Wangujika, wangulisa,
Wangwaha yuma yeswe.`,

`Ungukonekene kama,
Wahisa akwetu eswe;
Nyi kufwa muchiza washi,
Mwilu ungutwamise.`
    ]
  },

  423: {
    titulo: "Mwe Zambi twakumulemesa",
    musica: "R. S. 476",
    estrofes: [
`Mwe Zambi twakumulemesa.
Kasendo ketu munene;
Ni lie vumbi lienyi liahiana;
Iye Mukwa tachi jeswe.`,

`Mwene Yesu matangwa eswe,
Ndo mwilu matusongwela;
Mutumusakwilila yeswe;
Iye mutumufuliela.`
    ]
  },

  424: {
    titulo: "Tuhalisenu mwe Zambi",
    musica: "R. S. 951",
    estrofes: [
`Tuhalisenu mwe Zambi,
Mukwa kusolola vumbi;
Tata, tumuhalisenu,
Ni Mwana ni mwe Spiritu.`
    ]
  },

  425: {
    titulo: "Zambi yetu, Tata mwilu",
    musica: "S. S. 286",
    estrofes: [
`Zambi yetu, Tata mwilu,
Mwe Kafunga munene,
Tufunge kama ufuku.
Yetu eswe ana je.`,

`Muze mutupomba tulo,
Yuma yipi chinyisa;
Mbunge jetu jihwimise,
Ndo mukatulawisa.`
    ]
  },

  426: {
    titulo: "Akwetu swilenu",
    secao: "Ya Natal",
    estrofes: [
`Akwetu swilenu ni liji lia kukumba
Tuyenu ni vumbi ku Mbeteleme
Tumone mwe mwana;
Mwanangana ni Mwene.`,

`Swilenu tuwayile
Yesu Mwana-Zambi
Swilenu tuwayile Kristu mwe Mwene.`,

`Imbenu angelo nukamwalakane
Uhenya upwe
Imbenu akwa hashi ni mbunge yimwe
Kuli Zambi mwilu.`,

`Mwene tunanusambilila: Vulie!
Liji lia Zambi
Kristu Yesu tunanulemesa
Lieza ni mujimba.`
    ]
  },

  427: {
    titulo: "Angelo anji embile",
    estrofes: [
`Angelo anji embile
We mwaso upema.
Uhenya, uhenya,
Kuli Zambi Mwahiana,
Mumu tangwa lino
Lia uwahililo
Imbenu, Imbenu uhaliso.`,

`Tufunga liji evwile.
Ambile, tatuye,
Tutale chino chuma,
Tufupe mwana-kemba.
Ayile ku Mbeteleme
Kuze ku chililo
Awayilile mwana
Ni Zambi Tata nawa.`,

`Mba yetu, atu jenyi, se
Hanatulamwina
Eswe tulambulenu
Tumwehe mbunge jetu.`
    ]
  },

  428: {
    titulo: "Mwanangana wetu heza",
    estrofes: [
`Mwanangana wetu heza
Tumutambulenu.
Angelo mwilu yamwalakana
Tumwehe chihela
Mwe mu mbunge jetu;
Tumwehe chihela
Mwe mu mbunge.`,

`Chilamwina matuyula
Atu mwimbilenu.
Uwahililo upwe hashi heswe
Se mayula ni vumbi,
Ni umwenemwene,
Ni zango, ni zango,
Ni utu wenyi.`,

`Twendenu ni kumwimbulula.
Atu achichimieke
Ngwo, Iye Kristu mwe Mwene
Mayula mu mbunge jetu.
Shili yitukatuke,
Tulinge ni vumbi,
Tufumanyisenu lie jina lienyi.`
    ]
  },

  429: {
    titulo: "Ufuku Usandu",
    estrofes: [
`Ufuku Usandu
Mwilu mwatemukine
Muze wejile Mwana Zambi,
Mwana Musandu, mukwa vumbi
Heza mukutuwahisa.
Heza mukulamwina.`,

`Ufuku Usandu
Tufunga yachikima
Ha kumona uhenya mwilu;
Ha kwivwa angelo kwamba ngwo,
Chilamwina hasemuka,
Kristu mwe Mwana Zambi.`,

`Ufuku Usandu
Mwana Zambi kazanga
Pangu kwe ku meso jenyi.
Vumbi lienyi liatukula
Yesu Mwene haneza
Hasemuka musono.`
    ]
  },

  430: {
    titulo: "Ami chishi kwivwa sonyi",
    estrofes: [
`Ami chishi kwivwa sonyi
Kutayiza Yesu,
Kulemesa zango lienyi
Nikumufuliela.`,

`Ku kulusu yenyi
Hanangufwila yami.
Tangi yami wamwenemwene
Hanangutusula,
Hanangufwila,
Haliapwila ngunawahilila.`,

`Tangi yami wamwenemwene,
Jina lienyi Yesu.
Mumu lye hangufwila
Ku milonga yami.`,

`Atu amwe yalituna
Yesu mukwa zango.
Kachi mungumufuliela
Munguwahilila.`,

`Muze mungukasoloka
Kumeso ja Zambi
Makangutambula nawa,
Makanguwahisa.`
    ]
  },

  431: {
    titulo: "Chijikilo nguli nacho",
    estrofes: [
`Chijikilo nguli nacho.
Kulusu ye ndalo.
Yesu hanatulamwina.
Kulusu ye ndalo.
Kulusu ya Yesu!
Kulusu ya Yesu!
Kulusu ye ndalo.`,

`Chishi ni tachi hano hashi.
Kulusu ye ndalo.
Tachi jami ja kuli Zambi.
Kulusu ye ndalo.`,

`Akwa kole nguli no.
Kulusu ye ndalo.
Sonyi makevwa kuli Zambi.
Kulusu ye ndalo.`,

`Akwetu eswe tumwimbilenu.
Kulusu ye ndalo.
Mwana-panga kanaleme.
Kulusu ye ndalo.`,

`Hinaheta, meya a mwono.
Kulusu ye ndalo.
Masanga kanazemuka.
Kulusu ye ndalo.`
    ]
  },

  432: {
    titulo: "Funga umwenemwene",
    estrofes: [
`Funga umwenemwene,
Ononokenu
Kuli Zambi ngwe waze
A Daniel pundu.`,

`Hamuka ngwe Daniel
Chipwe ukawe.
Sela mbunge ku Liji,
Zambi utayize.`,

`Malunga kakutoka
Ha kuhona hamu.
Kachi hakaula Daniel,
Kachi twapwa anji.`,

`Yindululu asuku
Kanende hano,
Makalimbuka hashi
Kumeso ja Daniel.`,

`Mika Sango Lipema
Ndo mutukumba
Satana ni matachi
Ngwe mwe Daniel.`
    ]
  },

  433: {
    titulo: "Ha yilakenyo ya Zambi",
    estrofes: [
`Ha yilakenyo ya Zambi manenu.
Yeswe yinapeme ni ye yingunu;
He haze ha kujikisa ye ndusu,
Che kumana ha yilakenyo.`,

`Mana! Mana!
Mana ha ye yilakenyo ya mwe Zambi,
Mana! Mana!
He ha ye yilakenyo ya Zambi.`,

`Muze lamba hiliatwa hali yenu
Kunwahashile mumu jinanuhu.
Yekelela mu jila ya kulusu,
Che kumana ha yilakenyo.`,

`Muze yinyengo muyikakuwana,
Hanji che kufwa hichakulemeka.
Kanda ulinyengako, fuliela,
Che kumana ha yilakenyo.`,

`Mana ha manyinga a Yesu pundu.
E aze akulamwina alemu:
Chihela kanachilulika mwilu,
Che kumana ha yilakenyo.`
    ]
  },

  434: {
    titulo: "Ivwa liji lia kafunga",
    estrofes: [
`Ivwa liji lia kafunga
Yoze mu puya, ni zango
Mafupafupa mapanga
Waze anende kusuku.`,

`Ni zango, ni vumbi,
Mwe Kafunga kanatambika.
Kananutambika,
Nwize musono kuli Kristu.`,

`Mapanga akwo kanatwama
Kusuku ni kafunga ko.
Hi upale wa Zambi ko,
Ana-mapanga akatoke.`,

`Iya makwasa Kafunga
Wano mapanga kufupa?
Iya maatwala ku limba
Atusuke kuli Satana?`
    ]
  },

  435: {
    titulo: "Kukola chami nasela",
    estrofes: [
`Kukola chami nasela
Hali Yesu, Chilamwina
Chichi kunyonga ya hano
Mumu kuyishi ni mwono.`,

`Hali Kristu ngunatungu
Lie zuwo liami lia mwilu
Hali Kristu ngunatungu
Lie zuwo liami lia mwilu.`,

`Ngukwete che chilakenyo
Cha Mwene wami wa zango.
Yoze mamufuliela
Uhwimino kumazuka.`,

`Kashika ni kushishika
Chatutamba kuvumbika
Mwene wetu wa uhenya;
Kechi katuyindamisa.`,

`Muze Iye mahiluka
Manguwana ni kujama.
Yoze mamutalatala
Ku yipi yeswe machina.`
    ]
  },

  436: {
    titulo: "Kwasala hakepe kufuliela!",
    estrofes: [
`Kwasala hakepe kufuliela!
Kwamutambwile Chilamwina;
Unachambe tuhu: Katuka Spiritu,
Tangwa likwo hindu, mungukuta!`,

`Kwasala hakepe kufuliela!
Chakutamba kulipupwisa.
Kufwa chinamana, kumukayindama;
Yesu Chilamwina mapalika!`,

`Kwasala hakepe kufuliela!
Hakepe wika hindu muofwa.
Kusolo kumuta, mu mbunge wa jika;
Makakuhichika, kumutoka!`,

`Chapwa chikepe, Mwene wami!
Natwama ni pami mu shili.
Hapwa ngukalieche, shili ngushikise,
Ena Chilamwina, ngutambule!`
    ]
  },

  437: {
    titulo: "Liji lia tachi, mwaso wami",
    estrofes: [
`Liji lia tachi, mwaso wami,
Kuchichimieka Mwana Zambi;
Watuzangile ndo ku kufwa
Wahindukile che kusamba.`,

`Lino lie sango, ni we mwaso,
Halisa Yesu tangwa lino.
Iye wakumbile che kufwa,
Niumwe weka matukwasa.`,

`Tunawaha nikulikwiza,
Meso halaula, mbunge hata,
Mwayi wa keke ni wa vumbi,
Kuyuka chinji kuli yami.`,

`Mukwa kufuliela kanyama!
Mwe mukwa kwonga hakundama:
Chipwe kamuwika mukaliecha,
Je sonyi jinji mukajivwa.`,

`Senya kulutwe, kunyima ka!
Twasenu jita ni Satana,
Usolo weswe kuhepwisa.
Ku Yisoneko mutuhasa.`
    ]
  },

  438: {
    titulo: "Mandumbu tuwayile",
    estrofes: [
`Mandumbu tuwayile
Kristu Yesu Mwe Mwene
Yoze watuzangile
Ha kulusu wafwile.`,

`Ku kulusu talenu,
Ku moko ni ku molu:
Manyinga anahichi
Kutuchiza ye shili.`,

`Hali yetu wafwile,
Shingo walichijile:
Lamba lienyi tunyonge,
Hanga tumuhalise.`,

`Kristu walilambwile
Hanga atutusule,
Hamwe nenyi twasamba
Mumu hanahinduka.`,

`Ku mbolo ni musenge,
Che chilayi tusele
Lamba lienyi hiliahwa.
Kumeza mu uhenya.`
    ]
  },

  439: {
    titulo: "Mukwa kuwahisa heza kuli",
    estrofes: [
`Mukwa kuwahisa heza kuli yetu
Chize ashikile Mwene wetu Yesu.
Tuwahililenu, tumutayizenu,
Spiritu heza.`,

`Mukwa kuwahisa heza kuli yetu
Chize ashikile Mwene wetu Yesu
Heza ni kutwama mu mambunge jetu
Ni kutukwasako.`,

`Chilakenyo chino cha zango lia Mwene
Katuhichikile tuli ana-ashiwa,
Watutuminyine mukwa kutufunga,
Spiritu heza.`,

`Mukwa mwono weswe heza kuli yetu
Ni kutuwahisa, ni kutulongesa.
Tuwahililenu, tusakwililenu,
Spiritu heza.`
    ]
  },

  440: {
    titulo: "Mukwetu, Kristu wafwile",
    estrofes: [
`Mukwetu, Kristu wafwile
Mumu ha milonga ye
Ku kufwa wahindukile
Hanga akusambise.`,

`Kristu kanakusanyika,
Kanda umulelesa!
Ulihise haliapwila,
Pundu mwono makwaha`,

`Kuheha uli ni shimbu,
Shimbu lia kuhangana:
Hindu kuli Yesu Kristu
Kusolo kumupala.`,

`Hichika kukombelela,
Yika wakuzengewa?
Neyo, unalilimuna,
Kristu makulamwina.`,

`Fweto ya shili che kufwa.
Unafupu kutoka?
Kristu makukonekena,
Ulipupwise kuta!`
    ]
  },

  441: {
    titulo: "Mwana-panga mulambu",
    estrofes: [
`Mwana-panga mulambu, ni lamba liahiana,
Walipwishile, Mwene; lie zango lia Yena.
Ye milonga ya yetu, Yena kuwasamba,
Chocho tuneza pundu, mukukuhalisa.`,

`Angelo alimbukile mukukuwayila;
Miaso akwimbilile ha kukushikula,
Alioze kwachalwile, watongwele kufwa,
Vumbi watuvwilile mukutulamwina.`,

`Mwene wahindukile nikukumba kufwa.
Zambi hakutwamisa nenyi mu uhenya,
Hindu tunalemesa zango lie liahiana,
Mwono watumwesene ha kulilelesa.`,

`Ngwe kuchi mutuhasa kuhilwisa Yena
Che kusakwila chetu, mukukuwahisa?
Milambu tunaneha ni mbunge yitoma,
Mwene wetu wa Zango, tunakulemesa.`
    ]
  },

  442: {
    titulo: "Mwe Chilamwina kwali",
    estrofes: [
`Mwe Chilamwina kwali,
Ngunamulingila.
Kali ni mwono pundu,
Cheswacho mamba atu.
Keke yenyi namona,
Liji lienyi nevwa.
Mba muze namufupa
Kuno kwali.`,

`Yesu Mwene! Katwama ni mwono:
Kakwenda hamwe ni yami
Mu majila eswe.
Yesu Mwene! Chilamwina Iye:
Nanyingika Kristu Mwene
Se mwali mu mbunge.`,

`Hano hashi namona
Zango lienyi pundu.
Chichi kuyambashana
Ni mbunge yilelu.
Mu utoji ni mu lamba
Kanangusongwela,
Kashika munguwaha tangwa meza.`,

`Wahililenu akwetu,
Imbilenu miaso
Kuli mwe Kristu Mwene,
Iye Mwanangana.
Kutalatala chetu
Kanda mwe Chikwashi,
Mukwo kutushi nenyi
Kutukwasa.`
    ]
  },

  443: {
    titulo: "Shimbu te napupuchile",
    estrofes: [
`Shimbu te napupuchile
Kusuku ni Yesu;
Mba Yesu mwilu wejile
Akangulamwine.`,

`Ha kulusu Yenyi namunyingikina,
Shili yami yalitwika.
Ha ufulielo kashika namona,
Ngunawahilila ha kulusu.`,

`Zango lia Yesu nevwile,
Lie zango liahiana.
Mu matwi najikilemo,
Nachina kulusu.`,

`Mba namwene lukatana
Lweza kuli yami:
Yinguchinyina kuli Iye,
Aye yangusweka.`,

`A Kristu hanangukula
Ngupwe pundu ni we.
Jina lie nguchichimieke,
Zango lie liahiana.`
    ]
  },

  444: {
    titulo: "Tulikolezenu pundu akwetu",
    estrofes: [
`Tulikolezenu pundu akwetu
Tujita twa Yesu,
Tuhamukenu ndusu mu ye jita
Chocho mutuwaha.`,

`Ni vumbi! ni tachi!
Chipwe mukachi ka lamba,
Mutuzundula ye mbandeira;
Chipwe makatushiha.`,

`Talenu mbunga ya akwa Satana
Mwe mukwa kulionga:
Katukenu yenu e akwa Kristu
Lingenu yipupu.`,

`Yoze hapwa choma kanda akatuka
Mumu kumachina.
Kechi katambula che chipangula
Kuli Mwene Kristu.`,

`Chatutamba kupwa e yitakame,
Yela jenyi pundu,
Nikutwala kweswe sango lia Kristu
Ndo che kwiza chenyi.`
    ]
  },

  445: {
    titulo: "Tuneza mukwiwuluka",
    estrofes: [
`Tuneza mukwiwuluka,
Yoze watufwilile;
Ha kulusu yevwa lamba
Chocho watukulile.`,

`Mwene wetu! Mwene wetu!
Tunakuchichimieka!
Zango lie kulichi kuhwa,
Kulichi kwalumuka;
Weka ngwe yena wakuhi
Ewa, kuwafumana.`,

`Tuli hano! Tuli hano!
Mumu ha kushika che!
Shili yatulayishile,
Kashika twatokele.`,

`Mwene Yesu ha kulusu
Yalipwisa lie kuka.
Aleluya! Aleluya!
Kuli mwe Chilamwina!`
    ]
  },

  446: {
    titulo: "Twimbenu akwetu ni lamba",
    estrofes: [
`Twimbenu akwetu ni lamba
Lize amwene mwe Yesu.
Yamuhata ha kulusu,
Yika nawa tunafupu?`,

`Aleluya kuli Yesu!
Aleluya Mwana Mutu!
Yoze wasolwele Zambi
Mwono makatwaha pundu`,

`Akwa Iwelia matuseha,
Ye mbunge kuchi kusa.
Mwene Yesu yamuyunga
Chocho jila hiyahweka.`,

`Upite uno wa hashi,
Wakutokesa je tachi:
Twafupa uze wa mwilu
Keshi kulia kuli ndulu.`,

`Kashika ni kufundula,
Mu jila ya ye kulusu,
Mukawana kumbo kwilu
Ku vumbi lia Mwene Yesu.`
    ]
  },

  447: {
    titulo: "Yenu akwetu nwalaluka",
    estrofes: [
`Yenu akwetu nwalaluka
Ni upite wa hashi.`,

`Yeswayo, yeswe hichika,
Hichikenu,
Yeswe hichika, hichika,
Kaula Zambi.`,

`Mianangana nwalaluka
Ni shili ya hashi.`,

`Mu chikasa cha Satana
Watulika uhenya.`,

`Mu chikasa cha Satana
Watulika ya Zambi.`,

`Makulwana nwalaluka
Ni mahamba a hashi.`,

`Amama nwalaluka
Ni kandowa wa hashi.`
    ]
  },

  448: {
    titulo: "Yesu lie nyonga lia Yena",
    estrofes: [
`Yesu lie nyonga lia Yena
Linanguwahisa
Alioze hapwa kumona
Yena mu uhenya.`,

`Liji kulishiko lize
Mulilumbununa
Che kuwaha cha zango lie,
Mwene wa atu je.`,

`Waze makuwana, ewa,
Mawana uwape,
Uwape uze o wika
Kakuunyingika.`,

`Chocho Mwene, utuwane
Hanga tukatwame
Hano hashi ni kutela
Lie zango lia Yena.`
    ]
  },

  449: {
    titulo: "Zambi kanatusanyika",
    estrofes: [
`Zambi kanatusanyika. Twize kuli Iye!
Matwaha uhenya wenyi. Twize kuli Iye!
Twalenu lufuma wenyi,
Atu eswe akamwivwe;
Zambi matuvwila keke.
Twize kuli Iye!`,

`Zambi masolola zango. Twize kuli Iye!
Kumatwaha uhwimino. Twize kuli Iye!
We ufuku kumuwiza. Twize kuli Iye!
Pito kanda aliajila. Twize kuli Iye!
Lwezenu e atu eswe. Twize kuli Iye!
Hanga tukevwe chiseke. Twize kuli Iye!`
    ]
  },

  451: {
    titulo: "Akwetu, talenu",
    musica: "R. S. 448. S. S. 528",
    secao: "Matawizo",
    estrofes: [
`Akwetu, talenu
Kuli Mwene Yesu:
Akwetu, talenu
Kuli Mwene Yesu.`
    ]
  },

  452: {
    titulo: "Atu eswe evwe",
    musica: "C. S. S. M. 6",
    estrofes: [
`Atu eswe evwe Liji lia Yesu.
Mba twambujolenu lie Sango.
Tutange mukanda, twimbenu nawa,
Atu eswe evwe Liji lia mwono.`
    ]
  },

  453: {
    titulo: "Ayihachilile",
    musica: "R. S. 737",
    estrofes: [
`Ayihachilile, Ayihachilile,
Shili yami ha kulusu;
Lamba wevwileho, ha kunguchizayo,
Wayimbachile Mwene Yesu.`
    ]
  },

  454: {
    titulo: "Chatamba kwambujola",
    musica: "C. H. 492",
    estrofes: [
`Chatamba kwambujola lie Liji lia Zambi.
Hanga akwetu akevwe akambile ye shili.
Tufumanyise mwe Yesu, wafwilile yetu.
Wahindukile, twambulwilenu akwetu.`
    ]
  },

  455: {
    titulo: "Chatutamba kumuzanga",
    estrofes: [
`Chatutamba kumuzanga,
Chatutamba kukaula,
Ni kumbila shili yeswe,
Ni ku meso kulaula;
Zango lienyi liatukoka,
Spiritu yatukwasa,
Chatutamba kumuzanga,
Mba yeswe mutuyihasa.`
    ]
  },

  456: {
    titulo: "Fuji kulili",
    musica: "C. S. S. M. 279",
    estrofes: [
`Fuji kulili lia kupemesa,
Pangu kulili lia kupangwisa,
Meso a kupuputa mamona,
E manyinga a Mwene matutomesa pundu`
    ]
  },

  457: {
    titulo: "Hengula kama",
    musica: "C. S. S. M. 518",
    estrofes: [
`Hengula kama mu mbunge yami.
Ukanyingike manyonga jami,
Milonga yami ukonekene.
Ungutwale mu jila ya mwono.`,

`Mwene, ngupakwile mukanda we,
Ngulongolokemo maliji je,
Upale we ngunyingike pundu.
Ngushishike mukwononokena.`
    ]
  },

  458: {
    titulo: "Hindu chayukile",
    musica: "R. S. 432. S. S. 571",
    estrofes: [
`Hindu chayukile,
Hindu chayukile,
Unguyukise ni yeswe
Ya Yoze wangufwilile.`
    ]
  },

  459: {
    titulo: "Iya matá?",
    musica: "C. S. S. M. 222",
    estrofes: [
`Iya mata? Iya mata?
Iya mata kukaula Yesu?
Iya mata kukaula haliapwa?
Kaula haliapwa?`
    ]
  },

  460: {
    titulo: "Jila ya ku Kavwale",
    musica: "C. S. S. M. 5",
    estrofes: [
`Jila ya ku Kavwale wayilemo,
Hali yami, hali yami:
Jila ya ku Kavwale wayilemo,
Ha kungulamwina.`
    ]
  },

  461: {
    titulo: "Tupwe maswalale a Mwene",
    musica: "C. S. S. M. 5",
    estrofes: [
`Tupwe maswalale a Mwene Yesu
Tumukaulenu ku jita!
Iye Tetekeli, matusongwela
Tukumbe Satana.`
    ]
  },

  462: {
    titulo: "Kasendo kami — Yesu",
    estrofes: [
`Kasendo kami - Yesu Aleluya!
Kasendo kami - Yesu, Aleluya!
Nakumuvumbika,
Mba twakuliendela.
Mumu Iye Kasendo.`
    ]
  },

  463: {
    titulo: "Kaula, kaula",
    musica: "G. B. 454. C. S. S. M. 30",
    estrofes: [
`Kaula, kaula, mungukaula Yesu,
Jila yeswe maya, mungumukaula;
Kaula, kaula mungukaula Yesu;
Kweswe mangutetekela munguya.`
    ]
  },

  464: {
    titulo: "Mbunge jetu",
    musica: "G. B. 454. C. S. S. M. 30",
    estrofes: [
`Mbunge jetu, mbunge jetu jipi
Mujipwa jitoma
Mu manyingenyi;
Matukonekena akwa shili,
Matutomesa ku vumbi lia Zambi.`
    ]
  },

  465: {
    titulo: "Ku shima lia Yakomba",
    estrofes: [
`Ku shima lia Yakomba kwapwile umwe [pwo,
Yesu wamuhele e meya a mwono,
Wayile nikwimba, wahilukile
Nikuneha akwo ku meya a mwono.`
    ]
  },

  466: {
    titulo: "Lie zango linene",
    musica: "C. S. S. M. 269",
    estrofes: [
`Lie Zango linene
Zambi walisolwele,
Kusuku linahete,
Zango lia Mwene.
Linene kuliapwa,
Se lia kungutambula,
Lia kungulongesa,
Lia kunguwahisa,
Nakwimba!`
    ]
  },

  467: {
    titulo: "We upeme wa Yesu",
    musica: "C. S. S. M. 301",
    estrofes: [
`We upeme wa Yesu umoneke.
Mukwa zango, mutoma, Kristu Mwene
Spiritu atenge muli yami mweswe
Ndo upeme wa Yesu umoneke.`,

`Kristu apwe mutangu mwe mu mbunge,
Mukwa lutwe, Mulemu matangwa eswe
Ku manyonga jami ni ha kwenda chami,
Mwanangana munene Yesu Mwene.`
    ]
  },

  468: {
    titulo: "Mukweze mwe Ndawichi",
    estrofes: [
`Mukweze Mwe Ndawichi
Ku jita ayile;
Ni ye mboracha yenyi
Hamwe ambachile
Mba yaya ku chitwetwe,
Mawe anjileko,
Ni mu mboracha yenyi
Liwe waselemo.`,

`Mba Ngoliate yakundama
Ni wamusawile,
Ndawichi yalikoleza
Mukwasa lie liwe;
Yatondekeza, tondekeza, tondekezako,
Mba yasa liwe, liamutwa
Ni Ngoliate yafwaho!`
    ]
  },

  469: {
    titulo: "Mateu, Marku, Luka",
    musica: "R. S. 948",
    estrofes: [
`Mateu, Marku, Luka, Yoano,
Yilinga, A-Roma, A-Korindu,
A-Ngalashia ni A-Efwesu,
Ni A-Fwilipu, ni A-Kolosu.`,

`A-Tesalonika ni Timoteu,
Titu, ni Fwilimu ni A-Hepreu,
Tiangu, Petulu ndo Yoano,
Mba Yundase ni Usolwelo.`
    ]
  },

  470: {
    titulo: "Mba munguya",
    musica: "S. S. 789",
    estrofes: [
`Mba munguya mokomoko
Ni kumona Yesu nyi?
Mba nichimwe cha kumwaha?
Mokomoko nguye nyi?`
    ]
  },

  471: {
    titulo: "Mba, yenu akwetu",
    musica: "R. S. 2",
    estrofes: [
`Mba, yenu akwetu, ivwenu,
Ivwenu haliapwa;
Kunyingika Mwene Yesu,
Kuwaha chahiana.`
    ]
  },

  472: {
    titulo: "Ku manyinga a Yesu",
    musica: "C. H. 369",
    estrofes: [
`Ku manyinga a Yesu Mwene,
Ulamwino wanehene,
Mwono wa ku miaka yeswe,
Tunakusakwilila, Mwene.`
    ]
  },

  473: {
    titulo: "Muli Mwene tachi",
    musica: "C. S. S. M. 187",
    estrofes: [
`Muli Mwene tachi kujili,
Mukututomesa;
Muli Mwene tachi kujili
Ku manyinga a Yesu.`
    ]
  },

  474: {
    titulo: "Mutwiza kumumona",
    musica: "C. S. S. M. 15",
    estrofes: [
`Mutwiza kumumona,
Yesu mwe Mwanangana;
Mutwiza kumumona,
Ku uhenya wenyi.`,

`Ngwetu, Yesu Iye Mwene,
Ngwetu, Yesu Iye Mwene,
Ngwetu, Yesu Iye Mwene,
Mwe Mwene wa eswe.`
    ]
  },

  475: {
    titulo: "Muze musenge",
    estrofes: [
`Muze musenge muusupwoka
Ni uwahililo muwoka
Twakwimba ni tachi nikulemba kanji,
Muze musenge muusupwoka.`,

`Muze kuwaha kuchishimo;
Ni mutwamba kunenganyana.
Tukwatenu tachi, nikulemba kanji,
Ndo musenge muusupwoka.`
    ]
  },

  476: {
    titulo: "Mwaso wetu wa kuhalisa",
    musica: "C. S. S. M. 304",
    estrofes: [
`Mwaso wetu wa kuhalisa,
Ni wa kulemesa,
Ni wa kuwayila;
Mwaso wetu wa kuhalisa,
Mba wa kuhalisa Mwene.`
    ]
  },

  477: {
    titulo: "Yesu, Yesu, Yesu",
    musica: "C. S. S. M. 305",
    estrofes: [
`Yesu, Yesu, Yesu,
Jina lipema,
Lia kunguyukisa.
Mwene nakumwimbila.`
    ]
  },

  478: {
    titulo: "Mwe Mwene Yesu",
    musica: "C. S. S. M. 423",
    estrofes: [
`Mwe Mwene Yesu wafwile
Hanga akatulamwine;
Wangunyongene; wangukulile.
Mwe Kafunga mupema Iye.`
    ]
  },

  479: {
    titulo: "Mwe Yesu watukulile",
    estrofes: [
`Mwe Yesu watukulile,
Se Iye watufwilile,
Haze ha kulusu Mwene wetu Yesu
Ku kufwa watupulwile.`
    ]
  },

  480: {
    titulo: "Mwene nguneza",
    musica: "R. S. 269. S. S. 475",
    estrofes: [
`Mwene, nguneza,
Ngwize musono;
Ngunatale manyinga,
Aze ku Kavwale.`
    ]
  },

  481: {
    titulo: "Mwene wetu Yesu Iye",
    musica: "C. S. S. M. 33",
    estrofes: [
`Mwene wetu Yesu Iye Chilamwina.
Malenge a shili maapatula.
Mwene wetu Yesu Iye Chilamwina,
Mutukumba, mumu Iye kumatukwasa.`
    ]
  },

  482: {
    titulo: "Mwene wetu Yesu Kristu",
    musica: "S. S. 762",
    estrofes: [
`Mwene wetu Yesu Kristu,
Iye wahiana eswe;
Mwana Zambi, Mwana Mutu,
Chilamwina munene.`
    ]
  },

  483: {
    titulo: "Mwene Yesu nguneza",
    musica: "C. S. S. M. 95",
    estrofes: [
`Mwene Yesu nguneza,
Ungutambule kama;
Ungutomese mu mbunge,
Ungulamwine ku yipi,
Mba ngupwe kapinji ke,
Ngunalembe.`
    ]
  },

  484: {
    titulo: "Mwene Yesu kumejila",
    estrofes: [
`Mwene Yesu kumejila yetu,
Ye ola kutwanyingikine,
Hanji mwalwa, hanji ufuku pwi,
Alioze meza mwe Mwene.`
    ]
  },

  485: {
    titulo: "Mwene Yesu yamba ngwenyi",
    musica: "C. S. S. M. 318",
    estrofes: [
`Mwene Yesu yamba ngwenyi,
Tweyenu eswe kuli Yami,
Enu akwa kulemewa
Ngwami, Tweyenu,
Ngunuhwimise, ngunuhwimise,
Mba tweyenu, yamba ngwenyi,
Ngunuhwimise.`,

`Mwene Yesu yamba ngwenyi,
Kundamenu kuli Yami,
Kumunukatela atu,
Ha kungukaula.
Ha kungukaula! Ha kungukaula!
Kumunukatela atu,
Ha kungukaula!`
    ]
  },

  486: {
    titulo: "Natusuka! Natusuka!",
    musica: "Eu salvo estou",
    estrofes: [
`Natusuka! Natusuka!
Nuchivwenu, natusuka.
Mwe Mwene watufwilile;
Milonga wambachile
Ni musono natusuka.`
    ]
  },

  487: {
    titulo: "Nawaha, nawaha",
    estrofes: [
`Nawaha, nawaha,
Nguli ni Yesu,
Chikwashi wa ngolo,
Mwe Mwana Zambi;
Mafunga ku yipi;
Yeswe ya sonyi;
Halisenu jina lia
Mwana Zambi.`
    ]
  },

  488: {
    titulo: "Nguli ni Chilamwina",
    musica: "C. S. S. M. 76",
    estrofes: [
`Nguli ni Chilamwina mupema,
Kangufunga, kangufunga,
Zau ni musono, hamene nawa,
Ndo munguheta mwilu.`
    ]
  },

  489: {
    titulo: "Ngunazange Yesu",
    musica: "C. S. S. M. 322",
    estrofes: [
`Ngunazange Yesu Mwene,
Anjile mu mbunge yami,
Atwamemo,
Ayule ndo
Ku miaka ni miaka yeswe.`
    ]
  },

  490: {
    titulo: "Nyi Zambi mapwa hamwe",
    musica: "C. S. S. M. 71",
    estrofes: [
`Ni Zambi mapwa hamwe ni yetu.
Iya mahasa, kulimika ni yetu?
U-li-hi?
Iya malimika ni yetu?`
    ]
  },

  491: {
    titulo: "Pangu lia mwilu",
    musica: "S. & H. 582",
    estrofes: [
`Pangu lia mwilu, pangu lia mwilu,
Zalisa mbunge yami, mwané.
Aleluya nguye nikwimba
Miaso ya Kristu, Mwene wami.`
    ]
  },

  492: {
    titulo: "Shindakenya kweswe",
    estrofes: [
`Shindakenya kweswe watwama,
Chichimieka Mwene we wika,
Waze anatoko akamone pangu lie;
Shindakenya kweswe watwama.`
    ]
  },

  493: {
    titulo: "Tatuyenu ku mahietu",
    estrofes: [
`Tatuyenu ku mahietu ku chifuchi cha Zambi,
Tatuyenu ku mahietu nikuhichika shili;
Wa-wa-wenu, akwetu,
Wa-wa-wenu, eswe,
Mbunge jetu jili ku mahietu,
Lie limbo lia Zambi.`
    ]
  },

  494: {
    titulo: "Tuhanjike ni Yesu",
    musica: "C. S. S. M. 1",
    estrofes: [
`Tuhanjike ni Yesu mba matukwasa,
Tuhanjikenu nenyi tangwa ha tangwa.
Chinyengo muchihwa,
Masoji kumoma,
Nyi mutuhanjika ni mwe Chilamwina.`
    ]
  },

  495: {
    titulo: "Tulembenu ha chimene",
    estrofes: [
`Tulembenu ha chimana
Tulembenu ha mwalwa
Tulembenu ha ufuku
Mbunge ye mwilu
Kristu meza ha chimena
Hanji meza ha mwalwa
Hanji meza ha ufuku,
Mba ulifunge pundu.`
    ]
  },

  496: {
    titulo: "Tulikenu mwilu",
    musica: "C. S. S. M. 316",
    estrofes: [
`Tulikenu mwilu yuma ya mbwika,
Yeswe hashi muyipolapola.
Ya mwilu muyitwama.
Mbilenu mahamba, kaulenu Yesu,
Nukahinge upite wa miaka yeswe.`
    ]
  },

  497: {
    titulo: "Tunga ha liwe",
    musica: "C. S. S. M. 14",
    estrofes: [
`Tunga ha liwe, lie liwe lia mbwika,
Ha liwe utunge, masekeseke ka!
Mba kushi kwivwa woma wa munyiko,
Mutwama kawape ha lie Liwe, Kristu.`,

`Tunga zuwo, lie zuwo lia yena:
Ha lie Liwe ni koko mutwama,
Nyi ha masekeseke mulimbuka!
Che kutunga ha liwe mba mukawaha.`
    ]
  },

  498: {
    titulo: "Jina lienyi lipema",
    musica: "S. S. 672",
    estrofes: [
`Jina lienyi lipema
Kristu watufwilile:
Mu lamba mutujikiza
Ku tachi ja Mwene.`
    ]
  },

  499: {
    titulo: "Tuwahililenu akwetu",
    musica: "R. S. 409",
    estrofes: [
`Tuwahilenu akwetu, mba tulaulenu,
Mwene meza, mba kumeza:
Twambujolenu lie Sango lia Mwene wetu.
Te mu kucha mutuya.`
    ]
  },

  500: {
    titulo: "Twononokenu kuli Mwene",
    musica: "R. S. 459 C. S. S. M. 202",
    estrofes: [
`Twononokenu kuli Mwene Yesu.
Mba kuwaha mutwivwa
Mu mbunge jetu.`
    ]
  },

  501: {
    titulo: "Vulie vulie!",
    musica: "P. A. H. 29, S. S. 457",
    estrofes: [
`Vulie, Vulie, mwe Yesu,
Wangutuswile kulu.
Ku kwonwona ni utenu,
Vulie, vulie, mwe Yesu.`,

`Vulie, vulie, Kafunga,
Wanguzanga kuhiana:
Wangufwilile kulu.
Vulie, vulie, mwe Yesu.`
    ]
  },

  502: {
    titulo: "Vumbi lienyi",
    musica: "R. S. 2. C. S. S. M. 41",
    estrofes: [
`Vumbi lienyi kungufwera!
Ni manyinga kungutomesa
Tachi jenyi ja kungufunga
Muli Kristu.`
    ]
  },

  503: {
    titulo: "Wafwilile yetu eswe",
    musica: "C. H. 505. C. S. S. M. 221",
    estrofes: [
`Wafwilile yetu eswe,
Ha kulusu, Mwene wetu Yesu
Milonga yami wayimbachile,
Mwono natambwile kuli Iye.`
    ]
  },

  504: {
    titulo: "Wakuhi kunguyukisa",
    musica: "R. S. 301. C. S. S. M. 128",
    estrofes: [
`Wakuhi kunguyukisa,
Shina Kristu Mwene;
Ni zango, mwono, chiseke,
Nawana muli Iye.`
    ]
  },

  505: {
    titulo: "Wa kuhiana eswe",
    musica: "C. H. 497",
    estrofes: [
`Wa kuhiana eswe, ni zango watuvwilile
Jina lienyi Yesu, te watufwilile:
Wa kutusongwela ndo mwilu mutukaheta
Wa kuhiana eswe, ni kechi katuhichika`
    ]
  },

  506: {
    titulo: "Wanguzangile",
    musica: "C. S. S. M. 112",
    estrofes: [
`Wanguzangile, wangufwilile,
Milonga yami wayimbachile,
Wahindukile, mba ngunasambe,
Mwene kumeza mu uhenya wenyi.`,

`Ha kwiza hashi, Yesu wafwile
Mukutuchiza milonga yetu;
Wahindukile mukutusambisa:
Tangwa limwe kumeza nawa!`,

`Lie tangwa lize, mutukawaha,
Makatukunga kwe maha Zambi;
Akule eswe, mamuwayila,
Yesu mwe Mwene, ku miaka yeswe.`
    ]
  },

  507: {
    titulo: "Wasupwoka",
    musica: "C. S. S. M. 494",
    estrofes: [
`Wasupwoka, wasupwoka,
Musenge wami wasupwoka,
Yesu wangukulile,
Ngunawahilila pe,
Musenge wami wasupwoka.`
    ]
  },

  508: {
    titulo: "We mwimbo waha",
    musica: "R. S. 444",
    estrofes: [
`We mwimbo waha
Twimbe haliapwa,
Hamwe ni mbunga
Ya Mwana-panga;
Tachi ni ulemu
Kuli Iye Kristu
Yoze yatufwila,
Ha kulusu.`
    ]
  },

  509: {
    titulo: "Lie Sango lipema",
    musica: "R. S. 10",
    estrofes: [
`Lie Sango lipema,
Likulu mba liaha.
Lia mwe Chilamwina
Yesu, Mwene wetu.`
    ]
  },

  510: {
    titulo: "Yesu Mwene katwama",
    musica: "C. S. S. M. 526. C. H. M",
    estrofes: [
`Yesu Mwene! Katwama ni mwono
Kakwenda hamwe ni yami
Mu majila eswe,
Yesu Mwene! Chilamwina Iye
Nanyingika Kristu Mwene
Se mwali mu mbunge.`
    ]
  },

  511: {
    titulo: "Yesu ye Jila",
    musica: "C. S. S. M. 92",
    estrofes: [
`Yesu ye Jila, Iye wika,
Ni maliji apema kakusanyika.
Mweswe wakutá, musono tweya
Kuli Kristu Yesu, Jila yaha.`
    ]
  },

  512: {
    titulo: "Mwe Chilamwina",
    estrofes: [
`Mwe Chilamwina, Yesu Mwene,
Mwono wenyi watwechelele,
Atulamwine, twende nenyi
Mwilu kutwama ku mahienyi.`
    ]
  },

  513: {
    titulo: "Zambi hanajimuna",
    musica: "C. S. S. M. 252",
    estrofes: [
`Zambi hanajimuna
Milonga yami yeswe;
Zambi hanajimuna
Milonga yami yeswe
Liji lia Mwene,
Mba wachambile;
Hanajimuna,
Hinatusuka,
Ngunawaha.`,

`Yesu kumeza nawa,
Kumangwijila yami;
Yesu kumeza nawa,
Kumangwijila yami;
Liji lia Mwene,
Mba wachambile;
Kumeza nawa,
Mukungutwala.
Ku mahienyi.`
    ]
  },

  514: {
    titulo: "Zambi kechi kutwehuka",
    estrofes: [
`Zambi kechi kutwehuka,
Halakenya mu mukanda
Matusongwela mu jila,
Kulemba chetu makevwa.`
    ]
  },

  515: {
    titulo: "Zango ni vumbi",
    musica: "C. S. S. M. 832",
    estrofes: [
`Zango ni Vumbi, lize lia Zambi,
Liatumine Yesu, kufwa ha shili.
Sango lipema, tachi ja Zambi,
Kulamwina atu eswe mu shili.`
    ]
  },

  516: {
    titulo: "Zambi machiyula",
    musica: "C. S. S. M. 325",
    estrofes: [
`Zambi machiyula,
Neye kakutwiwuluka,
Nyi lamba muliza
Mba mutujikiza
Iye kechi kutuchina:
Zambi machiyula,
Neye kakutwiwuluka,
Liji lia pundu,
Kechi kwecha yetu,
Zambi machiyula.`
    ]
  },

  517: {
    titulo: "Ivwenu, akwetu",
    estrofes: [
`Ivwenu akwetu! Chilamwina Yesu,
Wakuhi weka nawa, shina Yesu wika,
Ivwenu woma! Kwatenu kuli Yesu!
Mahiluka susumuku! Munumana haze.`,

`Ivwenu! Wafwile mukufweta ndando
Ya kutukula eswe, yetu akwa shili.`,

`Ivwenu! Ku kufwa wahindukile nawa.
Kanatwama ni mwono ndo ku miaka yeswe.`,

`Ivwenu! Kumeza mu wanangana wenyi,
Mayula miaka yeswe, Mwene wetu Yesu.`
    ]
  },

  518: {
    titulo: "Chatamba kwiza",
    musica: "C. S. S. M. 298",
    estrofes: [
`Chatamba kwiza kuli Mwene shimbu kanda [tukola,
Kanazange ana eswe,
Tuliendelenu ni Kafunga mupema.`
    ]
  },

  519: {
    titulo: "Yami Yesu ngunangongwela",
    musica: "C. S. S. M. 10",
    estrofes: [
`Yami Yesu ngunangongwela ngo-ngo-ngo,
Ku pito lie ngunangongwela ngo-ngo-ngo.
Nyi mutu mevwa Liji liami
Nyi manguazulwila mungunjilamo.`
    ]
  },

  520: {
    titulo: "Njilenu, akwetu",
    estrofes: [
`Njilenu, akwetu, mu chikolo chikepe,
Chichili chawashi kulutwe makachiajila.
Mukamana haze nikwamba ngwe,
«Ngwazulwile kama, Mwene!»`,

`Mwene mamba ngwenyi, «Chakunyingikine,
Katukako, mukwa shili».
Maliji akalu makahanjika Mwene,
Ngwenyi ngwo, «Katuka, yuma yipi [Watongwele».`,

`Anji makaheta mu limbo lia Zambi,
A ku mavungu eswe. Yena mukapwa haze.
Tangwa lia vumbi mulipalika washi;
Kanda ushimbula, alumuka musono.`,

`Mba muwivwa liji lia Mwene ngwo,
«Ukanjile mu zuwo liami».
Mukanjilamo ni uwahililo,
Mba mutwama kawape.`
    ]
  },

  521: {
    titulo: "Tangwa lia ulamwino",
    musica: "C. S. S. M. 124",
    estrofes: [
`Tangwa lia ulamwino musono wika.
Tweyenu haliapwila, kanda nushimbula!
Tangwa lia ulamwino mulipalika.`
    ]
  },

  522: {
    titulo: "Zambi tunasakwila",
    estrofes: [
`Zambi, tunasakwila musono,
Mumu watwahanga ola yino,
Hanga tulilongese
Maliji je asandu.`,

`Watuhele Yesu Chilamwina,
Akambate shili yetu yeswe:
Iye Hako lietu,
Tuli ana jenyi mwene.`,

`Tunasakwilila alongeshi,
Waze atulongesa Maliji;
Wahisa milimo yo,
Ku miaka ya mutolo.`,

`Tunasakwilila kulia chetu,
Wakutwahacho matangwa eswe;
Tambula kusakwila
Cha yetu ana jenu.`
    ]
  },

  523: {
    titulo: "Zambi makufunga",
    musica: "C. S. S. M. 319",
    estrofes: [
`Zambi makufunga
Tangwa lieswe.
Jila yeswe,
Iye makufunga.
Zambi makufunga.`
    ]
  },

  524: {
    titulo: "Zambi kanazange",
    musica: "C. S. S. M. 232",
    estrofes: [
`Ana eswe a hashi!
Zambi kanazange ana,
Ala ni achizumwa,
Achila ni atoma,
Kanazange ana eswe a hashi.`,

`Yesu kakuzanga atu,
Atu eswe a hashi!
Ala ni achizumwa,
Achila ni atoma,
Kakuzanga atu eswe a hashi!`
    ]
  },

  525: {
    titulo: "Mwanangana hakundama",
    estrofes: [
`Mwanangana hakundama, wafwilile ha kulusu,
Mukwa ululi makaya hamwe nenyi mwilu.
Hakamwihi ali; mumu Iye ali ku pito!
Se kaneza haliapwila, hapwa lume ku pito.`,

`Kanda upwa ni chiseke: Tala jita kuyineza;
Ha kuhiluka cha Yesu yeswe muyikahwa.
Mazuwo jetu makapwa mu chifuchi chize chaha;
Kufwa kuchichi kanjila, yeswe muyikapwamo.`
    ]
  },

  526: {
    titulo: "Yakomba watumine",
    estrofes: [
`Yakomba watumine
Yosefwe.
Atwale kulia kuli ayayo,
No amukwachile, yamuzula,
Yamusa mu wina usuku.
Yamulanda; yamulanda:
Yosefwe, yamulanda.`,

`Yamuchiza mu wina usuku,
Yamulanjisa kuli A-Ishemali,
O yamulanjisa ku Engitu,
Ku zuwo lia Potifwa.`,

`Wapwile mu zuwo lia Potifwa,
Pwo wamuzangile chikolo;
Yosefwe wehukile shili,
Amusele mu kamenga.`,

`Wapwile mu zuwo lia Falau,
Wayulile helu lia Engitu,
Mumu Zambi hanamutongola,
Akalinge chuma chino.`,

`Ayayo ayile ni kulanda kulia,
Waaselele mbongo jo jeswe;
Keulukile yuma ya shakulu,
Iya malifwa ngwe Yosefwe?
Iya mukwa ululi? Iya mukwa ululi?
Malifwa ngwe Yosefwe?`
    ]
  },

  527: {
    titulo: "Yafupafupa mwe mwata",
    estrofes: [
`Yafupafupa mwe Mwata,
Kamumwene, yakakashana.
Angelo heza! Angelo heza!
Heza ni kulangumuna liwe.`,

`Mapwo ayile ku fuka,
Kufupa Yesu Chilamwina.
Yamba ngwo, Kenu mutusa,
Iya malangumuna liwe?`,

`Mba angelo yasoloka
Ngwo, Keshimo te, hahinduka.`
    ]
  },

  528: {
    titulo: "Mukweze yahula Yesu",
    estrofes: [
`Mukweze yahula Yesu,
Ngulweze mwono wa miaka.
Unafungu Unafungu shimbi jeswe?
Mukweze yatá, Ewa Mwene.
Yesu ngwenyi. Mbila shili, wakuhi [mupema!
Fuliela kuli Yesu Mwene,
Ukahwime miaka yeswe.`,

`Mukweze mba yevwa sonyi,
Mumu Iye wapwile pichi;
Chikalu te hali pichi
Kuhinga mwono wa miaka.`,

`Yesu makawahilila
Hali e akwa kufuliela;
Waze anamono lamba,
Akahwime miaka yeswe.`,

`Yesu makawahilila
Hali e akwa kusamba;
Mumu hanafungu Liji,
Lia ku Mukanda wa Zambi.`
    ]
  },

  529: {
    titulo: "Chamwenemwene yetu",
    estrofes: [
`Chamwenemwene yetu twatokele,
Yesu yeza yatwanda mu utoke,
Hanga tukapwe e akwa pangu,
Mumu mu Jina lia Yesu Mwene.`,

`Fumanyisenu lie Jina lienyi!
Fumanyisenu lie Jina lienyi!
Mumu Iye mwe Mwana Zambi pundu,
Fumanyisenu lie Jina lienyi.`,

`Mandumbu jetu likolezenu,
Yuma ya hashi yeswe yisale,
Mwene wetu Yesu kumakatwaha
Tukakaminye ku Jina lienyi.`,

`Yesu Mwene wetu kumakeza,
Ha kumumona he ha tetela,
Makemba eswe ngwo, Aleluya!
Ngwo, Aleluya! ngwo, Aleluya!`
    ]
  },

  530: {
    titulo: "Mahuza, mahuza",
    estrofes: [
`Mahuza, mahuza! kwonga chuma chikalu!
Ngongo yoze mahanjika mahuza.
Kalekwoka mu Ngehena,
Kahia kalekwoka, Mama yami!
Ye Ngehena ye fweto ya akwa shili.`,

`Shimbu musweka mu pakumuna lia mbunge
Muchikasolokela kuli Zambi.
Manyonga mu mbunge makatuka kuli mutu
Cheswe malinga kumakachiwana.`,

`Kanda ushimbula, Satana makuhepwisa;
Mwene Yesu achili nikusanyika.
Yesu ngwenyi, Litwaminenu ye shili,
Tatuyenu nukatambule mwono.`
    ]
  },

  531: {
    titulo: "Mu mbunge mwazala",
    estrofes: [
`Mu mbunge mwazala to, ni lamba.
Mutupwa ni chinyengo Kumanyi?
Mutupwa ni chinyengo, Mutupwa ni chinyengo.
Mu mbunge mwazala to, ni lamba.
Mutupwa ni chinyengo.`,

`Yundase wakunjikile Yesu,
Chihela keshi nacho Kumanyi?
Chihela keshi nacho, Chihela keshi nacho.
Yundase wakunjikile Yesu,
Chihela keshi nacho.`,

`Pilatu wasopesele Yesu,
Chitela kachimwene, Kumanyi?
Chitela kachimwene, Chitela kachimwene,
Pilatu wasopesele Yesu,
Chitela kachimwene.`,

`Akwetu, tulingilenu Yesu,
Tukapwe ni uhenya Kumanyi?
Tukapwe ni uhenya, Tukapwe ni uhenya,
Akwetu, tulingilenu Yesu,
Tukapwe ni uhenya.`
    ]
  },

  532: {
    titulo: "Matangwa amwe kunyima",
    estrofes: [
`Matangwa amwe kunyima
Yesu yamba kuli tumbaji, Munulikala Yami.
Hi yami ko; Petulu yalikala,
Hi yami ko; Petulu yalikala yisuho yitatu.`,

`Mwana-pwo mutangu yeza,
Yamba ngwenyi; Yono wa Iye! Petulu yalikala.`,

`Mwana-pwo mukwo wejile,
Yamushindakenya pundu, hohene yalikala.`
    ]
  },

  533: {
    titulo: "Mu wande wa Ngesemane",
    estrofes: [
`Mu wande wa Ngesemane,
Muze amukwachilile,
Ni chendo cha maswalale,
Mwe Yundase kulutwe lio.`,

`Tala ha mutondo yeu,
Ni e eji aali wawa,
Ku chindume ni ku chimeso,
Mwe Yesu yeu mukachiko.`,

`Mwe mwiji wa ku chimeso,
Wamuchimbungwine ngwenyi,
Walamwinyine akwenu,
Haliapwila lilamwine.`,

`Mwe mwiji wa ku chindume,
Wamukumbulwile ngwenyi.
Mwana mbala keshi mulonga,
Mwe Mwene wetu keshi mulonga.`
    ]
  },

  534: {
    titulo: "Yoze keshi kwivwa",
    estrofes: [
`Yoze keshi kwivwa kumulongesa,
Iye mwana wa Satana.
Yoze keshi kwivwa kumulongesa,
Iye mwana wa Satana.
Makalila, mama yami,
Mwono wami unanongo.`,

`Yoze matayiza kumulongesa
Iye mwana wa Yehova,
Yoze matayiza kumulongesa,
Iye mwana wa Yehova.
Makembamba Aleluya,
Mwono wami unasambe.`
    ]
  },

  535: {
    titulo: "Zambi yatuma Noe",
    estrofes: [
`Zambi yatuma Noe, Yako ukasonge wato;
Ku mavungu yako, ulweze jila ya mwono.
Nwalaluka ni shili! Nwalaluka ni shili!
Haliapwa ulamwino hiweza.`,

`Noe yatunga wato, ni kwambujola lie sango;
Atu yakwata pami, kanjililemo mu wato.`,

`Zambi yajila pito, atu kamwene ulamwino;
Eswe afwile mu meya, fweto ya kulelesa cho.`,

`Noe yatuma chikwakwalo, Yako ukatale hashi;
Iye kahilukile, yalaluka ni mavuno.`,

`Noe yatuma liembe, Yako ukatale hashi;
Iye yachiza lifwo, yalitwala kuli Noe.`,

`Zambi yatuma Noe! Yako ukatunge hashi;
Noe yatunga chitamba cha kulemesena Zambi.`
    ]
  },

  536: {
    titulo: "Tutale kuli Yesu",
    estrofes: [
`Tutale kuli Yesu
Tutale ni shindakenyo
Yeswe hashi muyifuwalala,
Muukumba uhenya wenyi.`
    ]
  },

  537: {
    titulo: "Upite wa hashi",
    estrofes: [
`Upite wa hashi se wamokomoko,
Kumunguya kukuze chichi kafwa nawa;
We mukanda wa mwono ausonekene,
Ngwambulwile, Longeshi, jina liami liolio.`,

`Jina liami mwilu,
Hiunangusoneka,
Mu mukanda wa mwono,
Jina liami liolio.`,

`Milonga yangwoka, ngwe masekeseke,
Mba Yesu yasolola zango hali yami;
Yeza yangulamwina, yamwanga manyinga,
Yangulakenya mwono, wa ku miaka yeswe.`,

`Limbo lize, lisandu litoma ngwe pangu.
Limbo lia akwa usandu afuliela Yesu;
Mumu kanjila wika akwa kushishika,
Ali ni majina jo, kuli Chilamwina.`
    ]
  },

  538: {
    titulo: "Ha tangwa lize ashihile",
    estrofes: [
`Ha tangwa lize ashihile Yesu,
Chifuchi cheswe chalayile pwi,
Ha tangwa lize Yesu hahinduka
Pangu hilieza ku yifuchi yeswe.`,

`Wahililenu, Tuwahililenu,
Tusakwilenu Mwene hakumba kufwa.`,

`Mapwo ayile nikutala fuka,
Kamuwanyine, hanatuhukamo,
Yahindukamo fuka yilimuhona
Kufwa wachikumbile ni mwono.`,

`Akwa kulila, kanda nunenganyana,
Mukwa uhindukilo hatumwesa mwono,
Tumbaji eswe yamutala meso,
Mwene yakumba ni uhindukilo.`
    ]
  },

  539: {
    titulo: "Mweswe wakwivwavwa",
    estrofes: [
`Mweswe wakwivwavwa maliji jami.
Ni keshi kwalinga, ni keshi kwalinga,
Makamupwisa ngwe mutu yatunga
Zuwo ha masekeseke.`,

`Vula yanoka, vula yanoka, vula yanoka,
Kangonga wejile, kangonga wejile, kangonga [wejile,
Yalambalamba zuwo liacho,
Yalambalamba zuwo liacho,
Liapuzuka, liapuzuka.
Kupuzuka chalio chinene.`,

`Mweswe wakwivwa maliji jami,
Ni kakwalinga, ni kakwalinga,
Makamupwisa ngwe mutu yatunga
Zuwo lienyi ha liwe.`,

`Vula yanoka, vula yanoka, vula yanoka,
Kangonga wejile, kangonga wejile, kangonga [wejile,
Yalambalamba zuwo liacho,
Yalambalamba zuwo liacho;
Liakola, liakola,
Che kukola chalio chinene.`
    ]
  },

  540: {
    titulo: "Zambi yatuma mikeji",
    estrofes: [
`Zambi yatuma mikeji,
Kukanyamisa Lote unatoko.
Makumi atatu mwalamwina?
Makumi aali mwalamwina?
Chipwe kumi, ngunalizange,
Zambi makaalamwina.`,

`Lote muze mwoya mu jila,
Kanda utala kunyima, kumukafwa.
Pwo watalile kunyima,
Yapwa nguji lia mungwa, wasalile.`
    ]
  },

  541: {
    titulo: "A mukwetu, kulihi unayi?",
    estrofes: [
`A mukwetu kuli unayi?
Ngunayi kuze anambe, ngwo ku limbo lia [uhwimino;
Chanyongene mwe Chilamwina,
Ni mungukaheta, nyi kuchi?`,

`Tala, tambukako,
Chilamwina kanamana ha sali.
Ni ufulielo we tambukako,
Tala, tambukako.`,

`A mukwetu kuli wasalile?
Nasalile kuze anambe, ngwo ku chitanda
Nalaluka ni yize ya hashi,
Chocho Chilamwina yangusaho.`,

`Jila yika unazange kuya?
Munguya ku kulusu ya Mwene Yesu;
Hanga ngukatule shili,
Mumu yinaleme naye.`
    ]
  },

  542: {
    titulo: "Muze hikwacha",
    estrofes: [
`Muze hikwacha chimene kwa ngengu,
Namwene Mwene Yesu yeu.
Yesu yeu, ku chitende; meza,
Mendela helu lia meya.`,

`Petulu yembulula Mwene,
Yashimbama, ufulielo ukepe.
Mwene Yesu ngulamwine kama,
Ngulamwine ku shili yami.`,

`Muze yisakanyana muyiza,
Utete kuli Chilamwina.`
    ]
  },

  543: {
    titulo: "Mafungafunga ana",
    estrofes: [
`Mafungafunga ana jenyi,
Wakuhi wa kulifwa nenyi.
Mafungafunga ana jenyi.
Wakuhi wa kulifwa nenyi.`,

`Iya? Mwene wa ene,
Yesu mutangu, Iye lie songo.
Wakuhi wa kulifwa nenyi.`,

`Iya? Mwanangana wa mianangana.
Atu jenyi maalamwina.
Wakuhi wa kulifwa nenyi.`,

`Atu jenyi maalamwina;
Wakuhi wa kulifwa nenyi.`,

`Iya mahasa yuma yeswe?
Wakuhi wa kulifwa nenyi.
Iya mahasa yuma yeswe?
Wakuhi wa kulifwa nenyi.`
    ]
  },

  544: {
    titulo: "Yesu yasemuka",
    estrofes: [
`Yesu yasemuka ku Mbeteleme
Ni lamba ni lamba ni lamba;
Yamuseha kulenya, yamuseha kulenya.
Chipwe yasemuka mu tanga lia ngombe,
Mwe Mwene.`,

`E tufunga ku musenge wa Mbeteleme
Evwile kuwaha, kuwaha;
Mutuwana kuwaha, mutuwana kuwaha,
Chipwe yasemuka mu tanga lia ngombe,
Mwe Mwene.`,

`Akwa mana ejile ku chivumbuko,
Evwile chiseke, chiseke;
Hanenu milambu, hanenu milambu.
Ouro ni mira ni insensu ya vumba
Lipema.`
    ]
  },

  545: {
    titulo: "Lemba ungeji upema",
    estrofes: [
`Lemba ungeji upema mukwetu
Kumwoya nawo Kanyama!
Kusenge yinene, ni milundu ni mambongo
Ni mandumba, yena kanyama!`,

`Ngunakulweze. Ngunevuko.
Yena kanyama. Ngunevuko.
Misenge yinene ni milundu ni mambongo
Ni mandumba yena kanyama!`,

`Katuka he hashi hatwama je saki
Ni mahuza jaho kanyama!
Misenge yinene ni milundu ni mambongo
Ni mandumba yena kanyama!`,

`Satana hanate miheto ni mihwa
Mu majila eswe kanyama!
Misenge yinene ni milundu ni mambongo
Ni mandumba yena kanyama!`
    ]
  },

  546: {
    titulo: "Minda ya pichi yemine",
    estrofes: [
`Minda ya pichi yemine,
Ni kulumbama cheswe,
Hohene, yalinyongena
Ngwenyi, ngunayuku.`,

`Mbunge hwima,
Mungupuzula machila,
Mbunge yami hwima,
Mungupuzula machila
Mungutungilaho jeka.`,

`Hohene yalinyongena,
Ngwenyi, hinayuka,
Mumu nguli ni yuma yinji,
Chamwene ha kuyisa.`
    ]
  },

  547: {
    titulo: "Yesu Kristu tukwimbile",
    estrofes: [
`Yesu Kristu tukwimbile,
Yena Mwene wa ene,
Yena Mukwa mwono weswe,
Wakutwaha chiseke.`,

`Yesu kanatuzange.
Ivwenu chiseke, Ivwenu chiseke,
Yesu yasemukina mu
Chililo cha ngombe,
Yamufuka mu mahina
A anakemba ku mutwe.`,

`Mwene Yesu wamwene lamba
Mumu ha ye shili yetu,
Yamulamba yamufwila mate,
Ku mutwe chinge ni lamba.`,

`Yesu Kristu ola yamuchilivwa
Yalitetela, yakololoka,
A Zambi, Zambi yami,
Kuchi te, wangwehuka?`,

`Wafuliela Mwene Yesu,
Fupa Iye lie Pito;
Akwa shili kumakaafuza
Ngwe yizungu ya tiliku.`
    ]
  },

  548: {
    titulo: "Muze manga",
    estrofes: [
`Muze manga mungumona lamba,
Mungushinginyeka kwiza che.
Haliapwa kumeza nawa.`,

`Kwiza chenyi hichakundama;
Chichi kunenganyana,
Mwene kumangwijila.`,

`Kwali mwe Kasendo mupema,
Kechi kanguhichika.`,

`Yuma yeswe munguhichikayo,
Hanga ngukaule Yesu.`
    ]
  },

  549: {
    titulo: "Zambi yatuma Yona",
    estrofes: [
`Zambi yatuma Yona, Yako
Ku Ninivwe, ukalamwine atu;
Ukakololoke ni liji linene,
Mumu ungulungulu wo unahiana.`,

`Yona yachinyina ku Yope,
Yazanga kukolema.
Kuze ayile yawana wato: (2)
Yafweta ndando yikalu.`,

`Ha kuzauka kalunga-lwiji
Zambi watumineko fuji,
Wato kuwahashile kwenda,
Hi wamba kushimbama.`,

`O atele chela, yasuma Yona;
Ngwenyi, ngumbilenu mu lwiji.
Yamona lamba, yamulia yishi; (2)
Zambi yamuhilwisa.`,

`Zambi kananyingika atu, mutu
Ni mutu ni milimo yenyi,
Chipwe yetu nawa
Twakulinga ngwe Yona.`,

`Chipwe kusuku tuyenu,
Kanda tuhangujola.
Kanda uhangulula lie liji. (2)
Zambi kumakulamba.`,

`Mba Yona yaya ku Ninivwe
Ni kwambujola Liji lia Zambi;
Wakololokele ni liji linene,
Mumu ungulungulu wo unahiana.`,

`Zambi yawahilila nenyi,
Yamufunga ku miaka.
Kanda uhangulula, kanda uhangulula, (2)
Zambi kumakulamba.`
    ]
  },

  550: {
    titulo: "Mwene Yesu kanguzanga",
    estrofes: [
`Mwene Yesu kanguzanga
Hanga ngupanguke;
Ni ngumuwahise kweswe
Kwenda nenyi hamwe.`,

`Musayo! Musayo!
Ngupanguke ngwe musayo,
Musayo! Musayo!
Ngupwe musayo kweswe.`,

`Atu akwo ngwazange
Ngwasolwele vumbi,
Amone kuwaha chami
Kweswe hashi nguli.`,

`Kulemba chami muchipwa
Angutakamise
Kuchina kuvulumuna,
Ngulemese Mwene.`,

`Ngupwe musayo wa Yesu
Chocho mungweseka
Tangwa ha tangwa kunyonga
Mwilu nenyi kupwa.`
    ]
  },

  551: {
    titulo: "Mungwita tachi",
    estrofes: [
`Mungwita tachi kuli Yena,
Ja kukumba kutembesa.
Mungwita, mungwita,
Mungwita tachi kuli Yena,
Ja kukumba kutembesa.`,

`Mwaka au unapalika,
Nambile kutoka,
Haliapwila ha kuchinyonga,
Mungutala kuli Yena.`
    ]
  },

  552: {
    titulo: "Zambi ya mbwika",
    estrofes: [
`Zambi ya mbwika, Samatanga mwilu
Yinatukomwesa yitanga ye!
Yena wakwendesa matongonoshi,
Ni wakuhenyamisa tangwa pe.`,

`Ni woma wunji tunakomoka
Zambi yetu, unene we!
Akwa fufuta tunakomoka
Kunanga cha ulemu we.`,

`Twakwivwa liji lie lia lundunjila
Watuma njaji ni mihenyo ye,
Vula malundumuka munji munji
Malelwa nawa mu tetela pwi.`,

`Ni ha lushiho wakufunga mwono
Wa yuma yeswe mu musenge we.
Ha vumbi wakusokolwesa mafwo,
Yitemo nawa, hashi homu chau.`,

`Chikomokeso chinahiana yeswe
Chize wahanyine Yesu Mwané
Akatufwile, yetu akwa kole
Akatupwise pundu ana je.`
    ]
  },

  553: {
    titulo: "Nguli ni upite wunji",
    estrofes: [
`Nguli ni upite wunji,
We ulamwino wa Zambi;
Mutuliendela hamwe
Kristu ni yami.`,

`Nguli ni mwe Chilamwina,
Wangutambwile kanawa;
Manguyula ni vumbi
Se nguli niwenyi.`
    ]
  },

  554: {
    titulo: "Ha tangwa lia chinyengo",
    estrofes: [
`Ha tangwa lia chinyengo kuchi mungulinga?
Munguhalisa Zambi,
Mungumuchichimieka, ngwami,
Tata kanangukanyamisa,
Kanalingi ni zango.`,

`Ha tangwa lia masoji kuchi mungulinga?
Ha tangwa lia kuyiza, kuchi mungulinga?
Akwetu mangumbila kuchi mungulinga?
Nyi manguhungumiona, kuchi mungulinga?`
    ]
  },

  555: {
    titulo: "Tangwa lipema",
    estrofes: [
`Tangwa lipema Yesu meza.
Tangwa lipema mutuwaha,
Lamba mulihwa ni masoji,
Chinyengo cheswe se chakuhi.`,

`Tangwa lipema Yesu meza.
Tangwa lipema mutuyuka.
Matusanyika matuzuka,
Tangwa lipema Yesu meza.`,

`Akwa luyinda kumawaha,
Akwa kulila kumaseha.
Matwalumuna kulifwa nenyi
Tangwa lipema Yesu meza.`,

`Tangwa lipema ku mahietu,
Chiseke wika, vumbi pundu.
Mutwiza kumona Mwene Yesu
Kunjila nenyi mu malilu.`
    ]
  },

  556: {
    titulo: "Umwe chimwangi",
    estrofes: [
`Umwe chimwangi wayile kusuku
Ngwenyi, Ngufupe upeme wa hashi.`,

`Hiluka, hiluka, kanda ushimbula.
Zambi matambula yena chimwangi.`,

`Mbongo ni yuma wamwangine mwamwa
Ndako ya shili wakawile pundu.`,

`Homa ha ngulu wafupile kulia
Haze wanyongene kuli tato.`,

`Ngwenyi, Mala! Ngunapiasuka chinji,
Chocho milonga yalumbama naye.`,

`Ngwenyi, Nguhiluke kuli akwetu,
Ngukalipwise kapinji ka tata.`,

`Muze tato wamumwene kaneza
Wamutambwile kanawa kanawa.`
    ]
  },

  557: {
    titulo: "Twala ni yena lie jina",
    estrofes: [
`Twala ni yena lie Jina lia Yesu Chilamwina
Mulikakulembejeka ku ye jila kumwoya.`,

`Lie jina lipema, che kuwaha cha mwilu.
Lie jina lipema, che kuwaha cha mwilu.`,

`Jina lino ulimbate hamwe ni yena kama,
Nyi Yesu hiwatambula uli niwenyi pundu.`,

`Jina lino linaleme kutukwasa mu mbunge,
Muze matuchimbunguna kwenako tukakole.`,

`Jina lino twambujole mumu lia Mwanangana,
Hano hashi lifumane, mwilu tukafukame.`
    ]
  },

  558: {
    titulo: "Mwe Mwana Zambi",
    estrofes: [
`Mwe Mwana Zambi, watuzangile
Muze twendele ni kutoka
Iye wejile mukutufupa
Watuwanyine, Aleluya.`,

`Tuli anenyi ana a Zambi
Tuli tumbaji twa Mwene Yesu
Akwetu akweze tumulingilenu
Hano kuwaha, kuwaha mwilu.`,

`Mwe Mwana Zambi watulanjile
Twapwile tupinji kuli Satana
Ku chiyulo cha mukwa milima
Hanatuchiza, Aleluya.`,

`Mwe Mwana Zambi watushikile
Ngwenyi ngwo, Yenu ni kutwala
Sango Lipema kuli atu eswe.
Munguya hamwe, Aleluya.`,

`Mwe Mwana Zambi kumeza kwiza
Mu uhenya wenyi che kuwaha
Makatutwala ndo ku mahienyi
Kuze kutwama, Aleluya.`
    ]
  },

  559: {
    titulo: "Ukazange Mwene Zambi",
    estrofes: [
`Ukazange Mwene Zambi ni mbunge ye yeswe,
Ni mwono we weswe, ni kunyonga che cheswe
Ukazange mwenyembo ngwe wakulizanga,
Liji lino litangu ni linene lia shimbi.`
    ]
  },

  560: {
    titulo: "Zambi watambikile Yoshua",
    estrofes: [
`Zambi watambikile Yoshua,
Tweya kuno, ngukulweze
Chize chatamba kulinga
Hali ana a Izalele.`,

`Zawisa ana a Izalele
Zawisa ana a Izalele
Zawisa ana a Izalele
Musali lia Yorndau.`,

`Kavumbi kami Mose hafwa,
Tweya umusalakane
Kupwa kavumbi ka Yami
Watwale ku Kanana.`,

`Kweswako mwosa yiliato,
Kweswe hinawahisako
Nguli hamwe ni yenu eswe
Yami Zambi ya vumbi.`,

`Chamwenemwene chahiana yeswe,
Kufunga maliji jami;
Ngwe napwile ni Mose
Chocho nguli ni yena.`
    ]
  },

  561: {
    titulo: "Maliji a ku kanwa liami",
    estrofes: [
`Maliji a ku kanwa liami
Ni kupukuna cha mbunge yami
Chikapeme, A Yehova!
Ku meso je.`
    ]
  },

  562: {
    titulo: "Musono tangwa lipema",
    secao: "Mwaso wa umbachiso",
    estrofes: [
`Mwaso wa Umbachiso
Musono tangwa lipema liahiana,
Akwetu kanalimbata;
Se ndako yino vumbi lia Zambi
Twivwenu je shimbi ja Zambi.`,

`Sandungi mapwa kafunga ka ndungi.
Nandungi mapwa chikwashi cha lunga.
Ni sambukila matwama.
Malizanga, malifunga, maliendela ni Zambi.`,

`Sandungi mapwa kafunga ka ndungi.
Maliendela hamwe ni Zambi.
Nandungi mapwa chikwashi cha lunga.`,

`Alama iye sandungi mutangu,
Watwamine ukawenyi.
Ni keke Zambi watangile ndungi,
Akwate usepa ni lunga.`,

`Mwe mwana Zambi Sandungi wa mwilu,
Chikungulwila mambata
Cha atu jenyi apema mu mbunge,
Atwame mu limbo lia Zambi.`,

`Kuli malunga—
Tusenu mbunge kuzanga akwetu
Twafunge ni vumbi ni keke.
Kuli mapwo—
Tusenu mbunge ni zango kuliecha
Tukwase akwetu malunga.`
    ]
  },

  563: {
    titulo: "Chishi kwivwa sonyi",
    estrofes: [
`Chishi kwivwa sonyi, chishi kwivwa sonyi
Ha Sango Lipema, mumu
Kuliapwa je tachi, kuliapwa je tachi
Ja Zambi ha ulamwino,
Kuli mweswe mafuliela.`
    ]
  },

  564: {
    titulo: "Nyi Satana manguzeza",
    estrofes: [
`Nyi Satana manguzeza ngwenyi,
Linga chuma chipi.
Kuchi changutamba kulinga?`,

`Mungujika matwi jami,
Mungutala kuli Zambi,
Mungulemba kuli Iye ngwami,
Mwene angukwase,
Kanda ngulinga che chipi.`,

`Nyi Satana manguzeza ngwenyi,
Hanjika mahuza,
Kuchi changutamba kulinga?`,

`Nyi Satana manguzeza ngwenyi,
Eya mihuko.
Kuchi changutamba kulinga?`,

`Nyi Satana manguzeza ngwenyi,
Soza mukulwana,
Kuchi changutamba kulinga?`,

`Nyi Satana manguzeza ngwenyi,
Nama ku shikola.
Kuchi changutamba kulinga?`,

`Nyi Satana manguzeza ngwenyi,
Hangulula noko.
Kuchi changutamba kulinga?`,

`Nyi Satana manguzeza ngwenyi,
Mbufula mukwenu.
Kuchi changutamba kulinga?`
    ]
  },

  565: {
    titulo: "Tweyenu Tweyenu",
    estrofes: [
`Tweyenu, tweyenu ku shikola yetu.
Ivwenu, ivwenu sango lia kuwaha;
Talenu, talenu, kuli Mwene Yesu
Tambulenu mwono ni ukonekeno.`
    ]
  },

  566: {
    titulo: "Ngunawaha, lino lie nyonga",
    estrofes: [
`Ngunawaha lino lie nyonga,
Mwene Yesu hangupulula,
Ngunawaha lino lie nyonga,
Shili yami hayijimuna.`,

`Se napwile kapinji ka milonga
Ku manyinga a Yesu hangutomesa,
Ngunawaha lino lie nyonga,
Mwene Yesu hangupulula.`
    ]
  },

  567: {
    titulo: "Ha tangwa litangu",
    estrofes: [
`Ha tangwa litangu mwalwa ni ufuku —
Zambi watangile.`,

`Ha tangwa liamuchiali meya ni tetela —
Zambi watangile.`,

`Ha tangwa liamuchitatu mavu ni mihuko —
Zambi watangile.`,

`Ha tangwa liamuchiwana tangwa ni kakweji —
Zambi watangile.`,

`Ha tangwa liamuchitano yishi ni tujila —
Zambi watangile.`,

`Ha tangwa liamuchisambano tushitu ni tututu —
Zambi watangile.`,

`Ha tangwa lize liene mutu wamwenemwene,
Zambi watangile.`,

`Ha tangwa lia kusula, liamuchishimbiali;
Zambi wahwimine.`
    ]
  },

  568: {
    titulo: "Fungenu fungenu",
    estrofes: [
`Fungenu fungenu mbunge jenu
Fungenu fungenu mbunge jenu
Mwene Yesu mamona yize yili mu mbunge
Fungenu, fungenu mbunge jenu.`,

`Fungenu fungenu kanwa lienu
Fungenu fungenu kanwa lienu
Mwene Yesu kumevwa chize yenu munwamba
Fungenu fungenu kanwa lienu.`,

`Fungenu fungenu meso jenu
Fungenu fungenu meso jenu
Mwene Yesu mamona chize munutala
Fungenu fungenu meso jenu.`,

`Fungenu fungenu matwi jenu
Fungenu fungenu matwi jenu
Mwene Yesu kumevwa chize munupanjika
Fungenu fungenu matwi jenu.`,

`Fungenu fungenu moko jenu
Fungenu fungenu moko jenu
Mwene Yesu mamona chize munukwata
Fungenu fungenu moko jenu.`,

`Fungenu fungenu molu jenu
Fungenu fungenu molu jenu
Mwene Yesu mamona kuze munwendela
Fungenu fungenu molu jenu.`
    ]
  },

  569: {
    titulo: "Tunyongenu e maliji",
    estrofes: [
`Tunyongenu e maliji ano yilakenyo ya Yesu
Yesu ngwenyi, Yoze mafuliela ni majikiza,
Iye matela kulilamwina.`,

`Tulikolezenu kulemba kwilu kuli we mwono.
Mbunge jetu jinapinji, chakulinga chakuhi.
Satana yalimeneka yamwangina ye yipi.
Mukwa chimene ni mukwa chingoloshi
Eswe fweto yimuwika.`
    ]
  },

  570: {
    titulo: "Zakeu wapwile",
    estrofes: [
`Zakeu wapwile mutu mwihi
Amulelesele nawa
Wanyinyine ku mutondo
Hanga akamone Yesu.
Ngwenyi, Anguwahise.`,

`Yesu watalile kwilu
Wamumwene ku mutondo
Ngwenyi, Zakeu sunuka
Ungutwale ku mahienu
Unguzeke musono.`,

`Zakeu yasunuka washi
Yamusakwilila nawa
Ngwenyi, Mwene Yesu tweyenu
Nukatwame mu zuwo liami
Upwe Mwanangana wami.`
    ]
  },

  571: {
    titulo: "Nyi walemewa ni shili",
    estrofes: [
`Nyi walemewa ni shili
Nyi unazange kutoka
Nyi unafuliela pundu
Iye kumakukwasa.`,

`Enda nenyi kweswe muopwa
Iye kumakukwasa
Ha chiseke ni ha lamba
Mukapwa sepa lienyi.`,

`Yesu Kristu makukwasa
Ni yilemu ye ya lamba
Nyi unafuliela pundu
Ni kulemba mu mbunge.`,

`Chipwe mbunge muyihonga
Ufuliele Mwene Yesu
Iye hindu makukwasa
Ndo mu uhenya wenyi.`
    ]
  },

  572: {
    titulo: "Tanga tanga Biblia",
    musica: "C. S. S. M. 318",
    estrofes: [
`Tangatanga Bíblia ye,
Lemba nawa, lemba nawa,
Tangatanga matangwa eswe
Mba mutatuka,
Mulikoleza
Mukumba nawa
Tangatanga, lemba nawa,
Mba mutatuka.`
    ]
  },

  573: {
    titulo: "Tweyenu eswe",
    estrofes: [
`Tweyenu eswe tuhalise, hamwe
Tuhalise Mwene wetu Yesu
Twimbe ni sambukila yahiana
Ngwo, Yesu Mwanangana.`,

`Tweyenu twimbe, miaso yipema,
Yesu Mwanangana munene
Tweyenu twambe, twambe eswe ngwo,
Yesu Mwanangana.`,

`Jina lia Yesu linapeme
Linahiana majina eswe.
Mavungu eswe amunyingike
Ngwo, Yesu Mwanangana.`,

`Katukenu ana a Zambi eswe
Tutwale jina lienyi kweswe
Mavungu eswe amunyingike
Ngwo, Yesu Mwanangana.`,

`Mu chihunda cha Zambi Tata
Chipwe lamba kulishimo ka!
Mutukemba ni angelo hamwe
Ngwo, Yesu Mwanangana.`
    ]
  },

  574: {
    titulo: "Kajila ha mutondo",
    estrofes: [
`Kajila ha mutondo kakwimba,
Lutongonoshi mwilu kahenya,
Chitemo chakuhana kanawa,
Ni yami nawa, ni yena nawa,
Halisa.`,

`Tujila ku mitondo kakwimba
Angelo kaholele ndo miaka
Yitemo ya mu chana yinemi
Mba kuchi yena, mba kuchi yami,
Chiminyi.`
    ]
  },

  575: {
    titulo: "Ha tangwa lize Yesu",
    estrofes: [
`Ha tangwa lize Yesu yashika
Ngwenyi lamba kumuliza.
Miaka yingahi, a Mwene,
Miaka yingahi, Miaka yingahi, washika?`,

`Ha tangwa lize Yesu yafwa
Maria yevwa chinyengo.`,

`Ha tangwa lize Yesu yahinduka
Maria yevwa chiseke.`,

`Hwimenu mbunge ana ja yami
Shimbu likepe mungwiza.`
    ]
  },

  576: {
    titulo: "A tumbaji ayile",
    estrofes: [
`A tumbaji ayile
Mu tembele ha ola ya kulemba,
Amuwanyine chilema, waechile mbongo.`,

`Kutushi ni mbongo jimwe,
Chuma tuli nacho mutukwaha
Mu jina lia Yesu Kristu
Wa ku Nazare endako.`,

`Yakatuka, yamana, nikwenda
Yafuliela Jina lia Yesu.`
    ]
  },

  577: {
    titulo: "Daniel waliselele",
    estrofes: [
`Daniel waliselele
Mwe mu mbunge yenyi
Ngwenyi, Kanda ngulichisa
Ni vinyu ni kulia
Mba Yehova yamwaha
Kulongoloka ni mana
Yilota ya Mwanangana
Wayilumbunwine.`,

`Mwanangana yatunga
Kaponya ka oru
Ngwenyi, Chatamba eswe
Akawayilile.
Shandake, Meshake, Abednego
Kasolo kulinga
Kashika yaambila
Mu lutengo wa kahia.`,

`Daniel walembele
Katatu ha tangwa
Chipwe amumbilile
Mu chivwenge cha ndumba
Mba Yehova yamufunga
Ku kanwa lia ndumba
Kashika chimenemene
Watuhukilemo.`
    ]
  },

  578: {
    titulo: "Ha kupapachisa Yesu",
    estrofes: [
`Ha kupapachisa Yesu,
Mwilu mwahanjikile,
Mwivwenu mwanami
Mwenawo nazanga.`,

`Hozana aleluya,
Aleluya amene,
Aleluya amene,
Aleluya amene.`,

`Yoano chipapachisa
Walwezele atu
Mwenawo nambile ngwami.
Kumakeza.`,

`Njimbu ya Yehova
Yili ku mutondo
Yize kuyishi mbuto
Kumayitetamo.`,

`Lwalo wa Yehova
Kali mu moko jenyi
Wakusala seke
Ni wunga wa Zambi.`
    ]
  },

  579: {
    titulo: "Halisenu",
    estrofes: [
`Halisenu Zambi
Yoze wanguhetwile
Wanguhetwile pundu,
Wolwele kwoko lienyi
Ni wanguhetwile
Kashika namuzanga.`
    ]
  },

  580: {
    titulo: "Ha ufuku",
    estrofes: [
`Ha ufuku e tufunga
Yafunga mapanga
Mungelo wa Mwene yeza.
Uhenya zwalala.`,

`Kanda nwivwa woma yamba
Mumu hevwa mwongo
Ngunanunehena sango
Kuwaha cha atu.`,

`Mu chihunda cha Ndawichi
Ku ye ngango yenyi
Chilamwina hasemuka
Chino che chilayi.`,

`Wakuvunga mu mahina
Munukamuwana
Mwe mu chililo cha ngombe
Kumamusolola.`,

`Uhenya kuli mwe Zambi
Uhwimino hashi
Sambukila kuli eswe
Yikanyongonoke.`
    ]
  },

  581: {
    titulo: "Ha uputukilo",
    estrofes: [
`Ha uputukilo Zambi yatanga
Malilu ni hashi wayitangile.
Watangile nawa kalunga-lwiji,
Ni tushitu eswe ni tujila nawa.`,

`Halisenu Zambi akwa mwono eswe.
Yiye mukwa tachi jinji chikolo.
Yiye Tangi yetu watutangile.
Fukamenu ni kumusakwilila.`,

`Watangile mutu ku moko jenyi,
Wendele nenyi ni kuhanjika.
Wamuwahishile hanga apwe mwata
Wa yuma yeswe yize wayitangile.`,

`Zambi ha kutala ku yuma yeswe,
Ngwenyi, Yinawaha chinji chikolo.
Wayimwene yeswe ngwenyi, Yipema.
Kukwapwile nawa nichimwe chipi.`,

`Kwejile Satana, wongele mutu.
Chocho mutu neye wavulumwine.
Mba yamumbila haze lia munda.
Kwenako mba mutu yevwa chinyengo.`,

`Mwene wetu Yesu iye Mwana Zambi,
Wamwene atu mu undungo wa Satana.
Yamwanga manyinga, yatutusula.
Tumuwayilenu ni kumusakwilila.`
    ]
  },

  582: {
    titulo: "Kuze ku chililo",
    estrofes: [
`Kuze ku chililo
Ku Mbeteleme
Yesu keshi muhela
Ha yizungu yapomba
Matongonoshi mwilu
Kanamutemwina
Mba angelo yasoloka
Yamuhetamina.`,

`Yimuna yateta
Yesu yalaula
Yatala kuwaha
Hindu kalilile
Yami nakufwila
Mukwa zango Yesu
Zukwila hali yami
Pangu lie lia mwilu.`,

`Ewa! twama ni yami
Ngunakwichi Mwene
Hanga ngupwe hakamwihi
Nguvwile zango lie.
Ewa! tambula ana
Mu moko jenu
Mbunge jetu jiulieke
Ha mwono wa mwilu.`
    ]
  },

  583: {
    titulo: "Liangila kufupa",
    estrofes: [
`Liangila kufupa wata wa Zambi,
Ni kunyonga che cheswe,
Ni yuma yeswe kumakuwezela,
Alelu, aleluya.`,

`Aleluya, aleluya, aleluya,
Alelu, aleluya.`,

`Mutu keshi kumona mwono ku mbolo
Shina ku Maliji a Mwene,
Akukatuka mu kanwa lia Zambi,
Alelu, aleluya.`,

`Waze malemba ami kunakwaha,
Akufupa, kumawana,
Akufwila kakukuta,
Alelu, aleluya.`
    ]
  },

  584: {
    titulo: "Lizangenu",
    estrofes: [
`Lizangenu hanga numone
Lie pangu liaha muli yenu.
Lizangenu hanga numone
Lie pangu liaha,
Lie pangu liaha muli yenu.`
    ]
  },

  585: {
    titulo: "Mu jina lia Yesu",
    estrofes: [
`Mu jina lia Yesu,
Mu jina lia Yesu,
Tunamika mu shindo,
Aleluya.
Mu jina lia Yesu,
Mu jina lia Yesu,
Satana kumachina.`,

`Iya mamwambujola
Sango lia Mwene Yesu,
Mu jina lia Mwene Yesu
Tunamika mu shindo.`,

`Tuneza kuli Mwene,
Tuneza kuli Mwene,
Ni kulifukula,
Aleluya.
Ku chitwamo cha keke,
Ku chitwamo cha keke,
Kumungulihana.`,

`Spiritu wajila,
Spiritu wajila,
Kumatusongwela,
Aleluya.
Mu jila yipema
Mu jila yipema
Yakwenda mukwa Kristu.`,

`Ku kufwa cha Mwene,
Ku kufwa cha Mwene,
Tunasambe ku shili,
Aleluya.
Ku manyinga jenyi,
Ku manyinga jenyi,
Shili kuyinahu.`
    ]
  },

  586: {
    titulo: "Musandu yena Musandu",
    estrofes: [
`Musandu, yena Musandu,
Zambi yetu Mwanangana.
Mutuzundula mbunge jetu
Kumeso je Mwene.
Twakuzanga. Twakuzanga.`,

`Tata yetu, Tata yetu,
Tuli ana je Tata yetu.
Mutuzundula moko jetu
Kumeso je Mwene.
Twakuzanga. Twakuzanga.`,

`Mwene Yesu, Mwene Yesu,
Kule yetu watuzanga.
Mutuzundula mwaso wetu
Ni kusakwilila.
Mwene wetu. Mwene wetu.`,

`Spiritu, Spiritu,
Sunuka mu mambunge,
Ni kuzeyesa chikolo nyi.
Kuzanga cha yena.
Tunalembe. Tunalembe.`,

`Aleluya, Aleluya,
Mutuzundula mbunge jetu
Kumeso je Mwene.
Aleluya. Aleluya.`
    ]
  },

  587: {
    titulo: "Musono tangwa",
    estrofes: [
`Musono tangwa, musono tangwa,
Lia Zambi yetu, lia Zambi yetu,
Wahililenu, wahililenu,
Muli Yehova, muli Yehova
Musono tangwa lia Zambi yetu,
Wahililenu muli Yehova,
Musono tangwa, musono tangwa
Lia Zambi yetu.`
    ]
  },

  588: {
    titulo: "Mu wata wa Zambi",
    estrofes: [
`Mu wata wa Zambi kunjilamo
Mu wata wa Zambi kunjilamo
Mu wata wa Zambi kunjilamo.
Semukenu chaha.`,

`Chipwe shili jetu jinachili (3)
Kumakatutomesa.`,

`Mwene Yesu kumatutusula (3)
Kutusuka chikolo.`,

`Mwene Yesu kumakeza nawa (3)
Kumejila yetu.`,

`Mwilu mututwama hamwe nenyi (3)
Ku miaka ya mutolo.`
    ]
  },

  589: {
    titulo: "Muze mu chihunda",
    estrofes: [
`Muze mu chihunda cha mwilu,
Ha kuliwana acho kuwaha,
Muze musali lia kufwa,
Mutukalimona cheka.`,

`Kachi yena mukalianga.
Ungushimbwile ndo munguheta,
Ha kumufuliela Mwene Yesu
Mutukalimona cheka.`,

`Ha kulitakana ni asandu
Ha kumwimbila acho kuwaha,
Muze mu chihunda cha Zambi
Shili kuyishimo nawa.`,

`Ha kumulemesa Mwene Yesu
Aleluya, acho kuwaha
Ha kumuwayila ni angelo
Muze mu uhenya wetu.`
    ]
  },

  590: {
    titulo: "Mwene wetu Yesu tukumone",
    estrofes: [
`Mwene wetu Yesu tukumone,
Tunalifukula ku molu je,
Yena wa uhenya, kuwahiana kulema
Mukwa tachi je jeswe, tukumone.`,

`Spiritu Musandu tunalembe,
Sunuka hakachi ka atu je,
Zalisa mu mbunge, ni keke
Ni zango lie,
Utuvwileko keke, tukumone.`,

`Zambi Tata yetu kumutwivwa,
Hanjika ni yetu liji lienu,
Mu mambunge jetu muhuzuluke kama,
Tulinge yitanga ye tupanjike.`
    ]
  },

  591: {
    titulo: "Mwene Yesu kumeza",
    estrofes: [
`Mwene Yesu kumeza nawa,
Wachambile iye mwene,
Ngwenyi, Munguya ni kuhiluka
Ni kunutwala mwilu.`,

`Tangwa lio mutuwahilila
Tangwa lio mutujikijila
Mwene Yesu kumeza nawa
Etu ngwetu, tweya.`,

`Mwene Yesu kumasunuka
Mwilu ni kamunomuno,
Ni liji lia mungelo munene,
Ni chitavwi cha Zambi.`,

`Ni afu amuli Chilamwina
Kumakalianga kuhinduka
Ni yetwe tuchili amwono
Kumakatupindumuna.`,

`Kumakalumuna mujimba,
Mutukalifwa ngwe iye,
Mutufukama kuli iye,
Nyi kumuluka mwene.`,

`Tuli ni kumutwaminyina
Mwene kumeza tangwa lika?
Twamulemesa miaka yeswe
Etu ngwetu, Tweya.`,

`Muze mutukaheta mwilu
Mutukemba mwaso ngwetu,
Mwana-panga kanatela
Kutambula ulemu.`,

`Nyi kisu nyi wata we Mwene
Yitwame ku miaka yeswe.
Ha chitwamo cha wanangana
Ndo miaka yeswe amene.`
    ]
  },

  592: {
    titulo: "Mwene Yesu Mwene wami",
    estrofes: [
`Mwene Yesu, Mwene wami, (4)
Aleluya, aleluya.`,

`Wangufwila, Mwene wami, (4)
Aleluya, aleluya.`,

`Wahinduka, Mwene wami, (4)
Aleluya, aleluya.`,

`Namuzanga, Mwene wami, (4)
Aleluya, aleluya.`,

`Mwe mupema, Mwene wami, (4)
Aleluya, aleluya.`,

`Kumakeza, Mwene wami, (4)
Aleluya, aleluya.`
    ]
  },

  593: {
    titulo: "Nawahilila",
    estrofes: [
`Nawahilila. Mumu yika? Tulweze,
Nawahilila. Utulwezeko,
Nawahilila, Mumu yika? Tulweze.
Hanga tuchivweko.`,

`Kuli chuma. Chuma chika?
Chuma changuwahisa kufuliela,
Mumu Mwene Yesu wafwile
Ni kungulamwina
Ni mwono ali mangwijila.`
    ]
  },

  594: {
    titulo: "Ngutambike",
    estrofes: [
`Ngutambike, ngukukumbulule
Umone yuma yinene yize
Kwanyingikine.
Ngutambike, ngukukumbulule
Umone yuma yinene
Mu shimbi jami.`
    ]
  },

  595: {
    titulo: "Tata tunafukama",
    estrofes: [
`Tata tunafukama
Kumeso jenu tunalembe,
Twakuzanga.`,

`Yesu tunafukama
Kumeso jenu tunalembe,
Twakuzanga.`,

`Kule tunafukama
Kumeso jenu tunalembe,
Twakuzanga.`,

`Chikwashi tunafukama
Kumeso jenu tunalembe,
Twakuzanga.`,

`Zambi yetu atatu
Kumeso jenu tunalembe,
Twakuzanga.`
    ]
  },

  596: {
    titulo: "Tuli swana ja Zambi",
    estrofes: [
`Tuli swana ja Zambi Tata
Mutuswana ni Yesu.
Tuli akwa vungu limwe,
Tulizangenu chikolo.`,

`Tunatomo hatujilika
Ni manyinga a mwanenyi,
Tunasemuka kuli Spiritu
Tuli ana ja Zambi.`,

`Tuli yilio ya mujimba
Tuli akwa kuyuka.
Chihunda chetu cha mwilu
Tuli usoko wa Zambi.`,

`Tuye nenyi mu lamba lieswe
Mutuwana ni keke,
Mutulifwa hamwe ni Yesu
Kumutukawahilila.`,

`Tunafwila kwiza chenyi
Twakutala ku malilu,
Twamutwaminyina Yesu
Tuye nenyi mwilu.`,

`Mutukamwimbila miaso
Ni akwetu anji
Mutuyula ku miaka yeswe
Hamwe nenyi mwilu.`
    ]
  },

  597: {
    titulo: "Tumusakwililenu",
    estrofes: [
`Tumusakwililenu,
Zambi yetu mupema`,

`Zango lienyi linene,
Zango liaha lia miaka.`,

`Yena Zambi wa ndundo
Walingile yuma yeswe.`,

`Wakutulisa nawa
Mahona wakualisa.`,

`Wakutufunga nawa
Ni tachi je jinene.`,

`Wakututetekela
Atu mu majila jo.`,

`Wakutukwasa nawa.
Mu lamba lietu lieswe.`,

`Tumusakwililenu
Zambi yetu mupema.`
    ]
  },

  598: {
    titulo: "Tumwimbilenu",
    estrofes: [
`Tumwimbilenu ni koshi (2)
Iye Mwene wetu munene
Tumulemesenu.`
    ]
  },

  599: {
    titulo: "Tunasakwila Zambi",
    estrofes: [
`Tunasakwila Zambi Tata,
Tunasakwila zango lie.
Njilenu mu yikolo ya Yehova,
Ni kusakwila ni uhaliso.
Musakwililenu, mufumanyisenu,
Zambi yetu iye Mupema.`
    ]
  },

  600: {
    titulo: "Tuneza tutakane",
    estrofes: [
`Tuneza tutakane ni Mwene. (2)
Kuli Yesu mwenawo tunafukama
Tuneza tutakane ni Mwene.`
    ]
  },

  601: {
    titulo: "Tuyenu ku Zaione",
    estrofes: [
`Tuyenu ku Zaione
Mulundu wa Yehova
Chiyulo cha ululi
Chihunda cha Zambi.`,

`Twimbenu aleluya
Aleluya.
Twimbenu Aleluya
Tuwahe ni Mwene.`,

`Kuze atwama Yesu,
Mwene wa ene,
Kuze akuyula
Chihunda cha Zambi.`,

`Maji mu Zaione,
Vinyu mu Zaione,
Wuchi mu Zaione
Chihunda cha Zambi.`
    ]
  },

  602: {
    titulo: "Yehova munene",
    estrofes: [
`Yehova munene ni watela uhaliso,
Mu chihunda cha Zambi,
Mulundu wa kujila chenyi,
Chihela chipema,
Chiseke cha hashi heswe.
Mulundu wa Zaione ha sali lia Norte
Limbo lia Mwanangana
Mulundu wa Zaione ha sali lia Norte
Limbo lia Mwanangana.`
    ]
  },

  603: {
    titulo: "Zambi tunasakwila",
    estrofes: [
`Zambi tunasakwilila
Chize watumine Mwane
Spiritu atusolwele
Uhenya wenyi weswe.`
    ]
  },

  604: {
    titulo: "E manyinga, a Yesu",
    estrofes: [
`E manyinga, a Yesu...
Kakutupemesa ku shili yetu!
E manyinga, a Yesu...
Kakutupemesa ku shili yetu!`
    ]
  },

  605: {
    titulo: "Kuwaha! Kuwaha!",
    estrofes: [
`Kuwaha! Kuwaha!
Mu kwoko lia Yesu.
Kuyuka! kuyuka!
Mumu ha zango lienyi.
Woma wakuhi! Mwongo wakuhi!
Iye kakungufunga.
Kuwaha! Kuwaha!
Mu kwoko lia Yesu.`
    ]
  },

  606: {
    titulo: "Mwene, nguchinyingike",
    musica: "C. S. S. M. 131",
    estrofes: [
`Mwene, nguchinyingike,
Nguchivwe mu mbunge,
Lamba lize walivwile,
Kulamwina yami!`
    ]
  },

  607: {
    titulo: "Shili kuyishi kunuhepwisa",
    musica: "C. S. S. M. 15",
    estrofes: [
`Shili kuyishi kunuhepwisa!
Chilakenyo chipema ni cha uhenya;
Cha Zambi ni cha mbwika,
Kumutuchambujola,
Shili kuyishi kunuhepwisa!`
    ]
  },

  608: {
    titulo: "Watela Mwene Yesu",
    estrofes: [
`Watela Mwene Yesu, (3)
Wafwile.`,

`Lemesenu Mwene,
Sakwilenu Mwene,
Vumbikenu Mwene.
Amene.`,

`Mukwa kututusula (3)
Ku shili.`,

`Hanatukundamisa (3)
Ni Tata.`,

`Hatwaha wanangana (3)
Wa mwilu.`,

`Etu mutukayula (3)
Ni Yesu.`
    ]
  },

  609: {
    titulo: "Yesu kakuhana we mwono",
    estrofes: [
`Yesu kakuhana we mwono chawana,
Yahichika we uhenya,
Yakumba che kufwa.
Mumu ha kufwa chenyi,
Ha kumutayiza,
Kushimbula chakuhi,
Kumanulamwina.`
    ]
  },

  610: {
    titulo: "Yesu Kristu mwe Mwene",
    estrofes: [
`Yesu Kristu mwe Mwene,
Hanahinduka ku kufwa, mwe Mwene.
Makungunwa maliumba, malimi eswe
Matayiza Mwene.`,

`Yesu Kristu mwe Mwene,
Sambukila kanangwehe, mwe Mwene.
Sambukila ya zau ni ya musono
Ndo ku miaka yeswe.`
    ]
  },

  611: {
    titulo: "Yesu Mwene wami!",
    musica: "C. S. S. M. 26",
    estrofes: [
`Yesu Mwene wami
Yesu Mwene wami
Chatamba eswe kunyingika,
Mwe Yesu, Mwene wami.`
    ]
  },

  612: {
    titulo: "Zambi Munene",
    estrofes: [
`Zambi Munene!
Wa tachi, wa ndundo,
Ni chechimwe masa kenu.
Zambi Munene!
Wa tachi, wa ndundo,
Ni chechimwe masa kenu.
Milundu niyenyi,
Yikulo nawa,
Ngiji jeswe nijenyi.
Zambi Munene!
Wa tachi, wa ndundo,
Ni chechimwe masa kenu.`
    ]
  }
};

// ---------- ÍNDICE EM CHOKWE (na ordem do livro) ----------
// Cada linha é [número, "título que aparece no índice"].
const indiceChokwe = [
  {
    titulo: "Kwalula cha Miaso",
    numeros: [
      [346, "Afumane e manyinga"],
      [352, "Ahachile Mwene Yesu"],
      [368, "Ahashi atokele"],
      [426, "Akwetu swilenu"],
      [405, "Amama yaneha"],
      [355, "Ambulwila akwa shili"],
      [430, "Ami chishi kwivwa sonyi"],
      [218, "A Mwene, tunakufupu"],
      [322, "A Mwene, Yena ngwe ngeji"],
      [427, "Angelo anji embile"],
      [422, "A Yesu, Kafunga kami"],
      [230, "A Zambi ya vumbi"],
      [262, "Cha kutuwahisa"],
      [339, "Chamwenemwene"],
      [238, "Che kuwaha nakuchivwa"],
      [431, "Chijikilo nguli nacho"],
      [240, "Chikalakala cha hina"],
      [362, "Chika muchipemesa"],
      [224, "Chilamwina chetu, Vulie!"],
      [280, "Chilamwina kupwa hamwe"],
      [309, "Chilamwina, ngutwale"],
      [300, "Chilamwina, twala kama"],
      [274, "Chinapeme kufuliela"],
      [383, "Chizechene, nguneza te"],
      [272, "E, kangutwala kweswe"],
      [259, "E mukwetu, unamono"],
      [365, "Eswe hanavulumuna"],
      [201, "Eswe twanyingika Yesu"],
      [407, "Ezenu kuli Chilamwina"],
      [432, "Funga umwenemwene"],
      [226, "Ha kunyonga kufwa"],
      [366, "Ha kutala Yesu wafwile"],
      [319, "Ha lie tangwa lia kuwaha"],
      [242, "Halinga chitanga"],
      [204, "Halisenu Yesu"],
      [356, "Hali yetu akwa shili"],
      [379, "Hanamane, lili Sango!"],
      [310, "Hanjika ni yami"],
      [400, "Hashi kenu kuwahisa"],
      [222, "Ha ye mbolo ni vinyu"],
      [433, "Ha yilakenyo ya Zambi"],
      [297, "He hi ni Yena, hindu hehi"],
      [395, "Hitunevu liji, ngwo"],
      [206, "Imba mwaso, mbunge yami"],
      [211, "Imbenu kuli Yehova"],
      [434, "Ivwa liji lia kafunga"],
      [374, "Ivwenu akwetu, Maliji"],
      [416, "Ivwenu akwetu, sango lietu"],
      [342, "Ivwenu mikelenge"],
      [233, "Iya ku Mbeteleme"],
      [245, "Jina lia Yesu lipema"],
      [411, "Kachi kuli Yesu"],
      [312, "Kafunga ka mapanga je"],
      [332, "Kafunga ketu munene"],
      [298, "Kafunga ketu, utusongwele"],
      [294, "Kanda ukaliecha"],
      [331, "Kasengo mupema Yesu"],
      [399, "Kristu Iye Chilamwina"],
      [404, "Kuchili chihunda"],
      [215, "Kuchi, Zambi yetu"],
      [418, "Ku Kavwale! ku mutondo!"],
      [435, "Kukola chami nasela"],
      [270, "Ku kuzanga cha mwe Tata"],
      [382, "Kulila masoji"],
      [357, "Kulili pito liawashi"],
      [221, "Kulita ni Maliji je"],
      [371, "Kuli Yesu hiunayi"],
      [408, "Kuli Yesu, kuli Yesu"],
      [281, "Kumunguya mu jila"],
      [210, "Kumungwimbila"],
      [316, "Kumuwiza, Chilamwina"],
      [363, "Kundamenu!"],
      [266, "Kungunevu Liji lienyi"],
      [394, "Ku shimbi ya uhiso"],
      [325, "Kusuku kanatwama"],
      [391, "Ku vumbi lia Zambi"],
      [327, "Kuwenu ye mbuto"],
      [269, "Kuzanga cha Mwene Yesu"],
      [251, "Kuzanga che chahiana"],
      [412, "Kwali mwe Kasendo ketu"],
      [378, "Kwali Ngeji ku pito"],
      [436, "Kwasala hakepe kufuliela!"],
      [265, "Kweswe hamwe ni Yesu"],
      [213, "Laula mbunge, tala Yesu"],
      [388, "Lie Sango kwambulula"],
      [360, "Lie Sango lia kuhiohia"],
      [414, "Lie Sango nakufwila"],
      [348, "Liji lia kulakenya"],
      [437, "Liji lia tachi, mwaso wami"],
      [393, "Liji lia Yesu nevwile"],
      [289, "Liji lipema wambile Zambi"],
      [387, "Liwe lia miaka yeswe"],
      [353, "Longeshi wahetele"],
      [237, "Malenge jami a shili"],
      [380, "Maliji makukatuka"],
      [438, "Mandumbu tuwayile"],
      [229, "Manyinga a yitapo"],
      [235, "Manyinga a yitapo"],
      [361, "Manyinga kwali alemu"],
      [291, "Maswalale a Yesu"],
      [384, "Mba tangwa lia che"],
      [209, "Mbunga ya atu mwilu"],
      [202, "Mbunge yami, chichimieka"],
      [305, "Mbunge yami, kuyahwima"],
      [258, "Mbunge yami, panjika"],
      [397, "Mbunge yami, yapwile"],
      [303, "Mbunge yitoma ungwehe"],
      [317, "Meso ni meso ni Yesu"],
      [390, "Miaka yinji nalilengele"],
      [248, "Muchima lia mbunge yami"],
      [377, "Mukapwako ku miaka, nyi?"],
      [208, "Mukolo! Mukolo!"],
      [406, "Mu kondo ya Mwe Yesu"],
      [439, "Mukwa kuwahisa heza kuli"],
      [228, "Mukwa yinyengo, Mwene"],
      [440, "Mukwetu, Kristu wafwile"],
      [278, "Mu lamba lieswe namona"],
      [389, "Muli Kristu nawanyine"],
      [386, "Mungukemba Sango lino"],
      [268, "Mungumunehena kuchi?"],
      [256, "Mushi nguli lia mapulwa"],
      [372, "Musono hinwevwa nawa"],
      [282, "Muuli mwalwa muno"],
      [250, "Mu wenyi kwenda"],
      [315, "Muze che chitavwi memba"],
      [273, "Muze lamba kumuliza"],
      [313, "Muze meza Mwene wetu"],
      [402, "Muze meza Mwene Yesu"],
      [295, "Muze mungumanununa"],
      [321, "Muze mwono wa hashi"],
      [358, "Muze Zambi ha shakulu"],
      [428, "Mwanangana wetu heza"],
      [441, "Mwana-panga mulambu"],
      [442, "Mwe Chilamwina kwali"],
      [307, "Mwe Chilamwina"],
      [410, "Mwe Kafunga Yesu"],
      [417, "Mwe Mukwa kungukula"],
      [261, "Mwe mushi lia kulusu"],
      [351, "Mwe Mwana-panga"],
      [239, "Mwene, ngunakuwayila"],
      [330, "Mwene, tulawise"],
      [296, "Mwene, uhanjike"],
      [420, "Mwene, utushike kama"],
      [323, "Mwene uwahise wano"],
      [216, "Mwene wetu, tunejila kuno"],
      [359, "Mwene wetu Yesu"],
      [243, "Mwene Yesu, kuli Yena"],
      [396, "Mwene Yesu mba Iye"],
      [267, "Mwene Yesu, munguliecha"],
      [249, "Mwene Yesu, Vulie! Vulie!"],
      [367, "Mweswe kanatá"],
      [341, "Mweswe mukwa kwivwa"],
      [253, "Mwe Yesu ngunamono"],
      [350, "Mwe Yesu watukulile"],
      [423, "Mwe Zambi twakumulemesa"],
      [338, "Mwe Zambi watuzangile"],
      [205, "Mwe Zambi wa yuma"],
      [247, "Mwe Zambi Yehova"],
      [290, "Nachamanganyine tuhu"],
      [244, "Nafwila Jina lia Yesu"],
      [369, "Ndotolo ku kuno kwali"],
      [392, "Nguli wa Yena"],
      [286, "Ngulweze longeso"],
      [347, "Ngwe mapanga a kutoka"],
      [232, "Ngwetu, e manyinga alemu"],
      [212, "Ni liji lia kusakwila"],
      [223, "Nutalenu atu jenyi"],
      [333, "Nyi yiteli yinaleme naye"],
      [328, "Ola ya kulemba te"],
      [292, "Putuka ni Zambi"],
      [364, "Sango kuli Mwene, mba"],
      [360, "Sango lia kuhiohia"],
      [345, "Sango lipema lia Yesu"],
      [311, "Se nayindama"],
      [264, "Se tunende nenyi"],
      [370, "Shili kuyakukoka lamba"],
      [314, "Shimbu likepekepe linasala"],
      [443, "Shimbu te napupuchile"],
      [336, "Spiritu ni pangu lie"],
      [340, "Tala Ngeji ku pito"],
      [231, "Tunaswila kuno"],
      [217, "Tata yetu twakundama"],
      [304, "Te zala ni pwila"],
      [424, "Tuhalisenu mwe Zambi"],
      [203, "Tuhalisenu Zambi Tata"],
      [413, "Tuli ana akepe"],
      [444, "Tulikolezenu pundu akwetu"],
      [306, "Tumone Yesu"],
      [445, "Tuneza mukwiwuluka"],
      [207, "Tusakwilenu lie Jina"],
      [421, "Tusakwilenu mwe Zambi"],
      [293, "Tutakamenu, akwetu"],
      [283, "Tutwale kama, Yehova"],
      [263, "Tuwahililenu umwe"],
      [225, "Twajingilika fuka"],
      [415, "Tweya kuli Yesu"],
      [381, "Tweyenu haliapwa"],
      [446, "Twimbenu akwetu ni lamba"],
      [429, "Ufuku Usandu"],
      [219, "Ufumane Zambi"],
      [252, "Umwe wa kuhiana eswe"],
      [344, "Ungwambulwile Sango"],
      [271, "Usele ye ola"],
      [334, "Vula muwape wa Zambi"],
      [257, "Vumbi lia kuhiana helu"],
      [385, "Wafupile ni vumbi"],
      [419, "Wafwile! Wafwile!"],
      [398, "Wakonekenene"],
      [288, "Wakuhi Kasendo"],
      [349, "Wangufwilile"],
      [324, "We mutambi kuunahiohio"],
      [227, "We mutwe autuwile"],
      [275, "We ulamwino wahiana"],
      [277, "Yami mungufuliela"],
      [299, "Yehova Kafunga kami"],
      [302, "Ye mbolo ya mwono"],
      [320, "Ye milima muyihwa"],
      [279, "Yena Zambi wa miaka"],
      [447, "Yenu akwetu nwalaluka"],
      [373, "Yenu akwetu, tweyenu"],
      [287, "Yenu ngeji, mba kulihi"],
      [329, "Ye ola yipema yino"],
      [284, "Yesu kakungusongwela"],
      [276, "Yesu kakututambieka"],
      [375, "Yesu kanangongwela"],
      [403, "Yesu kanangufwila"],
      [354, "Yesu, kanda unguhiana"],
      [246, "Yesu, Kasendo kami"],
      [241, "Yesu Kristu wafwile"],
      [285, "Yesu, kukufuliela ngunapale"],
      [301, "Yesu, ku kulusu ye"],
      [318, "Yesu kumeza"],
      [448, "Yesu lie nyonga lia Yena"],
      [236, "Yesu, manyinga a Yena"],
      [260, "Yesu, Mukwa kungukula"],
      [254, "Yesu, ngunakufuliela"],
      [220, "Yesu, twakwiwuluka"],
      [255, "Yesu, unanguzange"],
      [234, "Yesu wapombele"],
      [326, "Yetu kutwakukuwa"],
      [401, "Yetu ngeji hano hashi"],
      [376, "Yinasala, mukwetu"],
      [335, "Zambi apwe hamwe"],
      [337, "Zambi Iye Zango mwene"],
      [449, "Zambi kanatusanyika"],
      [343, "Zambi ku vumbi lienyi"],
      [409, "Zambi, ngupwise kapangu"],
      [214, "Zambi, twakusakwilila"],
      [425, "Zambi yetu, Tata mwilu"],
      [308, "Zango yena, Mwene Yesu"]
    ]
  },
  {
    titulo: "Kwalula cha Coro",
    numeros: [
      [451, "Akwetu, talenu"],
      [541, "A mukwetu, kulihi unayi?"],
      [452, "Atu eswe evwe"],
      [576, "A tumbaji ayile"],
      [453, "Ayihachilile"],
      [529, "Chamwenemwene yetu"],
      [454, "Chatamba kwambujola"],
      [518, "Chatamba kwiza"],
      [455, "Chatutamba kumuzanga"],
      [563, "Chishi kwivwa sonyi"],
      [577, "Daniel waliselele"],
      [604, "E manyinga, a Yesu"],
      [456, "Fuji kulili"],
      [568, "Fungenu fungenu"],
      [578, "Ha kupapachisa Yesu"],
      [579, "Halisenu"],
      [554, "Ha tangwa lia chinyengo"],
      [567, "Ha tangwa litangu"],
      [538, "Ha tangwa lize ashihile"],
      [575, "Ha tangwa lize Yesu"],
      [580, "Ha ufuku"],
      [581, "Ha uputukilo"],
      [457, "Hengula kama"],
      [458, "Hindu chayukile"],
      [459, "Iya matá?"],
      [517, "Ivwenu, akwetu"],
      [460, "Jila ya ku Kavwale"],
      [498, "Jina lienyi lipema"],
      [574, "Kajila ha mutondo"],
      [462, "Kasendo kami — Yesu"],
      [463, "Kaula, kaula"],
      [472, "Ku manyinga a Yesu"],
      [465, "Ku shima lia Yakomba"],
      [605, "Kuwaha! Kuwaha!"],
      [582, "Kuze ku chililo"],
      [545, "Lemba ungeji upema"],
      [583, "Liangila kufupa"],
      [509, "Lie Sango lipema"],
      [466, "Lie zango linene"],
      [584, "Lizangenu"],
      [543, "Mafungafunga ana"],
      [530, "Mahuza, mahuza"],
      [561, "Maliji a ku kanwa liami"],
      [532, "Matangwa amwe kunyima"],
      [469, "Mateu, Marku, Luka"],
      [470, "Mba munguya"],
      [471, "Mba, yenu akwetu"],
      [464, "Mbunge jetu"],
      [546, "Minda ya pichi yemine"],
      [585, "Mu jina lia Yesu"],
      [468, "Mukweze mwe Ndawichi"],
      [528, "Mukweze yahula Yesu"],
      [473, "Muli Mwene tachi"],
      [531, "Mu mbunge mwazala"],
      [551, "Mungwita tachi"],
      [586, "Musandu yena Musandu"],
      [587, "Musono tangwa"],
      [562, "Musono tangwa lipema"],
      [474, "Mutwiza kumumona"],
      [533, "Mu wande wa Ngesemane"],
      [588, "Mu wata wa Zambi"],
      [542, "Muze hikwacha"],
      [548, "Muze manga"],
      [475, "Muze musenge"],
      [589, "Muze mu chihunda"],
      [525, "Mwanangana hakundama"],
      [476, "Mwaso wetu wa kuhalisa"],
      [512, "Mwe Chilamwina"],
      [558, "Mwe Mwana Zambi"],
      [478, "Mwe Mwene Yesu"],
      [606, "Mwene, nguchinyingike"],
      [480, "Mwene nguneza"],
      [481, "Mwene wetu Yesu Iye"],
      [590, "Mwene wetu Yesu tukumone"],
      [482, "Mwene wetu Yesu Kristu"],
      [550, "Mwene Yesu kanguzanga"],
      [484, "Mwene Yesu kumejila"],
      [591, "Mwene Yesu kumeza"],
      [592, "Mwene Yesu Mwene wami"],
      [483, "Mwene Yesu nguneza"],
      [485, "Mwene Yesu yamba ngwenyi"],
      [539, "Mweswe wakwivwavwa"],
      [479, "Mwe Yesu watukulile"],
      [486, "Natusuka! Natusuka!"],
      [487, "Nawaha, nawaha"],
      [593, "Nawahilila"],
      [488, "Nguli ni Chilamwina"],
      [553, "Nguli ni upite wunji"],
      [566, "Ngunawaha, lino lie nyonga"],
      [489, "Ngunazange Yesu"],
      [594, "Ngutambike"],
      [520, "Njilenu, akwetu"],
      [564, "Nyi Satana manguzeza"],
      [571, "Nyi walemewa ni shili"],
      [490, "Nyi Zambi mapwa hamwe"],
      [491, "Pangu lia mwilu"],
      [607, "Shili kuyishi kunuhepwisa"],
      [492, "Shindakenya kweswe"],
      [572, "Tanga tanga Biblia"],
      [521, "Tangwa lia ulamwino"],
      [555, "Tangwa lipema"],
      [595, "Tata tunafukama"],
      [493, "Tatuyenu ku mahietu"],
      [494, "Tuhanjike ni Yesu"],
      [495, "Tulembenu ha chimene"],
      [496, "Tulikenu mwilu"],
      [596, "Tuli swana ja Zambi"],
      [597, "Tumusakwililenu"],
      [598, "Tumwimbilenu"],
      [599, "Tunasakwila Zambi"],
      [600, "Tuneza tutakane"],
      [497, "Tunga ha liwe"],
      [569, "Tunyongenu e maliji"],
      [461, "Tupwe maswalale a Mwene"],
      [536, "Tutale kuli Yesu"],
      [499, "Tuwahililenu akwetu"],
      [601, "Tuyenu ku Zaione"],
      [557, "Twala ni yena lie jina"],
      [573, "Tweyenu eswe"],
      [565, "Tweyenu Tweyenu"],
      [500, "Twononokenu kuli Mwene"],
      [537, "Upite wa hashi"],
      [552, "Unene wa Zambi"],
      [556, "Umwe chimwangi"],
      [559, "Ukazange Mwene Zambi"],
      [501, "Vulie vulie!"],
      [502, "Vumbi lienyi"],
      [503, "Wafwilile yetu eswe"],
      [505, "Wa kuhiana eswe"],
      [504, "Wakuhi kunguyukisa"],
      [506, "Wanguzangile"],
      [507, "Wasupwoka"],
      [608, "Watela Mwene Yesu"],
      [508, "We mwimbo waha"],
      [467, "We upeme wa Yesu"],
      [527, "Yafupafupa mwe mwata"],
      [526, "Yakomba watumine"],
      [519, "Yami Yesu ngunangongwela"],
      [602, "Yehova munene"],
      [609, "Yesu kakuhana we mwono"],
      [547, "Yesu Kristu tukwimbile"],
      [610, "Yesu Kristu mwe Mwene"],
      [510, "Yesu Mwene katwama"],
      [611, "Yesu Mwene wami!"],
      [544, "Yesu yasemuka"],
      [511, "Yesu ye Jila"],
      [477, "Yesu, Yesu, Yesu"],
      [534, "Yoze keshi kwivwa"],
      [570, "Zakeu wapwile"],
      [513, "Zambi hanajimuna"],
      [524, "Zambi kanazange"],
      [514, "Zambi kechi kutwehuka"],
      [516, "Zambi machiyula"],
      [523, "Zambi makufunga"],
      [612, "Zambi Munene"],
      [522, "Zambi tunasakwila"],
      [603, "Zambi tunasakwila"],
      [560, "Zambi watambikile Yoshua"],
      [552, "Zambi ya mbwika"],
      [540, "Zambi yatuma mikeji"],
      [535, "Zambi yatuma Noe"],
      [549, "Zambi yatuma Yona"],
      [515, "Zango ni vumbi"]
    ]
  }
];
