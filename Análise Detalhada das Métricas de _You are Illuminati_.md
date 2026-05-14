# Análise Detalhada das Métricas de "You are Illuminati"

Este documento apresenta uma análise aprofundada das métricas e fórmulas de progressão do jogo "You are Illuminati", com o objetivo de fornecer dados quantitativos para o desenvolvimento de um jogo incremental similar. Serão abordados os custos iniciais, tempos de produção, multiplicadores de marcos, e a mecânica de prestígio, incluindo a escala monetária.

## 1. Mecânicas de Produtores: Custos, Lucros e Tempos

Os produtores são a espinha dorsal da geração de "Pessoas" (a moeda principal) no jogo. Cada produtor possui um custo inicial, um lucro base por ciclo e um tempo base para completar um ciclo de produção. A eficiência é medida pelo lucro por segundo (PPS - People Per Second).

### 1.1. Produtores Principais e suas Métricas Base

A tabela a seguir detalha as características iniciais de cada produtor no estágio "Deep Web", que serve como base para os demais estágios do jogo. É importante notar que, em estágios avançados (Dictatorship, Area 51, Banks), os produtores têm nomes idênticos, mas com custos e lucros base significativamente maiores, mantendo a mesma proporção de progressão.

| Produtor              | Custo Base | Lucro Base | Tempo Base (s) | Lucro/Segundo (PPS) |
| :-------------------- | :--------- | :--------- | :------------- | :------------------ |
| Control Companies     | 4          | 1          | 0.6            | 1.67                |
| Fake News             | 60         | 60         | 3              | 20.00               |
| Reptilians            | 720        | 540        | 6              | 90.00               |
| Informant             | 8640       | 4320       | 12             | 360.00              |
| Conspiracy            | 103680     | 51840      | 24             | 2160.00             |
| Pop Artists           | 1244160    | 622080     | 96             | 6480.00             |
| Wars                  | 14929920   | 7464960    | 384            | 19440.00            |
| WiFi                  | 179159040  | 89579520   | 1536           | 58320.00            |
| Puppet Rulers         | 2149908480 | 1074954240 | 6144           | 174960.00           |
| Weather Control       | 25798901760| 12899450880| 30720          | 419904.00           |

### 1.2. Progressão de Custo dos Produtores

O custo para adquirir unidades adicionais de um produtor aumenta exponencialmente. A fórmula geral para o custo de `N` unidades de um produtor é:

`Custo(N) = Custo_Base * (Multiplicador_Custo ^ N)`

Em "You are Illuminati", o `Multiplicador_Custo` para cada unidade adicional é aproximadamente **1.15**. Isso significa que cada nova unidade custa 15% a mais que a anterior. Para calcular o custo total para comprar `X` unidades, a soma de uma série geométrica é utilizada.

### 1.3. Marcos de Quantidade (Milestones) e Multiplicadores

Os produtores oferecem bônus significativos ao atingir certas quantidades (milestones). Esses marcos geralmente ocorrem a cada 25, 50, 100, 200, 300, 400, 500 unidades e assim por diante. Cada marco concede um multiplicador de **x2** para o lucro ou a velocidade de produção do produtor. Esses multiplicadores são cumulativos.

Por exemplo, ao atingir 25 unidades de um produtor, o lucro ou a velocidade dobra. Ao atingir 50 unidades, dobra novamente, resultando em um multiplicador total de x4 (x2 do marco de 25 * x2 do marco de 50).

**Exemplo de Progressão para o Produtor "Control Companies" (Custo Base: 4, Lucro Base: 1, Tempo Base: 0.6s)**

| Quantidade (Qty) | Custo Total Acumulado | Lucro por Ciclo (com bônus) | Tempo (s) | PPS Efetivo (com bônus) |
| :--------------- | :-------------------- | :-------------------------- | :-------- | :---------------------- |
| 1                | 4.00                  | 1                           | 0.6       | 1.67                    |
| 25               | 851.17                | 2                           | 0.6       | 3.33                    |
| 50               | 28870.87              | 4                           | 0.6       | 6.67                    |
| 100              | 31314998.69           | 8                           | 0.6       | 13.33                   |
| 200              | 36773655479855.95     | 16                          | 0.6       | 26.67                   |

*Nota: Para simplificação, o exemplo acima considera que os multiplicadores de marcos afetam o lucro. No jogo, eles podem alternar entre lucro e velocidade (redução do tempo de ciclo).* [1]

## 2. Mecânica de Prestígio (Brainwashing)

O sistema de "Brainwashing" (prestígio) permite que o jogador reinicie seu progresso principal para obter "Lackeys", que são uma forma de moeda de prestígio e fornecem bônus permanentes.

### 2.1. Geração de Lackeys

O número de Lackeys obtidos é diretamente proporcional à "Influência" total (Pessoas) acumulada ao longo da vida do jogo (lifetime earnings). Embora a fórmula exata não seja explicitamente divulgada na wiki, jogos incrementais similares frequentemente utilizam uma fórmula baseada na raiz quadrada dos ganhos totais. Uma aproximação comum, inspirada em jogos como AdVenture Capitalist, é:

`Número de Lackeys = 150 * sqrt(Total_Pessoas_Acumuladas / 10^15)`

Onde `Total_Pessoas_Acumuladas` representa a soma de todas as pessoas já geradas pelo jogador antes do reset.

### 2.2. Bônus dos Lackeys

Cada Lackey concede um bônus percentual aos lucros gerais do jogador. Inicialmente, este bônus é de **+3% por Lackey**. Esse bônus é cumulativo, o que significa que ter 10 Lackeys resultaria em um bônus de 30% nos lucros.

`Bônus_Total = 1 + (Número_de_Lackeys * Bônus_por_Lackey)`

Por exemplo, com 10 Lackeys e um bônus de 3% por Lackey, o multiplicador total seria `1 + (10 * 0.03) = 1.30` (ou seja, 130% do lucro base).

### 2.3. Upgrades de Lackeys

Além do bônus base, os Lackeys podem ser gastos em "Lackey Upgrades" que oferecem melhorias mais específicas, como multiplicadores para produtores individuais, multiplicadores globais para todos os produtores de um estágio, ou aumentos no bônus percentual por Lackey. Por exemplo, um upgrade pode aumentar o bônus por Lackey de 3% para 4% ou 5%. [2]

## 3. Escala de Dinheiro (Sufixos)

"You are Illuminati" emprega uma escala de sufixos para representar grandes números, uma convenção padrão em jogos incrementais. A progressão segue uma combinação de termos latinos e notações alfabéticas, onde cada sufixo representa um multiplicador de 1000 (10^3).

| Sufixo | Nome (Português) | Valor (10^x) | Exemplo (10^x) |
| :----- | :--------------- | :----------- | :------------- |
| K      | Mil              | 10^3         | 1.00 K         |
| M      | Milhão           | 10^6         | 1.00 M         |
| B      | Bilhão           | 10^9         | 1.00 B         |
| T      | Trilhão          | 10^12        | 1.00 T         |
| Qa     | Quadrilhão       | 10^15        | 1.00 Qa        |
| Qi     | Quintilhão       | 10^18        | 1.00 Qi        |
| Sx     | Sextilhão        | 10^21        | 1.00 Sx        |
| Sp     | Septilhão        | 10^24        | 1.00 Sp        |
| Oc     | Octilhão         | 10^27        | 1.00 Oc        |
| No     | Nonilhão         | 10^30        | 1.00 No        |
| Dc     | Decilhão         | 10^33        | 1.00 Dc        |
| Ud     | Undecilhão       | 10^36        | 1.00 Ud        |
| Dd     | Duodecilhões     | 10^39        | 1.00 Dd        |
| Td     | Tredecilhões     | 10^42        | 1.00 Td        |
| Qad    | Quattuordecilhões| 10^45        | 1.00 Qad       |
| Qid    | Quindecilhões    | 10^48        | 1.00 Qid       |
| Sxd    | Sexdecilhões     | 10^51        | 1.00 Sxd       |
| Spd    | Septendecilhões  | 10^54        | 1.00 Spd       |
| Ocd    | Octodecilhões    | 10^57        | 1.00 Ocd       |
| Nod    | Novemdecilhões   | 10^60        | 1.00 Nod       |
| Vg     | Vigintilhões     | 10^63        | 1.00 Vg        |

Após os Vigintilhões, o jogo continua com sufixos alfabéticos de duas letras, como `Uvg`, `Dvg`, `Tvg`, `Qavg`, `Sxvg`, `Spvg`, `Novg`, `Tg`, `Dtg`, `Ttg`, `Qatg`, `Qitg`, `Sxtg`, e assim por diante, seguindo um padrão similar ao sistema de numeração de base 26 para cada grupo de 10^3. [3]

## Referências

[1] We Are Illuminati Wiki. (s.d.). *Producers*. Disponível em: [https://we-are-illuminati.fandom.com/wiki/Producers](https://we-are-illuminati.fandom.com/wiki/Producers)
[2] We Are Illuminati Wiki. (s.d.). *Lackeys*. Disponível em: [https://we-are-illuminati.fandom.com/wiki/Lackeys](https://we-are-illuminati.fandom.com/wiki/Lackeys)
[3] We Are Illuminati Wiki. (s.d.). *List of upgrades*. Disponível em: [https://we-are-illuminati.fandom.com/wiki/List_of_upgrades](https://we-are-illuminati.fandom.com/wiki/List_of_upgrades)
