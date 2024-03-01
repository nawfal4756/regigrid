export type ExchangeDialogData = {
  type: ExchangeDialogType;
  data: any;
};

export enum ExchangeDialogType {
  GenerateExchange = 'GENERATE_EXCHANGE',
  Exchange = 'EXCHANGE',
}
