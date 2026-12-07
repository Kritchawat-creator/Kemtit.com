import "server-only";

import type { ItemEntityType, ItemIdentity, ItemLink } from "./schema";

export async function getItemIdentity(
  entityType: ItemEntityType,
  entityId: string,
): Promise<ItemIdentity | null> {
  void entityType;
  void entityId;
  return null;
}

export async function listItemLinks(itemId: string): Promise<{
  outgoing: ItemLink[];
  incoming: ItemLink[];
}> {
  void itemId;
  return { outgoing: [], incoming: [] };
}
