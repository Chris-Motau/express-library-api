export interface Book {
  id: number;
  title: string;
  authorId: number;
}

export let Books: Book[] = [
  { id: 1, title: "My First Book", authorId: 1 }
];
