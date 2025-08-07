/*CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DO BANCO DE DADOS*/
const database = 'BD3-Aula';

/*CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DA COLEÇÃO DE ARQUIVOS*/
const collection = 'LIVRARIA';

/* DEFINE O BANCO DE DADOS QUE SERÁ UTILIZADO, CASO NÃO EXISTA, SERÁ CRIADO */
use(database); //Também posso passar em formato de string o nome do banco

//CRIA UMA COLEÇÃO DE DADOS:
db.createCollection(collection);

//"Ok": 1 significa que deu certo 

