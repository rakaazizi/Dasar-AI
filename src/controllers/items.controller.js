let items = [
  {
    id: 1,
    name: "Example item",
    description: "This item is stored in memory."
  }
];

let nextId = 2;

export function listItems(req, res) {
  res.json({ data: items });
}

export function getItem(req, res) {
  const item = findItem(req.params.id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  return res.json({ data: item });
}

export function createItem(req, res) {
  const { name, description = "" } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "A string name is required" });
  }

  const item = {
    id: nextId,
    name: name.trim(),
    description: String(description).trim()
  };

  nextId += 1;
  items.push(item);

  return res.status(201).json({ data: item });
}

export function updateItem(req, res) {
  const item = findItem(req.params.id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  const { name, description } = req.body;

  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "Name must be a non-empty string" });
    }

    item.name = name.trim();
  }

  if (description !== undefined) {
    item.description = String(description).trim();
  }

  return res.json({ data: item });
}

export function deleteItem(req, res) {
  const item = findItem(req.params.id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  items = items.filter((existingItem) => existingItem.id !== item.id);

  return res.status(204).send();
}

function findItem(id) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId)) {
    return null;
  }

  return items.find((item) => item.id === numericId) ?? null;
}
