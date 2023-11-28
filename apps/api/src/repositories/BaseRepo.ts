export interface BaseRepo<T> {
  getById(id: string | number): Promise<T>;
  getAll(): Promise<T[]>;
  add(data: any): Promise<T>;
  update(id: string | number, data: any): Promise<T>;
  delete(id: string | number): Promise<T>;
}
