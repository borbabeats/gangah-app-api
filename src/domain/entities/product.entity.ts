import { BaseEntity } from './base.entity';
import { ProductCategory } from '../value-objects/product-category.enum';
import { Money } from '../value-objects/money.vo';

export class Product extends BaseEntity {
  private _name: string;
  private _description?: string;
  private _category: ProductCategory;
  private _price: Money;
  private _imageUrl: string;
  private _inStock: boolean;

  constructor(
    id: string,
    name: string,
    category: ProductCategory,
    price: Money,
    imageUrl: string,
    description?: string,
    inStock: boolean = true,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date | null,
  ) {
    super(id, createdAt, updatedAt, deletedAt);
    this._name = name;
    this._category = category;
    this._price = price;
    this._imageUrl = imageUrl;
    this._description = description;
    this._inStock = inStock;
    this.validate();
  }

  private validate(): void {
    if (!this._name || this._name.trim().length === 0) {
      throw new Error('Name is required');
    }
    if (!this._imageUrl || this._imageUrl.trim().length === 0) {
      throw new Error('Image URL is required');
    }
  }

  get name(): string {
    return this._name;
  }

  get description(): string | undefined {
    return this._description;
  }

  get category(): ProductCategory {
    return this._category;
  }

  get price(): Money {
    return this._price;
  }

  get imageUrl(): string {
    return this._imageUrl;
  }

  get inStock(): boolean {
    return this._inStock;
  }

  updateDetails(data: {
    name?: string;
    description?: string;
    price?: Money;
    imageUrl?: string;
  }): void {
    if (data.name !== undefined) {
      this._name = data.name;
    }
    if (data.description !== undefined) {
      this._description = data.description;
    }
    if (data.price !== undefined) {
      this._price = data.price;
    }
    if (data.imageUrl !== undefined) {
      this._imageUrl = data.imageUrl;
    }
    this.updatedAt = new Date();
  }

  setInStock(inStock: boolean): void {
    this._inStock = inStock;
    this.updatedAt = new Date();
  }
}
