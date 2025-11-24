interface Entity {
  id: string;
}

type Timestamped = {
  createdAt: Date;
  updatedAt: Date;
};

type Model = Entity & Timestamped;

interface User extends Model {
  name: string;
}

const user: User = {
  id: "123",
  name: "Andrii",
  createdAt: new Date(),
  updatedAt: new Date(),
};