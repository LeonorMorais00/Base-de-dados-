/* global use */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
"use strict";
use("bd027");

/*Criar a coleção cartaz com validação de esquema ($jsonSchema), indicando os campos
obrigatórios e os respetivos tipos, e inserir os documentos do cartaz do Festival Atlântico 2026
de acordo com a estrutura definida na Parte A.*/

db.cartaz.insertOne({
    Festival: 'Festival Atlântico',
    edicao: '2026',
    concertos: [{data: '25/06/2026', 
                 artista_id: 'Tiago Brisa', 
                 inicio: '16:00', 
                 fim: '17:00' },
                {data: '25/06/2026',
                 artista_id: 'Leonor Faria',
                 inicio: '17:30',
                 fim: '18:45'
                },
                {data: '25/06/2026',
                 artista_id: 'Raiz Africana',
                 inicio: '19:15',
                 fim: '20:30'
                },
                {data: '25/06/2026',
                 artista_id: 'Quarteto Azul',
                 inicio: '21:00',
                 fim: '22:30'
                },
                {data: '25/06/2026',
                 artista_id: 'Duarte Mar',
                 inicio: '23:00',
                 fim: '23:59'
                },
                {data: '26/06/2026',
                 artista_id: 'Rita Valadares',
                 inicio: '17:00',
                 fim: '18:15'
                },
                {data: '26/06/2026',
                 artista_id: 'Ferro Velho',
                 inicio: '18:45',
                 fim: '20:00'
                },
                {data: '26/06/2026',
                 artista_id: 'Trovoada',
                 inicio: '20:30',
                 fim: '22:00'
                },
                {data: '26/06/2026',
                 artista_id: 'Bruno Estrela',
                 inicio: '22:30',
                 fim: '23:59'
                },
                {data: '27/06/2026',
                 artista_id: 'MC Ribeira',
                 inicio: '17:00',
                 fim: '18:15'
                },
                {data: '27/06/2026',
                 artista_id: 'Os Satélites',
                 inicio: '18:45',
                 fim: '20:00'
                },
                {data: '27/06/2026',
                 artista_id: 'Kalunga Beat',
                 inicio: '20:30',
                 fim: '22:00'
                },
                {data: '27/06/2026',
                 artista_id: 'Os Faroleiros',
                 inicio: '22:30',
                 fim: '23:59'
                }
    ]
})

db.artista.insertMany([
    {id_nome:'Tiago Brisa', genero:'indie', tipo:'artista'},
    {id_nome: 'Leonor Faria', genero:'indie', tipo:'artista'},
    {id_nome: 'Raiz Africana', genero:'world', tipo:'grupo'},
    {id_nome: 'Quarteto Azul', genero:'', tipo:''},
])


/* Interrogações*/
/* 1) Cartaz do Festival Atlântico 2026: para cada concerto, a data, o nome do artista, a hora de
início e a hora de fim. */

/* 2) Número de concertos de cada género musical no cartaz, por ordem decrescente do número
de concertos. */ 

/* 3) A zona Bar Norte passou a chamar-se Bar do Lago. Atualizar todos os eventos dessa zona. */

/* 4) Os cinco titulares que mais gastaram em pagamentos nas edições de 2026, com o valor total
e o número de pagamentos, por ordem decrescente do valor total.*/ 



