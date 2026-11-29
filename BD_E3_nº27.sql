SET search_path TO tabelase3;

/* 1. Hora de início, hora de fim, nome e género musical do artista de cada concerto do Festival Atlântico no dia 19 de junho de 2025, por ordem de hora de início.*/

SELECT concerto.hora_inicio, concerto.hora_fim, concerto.artista, artista.genero_musical
FROM concerto , artista  
WHERE concerto.festival = 'Festival Atlântico' and concerto.data = '2025/6/19'

ORDER BY concerto.hora_inicio; 

/* 2. Nome dos artistas que atuaram no Festival Atlântico em 2025, mas não em 2026. */

(SELECT concerto.artista
FROM concerto
WHERE concerto.festival = 'Festival Atlântico' and concerto.ano = 2025)
EXCEPT
(SELECT concerto.artista
FROM concerto
WHERE concerto.festival = 'Festival Atlântico' and concerto.ano = 2026);


/* 3. Para cada festival, o género musical com mais concertos, considerando todas as edições, e o respetivo número de concertos. Em caso de empate, devem ser apresentados todos os géneros empatados. */
SELECT c.festival, a.genero_musical, COUNT(*) AS num_concertos
FROM concerto c, artista a
WHERE c.artista = a.nome
GROUP BY c.festival, a.genero_musical
HAVING COUNT(*) >= ALL (SELECT COUNT(*)
                        FROM concerto c2, artista a2
                        WHERE c2.artista = a2.nome AND c2.festival = c.festival
                        GROUP BY a2.genero_musical);

/* 4. Email dos compradores que compraram mais bilhetes para outras pessoas (titular diferente do comprador) do que para si próprios, com o número de bilhetes comprados para outras pessoas.*/ 
SELECT b.comprador, COUNT(*) AS bilhetes_para_outros
FROM bilhete b
WHERE b.titular <> b.comprador
GROUP BY b.comprador
HAVING COUNT(*) > (SELECT COUNT(*)
                   FROM bilhete b2
                   WHERE b2.comprador = b.comprador AND b2.titular = b2.comprador);

/* 5. Nome dos artistas que atuaram em todas as edições do Festival Atlântico.*/ 

SELECT c.artista AS nome
FROM concerto AS c
WHERE c.festival = 'Festival Atlântico'
GROUP BY c.artista
HAVING COUNT(DISTINCT c.ano) = (
    SELECT COUNT(*)
    FROM edicao AS e
    WHERE e.festival = 'Festival Atlântico'
);

/* 6. Para cada dia das edições de 2026, o festival, a data, o número de bilhetes com acesso a esse dia e o número de lugares ainda disponíveis (capacidade da edição menos o número de bilhetes), incluindo os dias sem bilhetes vendidos, por ordem de festival e data. Note que um passe geral dá acesso a todos os dias da sua edição.*/

SELECT d.festival, d.data,
       COUNT(b.id_bilhete) AS bilhetes_com_acesso,
       e.capacidade_max - COUNT(b.id_bilhete) AS lugares_disponiveis
FROM dia AS d
JOIN edicao AS e
    ON e.festival = d.festival AND e.ano = d.ano
LEFT JOIN bilhete AS b
    ON b.festival = d.festival AND b.ano = d.ano
    AND (b.tipo = 'geral' OR (b.tipo = 'diario' AND b.data = d.data))
WHERE e.ano = 2026
GROUP BY d.festival, d.data, e.capacidade_max
ORDER BY d.festival, d.data;

/* 7. Função preco_pago(p_id_bilhete INTEGER) RETURNS NUMERIC, que devolve o preço pago por um bilhete (RIA-6): o preço do passe da edição, se for um passe geral, ou o preço diário do dia, se for um bilhete diário. Se o bilhete não existir, deve ser lançada uma exceção. Usar a função numa consulta que apresente, para cada edição, o festival, o ano, o número de bilhetes vendidos e a receita total. */

CREATE FUNCTION preco_pago(p_id_bilhete INTEGER)
RETURNS NUMERIC
AS $preco_pago$
DECLARE v_tipo VARCHAR(6);
        v_preco NUMERIC(7, 2);
BEGIN 
   SELECT bilhete.tipo INTO v_tipo
   FROM  bilhete
   WHERE bilhete.id_bilhete = p_id_bilhete;

   IF NOT FOUND THEN
      RAISE EXCEPTION 'O bilhete % não existe', p_id_bilhete;
   END IF;

   IF v_tipo = 'geral' THEN
      SELECT edicao.preco_passe INTO v_preco
      FROM bilhete, edicao
      WHERE bilhete.festival = edicao.festival
         AND bilhete.ano = edicao.ano    
         AND Bilhete.id_bilhete = p_id_bilhete;
   ELSE
      SELECT dia.preco_diario INTO v_preco
      FROM bilhete, dia
      WHERE bilhete.festival = dia.festival
         AND bilhete.ano = dia.ano
         AND bilhete.data = dia.data   
         AND Bilhete.id_bilhete = p_id_bilhete;
   END IF;
   RETURN v_preco;
End;
$preco_pago$
LANGUAGE plpgsql;

w

/* 8. Procedimento comprar_bilhete(p_comprador VARCHAR, p_titular VARCHAR, p_festival VARCHAR, p_ano NUMERIC, p_data DATE, p_data_compra DATE, INOUT p_id_bilhete INTEGER DEFAULT NULL), que regista a compra de um bilhete diário para o dia p_data. Antes de inserir o bilhete, o procedimento deve verificar que:
a) A edição existe e o dia pertence a essa edição.
b) A data de compra não é posterior ao dia do bilhete (RIA-5).
c) Há lugar nesse dia, isto é, o número de bilhetes com acesso ao dia (passes gerais da
edição e bilhetes diários desse dia) é inferior à capacidade máxima da edição (RIA-4).
Se alguma condição falhar, deve ser lançada uma exceção com uma mensagem que a identifique; caso contrário, o bilhete é inserido e o seu identificador é devolvido em p_id_bilhete.*/


CREATE  OR REPLACE PROCEDURE comprar_bilhete(
   
   p_comprador VARCHAR, 
   
   p_titular VARCHAR, 
   
   p_festival VARCHAR, 
   
   p_ano NUMERIC, 
   
   p_data DATE, 
   
   p_data_compra DATE, 
   
   INOUT p_id_bilhete INTEGER DEFAULT NULL) 
   AS

   $comprar_bilhete$

   DECLARE 

      v_capacidade INTEGER;
      v_passes INTEGER;
      v_diarios INTEGER;


   BEGIN

      SELECT edicao.capacidade_max
      INTO v_capacidade
      FROM edicao
      JOIN dia ON dia.festival = edicao.festival AND dia.ano = edicao.ano
      WHERE edicao.festival = p_festival
      AND edicao.ano = p_ano 
      AND dia.data = p_data;

            IF NOT FOUND THEN
         RAISE EXCEPTION 'A edição % % não existe ou o dia % não pertence a essa edição',
            p_festival, p_ano, p_data;
      END IF;


      IF p_data_compra > p_data THEN
         RAISE EXCEPTION 'A data de compra (%) é posterior ao dia do bilhete (%)',
            p_data_compra, p_data;
      END IF;





      SELECT COUNT(*)
      INTO v_passes
      FROM bilhete
      WHERE festival = p_festival
      AND ano = p_ano
      AND tipo = 'geral';


      SELECT COUNT(*)
      INTO v_diarios
      FROM bilhete
      WHERE festival = p_festival
      AND ano = p_ano
      AND tipo = 'diario'
      AND data = p_data;



      IF v_passes + v_diarios >= v_capacidade THEN
         RAISE EXCEPTION 'O dia % da edição % % está esgotado (capacidade %)',
         p_data, p_festival, p_ano, v_capacidade;

      END IF;
        INSERT INTO bilhete (comprador, titular, data_compra, tipo, festival, ano, data)
    VALUES (p_comprador, p_titular, p_data_compra, 'diario', p_festival, p_ano, p_data)
    RETURNING id_bilhete INTO p_id_bilhete;

   END 
   $comprar_bilhete$ LANGUAGE plpgsql;



CALL comprar_bilhete('teste@teste.com', 'teste@teste.com',
                     'Jazz na Quinta', 2026, '2026-09-19', '2026-09-10', NULL);

--1416


CALL comprar_bilhete('teste@teste.com', 'teste@teste.com',
                     'Jazz na Quinta', 2026, '2026-09-30', '2026-09-10', NULL);



--A edição Jazz na Quinta 2026 não existe ou o dia 2026-09-30 não pertence a essa edição
--CONTEXT: PL/pgSQL function comprar_bilhete(character varying,character varying,character varying,numeric,date,date,integer) line 21 at RAISE


CALL comprar_bilhete('teste@teste.com', 'teste@teste.com',
                     'Jazz na Quinta', 2026, '2026-09-19', '2026-10-29', NULL);


--A data de compra (2026-10-29) é posterior ao dia do bilhete (2026-09-19)
--CONTEXT: PL/pgSQL function comprar_bilhete(character varying,character varying,character varying,numeric,date,date,integer) line 27 at RAISE
