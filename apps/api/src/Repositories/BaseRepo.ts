export interface BaseRepo {
  getById(id: string | number);
  getByEmail(email: string);
}
