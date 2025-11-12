
export enum Role {
  OWNER = 'OWNER',
  STAFF = 'STAFF',
}

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
}

export interface BillItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: BillItem[];
  total: number;
  createdAt: Date;
}
