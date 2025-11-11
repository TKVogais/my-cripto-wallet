import { ApiProperty } from '@nestjs/swagger';

export class CurrencyDto {
  @ApiProperty({ example: 'USD', description: 'Código da moeda base' })
  code: string;

  @ApiProperty({ example: 'BRL', description: 'Código da moeda de conversão' })
  codein: string;

  @ApiProperty({ example: 'Dólar Americano/Real Brasileiro', description: 'Nome do par de moedas' })
  name: string;

  @ApiProperty({ example: '5.734', description: 'Valor máximo da cotação no período' })
  high: string;

  @ApiProperty({ example: '5.7279', description: 'Valor mínimo da cotação no período' })
  low: string;

  @ApiProperty({ example: '-0.0054', description: 'Variação do valor da moeda' })
  varBid: string;

  @ApiProperty({ example: '-0.09', description: 'Percentual de variação' })
  pctChange: string;

  @ApiProperty({ example: '5.7276', description: 'Preço de compra (bid)' })
  bid: string;

  @ApiProperty({ example: '5.7282', description: 'Preço de venda (ask)' })
  ask: string;

  @ApiProperty({ example: '1618315045', description: 'Timestamp UNIX da cotação' })
  timestamp: string;

  @ApiProperty({ example: '2021-04-13 08:57:27', description: 'Data de criação do registro' })
  create_date: string;
}
