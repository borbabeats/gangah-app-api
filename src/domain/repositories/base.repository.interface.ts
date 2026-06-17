export interface BaseRepository<T> {
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
  save(entity: T): Promise<T>;
  delete(id: string): Promise<void>;
  softDelete?(id: string): Promise<void>;
  exists(id: string): Promise<boolean>;
}
