export interface User {
  uid: string;
  email: string;
  createdAt: Date;
}

export interface List {
  id: string;
  name: string;
}

export interface Symbol {
  id: string;
  name: string;
  order: number;
  price?: string;
}

export interface Section {
  name: string;
  expanded: boolean;
}
