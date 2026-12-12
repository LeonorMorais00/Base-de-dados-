/* global use */
// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
"use strict";
use("bd027");

/*Criar a coleção cartaz com validação de esquema ($jsonSchema), indicando os campos
obrigatórios e os respetivos tipos, e inserir os documentos do cartaz do Festival Atlântico 2026
de acordo com a estrutura definida na Parte A.*/


db.createCollection("cartaz", {
    validator:{
        $jsonSchema: {
            bsonType: "object",
            required: ["festival", "ano", "concertos"],
            properties: {
                festival: {
                    bsonType: "string",
                    description: "Nome do festival (string, obrigatório)"
                },
                ano: {
                    bsonType: "int",
                    minimum: 2000,
                    maximum: 2100,
                    description: "Ano do Festival (int, obrigatório)"
                },
                concertos: {
                    bsonType: "array",
                    minItems: 1,
                    items: {
                        bsonType: "object",
                        required: ["data", "artista_id", "inicio", "fim"],
                        properties: {
                            data: { 
                                bsonType: "string", 
                                pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$",
                                description: "Data do concerto (AAAA-MM-DD, obrigatório)"
                            },
                            artista_id: {
                                 bsonType: "string",
                                 description: "Nome do artista (obrigatório)" 
                            },
                            inicio: { 
                                bsonType: "string", 
                                pattern: "^[0-9]{2}:[0-9]{2}$", 
                                description: "Inicio do concerto (regex pattern, obrigatório)"
                            },
                            fim: { 
                                bsonType: "string", 
                                pattern: "^[0-9]{2}:[0-9]{2}$",
                                description: "Fim do concerto (regex pattern, obrigatório)" 
                            }
                        }

                    },
                    description: "Array de concertos (data, artista, início e fim)"
                }
                
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
})

db.cartaz.insertOne({
    festival: 'Festival Atlântico',
    ano: 2026,
    concertos: [{data: '2026-06-25', 
                 artista_id: 'Tiago Brisa', 
                 inicio: '16:00', 
                 fim: '17:00' },
                {data: '2026-06-25',
                 artista_id: 'Leonor Faria',
                 inicio: '17:30',
                 fim: '18:45'
                },
                {data: '2026-06-25',
                 artista_id: 'Raiz Africana',
                 inicio: '19:15',
                 fim: '20:30'
                },
                {data: '2026-06-25',
                 artista_id: 'Quarteto Azul',
                 inicio: '21:00',
                 fim: '22:30'
                },
                {data: '2026-06-25',
                 artista_id: 'Duarte Mar',
                 inicio: '23:00',
                 fim: '23:59'
                },
                {data: '2026-06-26',
                 artista_id: 'Rita Valadares',
                 inicio: '17:00',
                 fim: '18:15'
                },
                {data: '2026-06-26',
                 artista_id: 'Ferro Velho',
                 inicio: '18:45',
                 fim: '20:00'
                },
                {data: '2026-06-26',
                 artista_id: 'Trovoada',
                 inicio: '20:30',
                 fim: '22:00'
                },
                {data: '2026-06-26',
                 artista_id: 'Bruno Estrela',
                 inicio: '22:30',
                 fim: '23:59'
                },
                {data: '2026-06-27',
                 artista_id: 'MC Ribeira',
                 inicio: '17:00',
                 fim: '18:15'
                },
                {data: '2026-06-27',
                 artista_id: 'Os Satélites',
                 inicio: '18:45',
                 fim: '20:00'
                },
                {data: '2026-06-27',
                 artista_id: 'Kalunga Beat',
                 inicio: '20:30',
                 fim: '22:00'
                },
                {data: '2026-06-27',
                 artista_id: 'Os Faroleiros',
                 inicio: '22:30',
                 fim: '23:59'
                }
    ]
})

db.createCollection("artista", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["id_nome", "genero", "tipo"],
            properties: {
                id_nome: {
                    bsonType: "string",
                    minLength: 3,
                    description: "Nome Completo do artista (string, min 3 caracteres, obrigatório)"
                },
                genero: {
                    bsonType: "string",
                    description: "Género do artista (string, obrigatório)"
                },
                tipo: {
                    bsonType: "string",
                    enum: ["artista", "grupo"],
                    description: "Tipo (valores pré-definidos, obrigatório)"
                }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
})

db.artista.createIndex({id_nome: 1}, {unique: true})

db.artista.insertMany([
    {id_nome:'Tiago Brisa', genero:'indie', tipo:'artista'},
    {id_nome: 'Leonor Faria', genero:'indie', tipo:'artista'},
    {id_nome: 'Raiz Africana', genero:'world', tipo:'grupo'},
    {id_nome: 'Quarteto Azul', genero:'jazz', tipo:'grupo'},
    {id_nome: 'Duarte Mar', genero:'jazz', tipo:'artista'},
    {id_nome: 'Rita Valadares', genero:'fado', tipo:'artista'},
    {id_nome: 'Ferro Velho', genero:'metal', tipo:'grupo'},
    {id_nome: 'Trovoada', genero:'metal', tipo:'grupo'},
    {id_nome: 'Bruno Estrela', genero:'rock', tipo:'artista'},
    {id_nome: 'MC Ribeira', genero:'hip-hop', tipo:'artista'},
    {id_nome: 'Os Satélites', genero:'pop', tipo:'grupo'},
    {id_nome: 'Kalunga Beat', genero:'hip-hop', tipo:'grupo'},
    {id_nome: 'Os Faroleiros', genero:'rock', tipo:'grupo'},
])



/*O comando usado para importar os eventos */
/* mongoimport --uri "mongodb://bd027:AndreBurro@appserver.alunos.di.fc.ul.pt:27017/bd027" --collection eventos --file BD_E4_eventos.json --jsonArray --drop
 */




/* Interrogações*/
/* 1) Cartaz do Festival Atlântico 2026: para cada concerto, a data, o nome do artista, a hora de
início e a hora de fim. */
db.cartaz.aggregate([
    { $match: { festival: "Festival Atlântico", ano: 2026 } },
    { $unwind: "$concertos" },
    { $sort: { "concertos.data": 1, "concertos.inicio": 1 } },
    {
        $project: {
            _id: 0,
            data: "$concertos.data",
            artista: "$concertos.artista_id",
            inicio: "$concertos.inicio",
            fim: "$concertos.fim"
        }
    }
]);

/* 2) Número de concertos de cada género musical no cartaz, por ordem decrescente do número
de concertos. */ 
db.cartaz.aggregate([
    { $match: { festival: "Festival Atlântico", ano: 2026 } },
    { $unwind: "$concertos" },
    {
        $lookup: {
            from: "artista",
            localField: "concertos.artista_id",
            foreignField: "id_nome",
            as: "artista"
        }
    },
    { $unwind: "$artista" },
    { $group: { _id: "$artista.genero", numero_concertos: { $sum: 1 } } },
    { $sort: { numero_concertos: -1, _id: 1 } },
    { $project: { _id: 0, genero: "$_id", numero_concertos: 1 } }
]);

/* 3) A zona Bar Norte passou a chamar-se Bar do Lago. Atualizar todos os eventos dessa zona. */
db.eventos.updateMany(
    { zona: "Bar Norte" },
    { $set: { zona: "Bar do Lago" } }
);

/* 4) Os cinco titulares que mais gastaram em pagamentos nas edições de 2026, com o valor total
e o número de pagamentos, por ordem decrescente do valor total.*/ 
db.eventos.aggregate([
    { $match: { tipo: "pagamento", ano: 2026 } },
    {
        $group: {
            _id: "$titular",
            valor_total: { $sum: "$valor" },
            numero_pagamentos: { $sum: 1 }
        }
    },
    { $sort: { valor_total: -1, _id: 1 } },
    { $limit: 5 },
    { $project: { _id: 0, titular: "$_id", valor_total: 1, numero_pagamentos: 1 } }
]);



