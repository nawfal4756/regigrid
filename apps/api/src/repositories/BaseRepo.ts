export interface BaseRepo<T> {
  getById(id: string | number): Promise<T>;
}
