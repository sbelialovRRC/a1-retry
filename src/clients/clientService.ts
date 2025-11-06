interface Client {
  id: number;
  fullName: string;
  balance: number;
}

const clients: Client[] = [
  { id: 1, fullName: "Mike Johnson", balance: 4600 },
  { id: 2, fullName: "Sarah Williams", balance: 8200 },
  { id: 3, fullName: "John Smith", balance: 10000 },
  { id: 4, fullName: "Mike Anderson", balance: 2100 },
  { id: 5, fullName: "Linda Green", balance: 7400 },
  { id: 6, fullName: "Paul Adams", balance: 3000 }
];


// Return the richest client
export function getRichestClient() {
  // Your code here:

}

// Calculate total wealth of all clients combined
export function getTotalWealth() {
  // Your code here:

}

// Return clients whose full name starts with the given prefix
export function getClientsByNamePrefix(prefix: string) {
  // Your code here:

}