import "server-only";

export async function listStarterSuggestionDecisions(): Promise<
  {
    suggestion_id: string;
    status: string;
    accepted_entity_type: string | null;
    accepted_entity_id: string | null;
    custom_title: string | null;
  }[]
> {
  return [];
}
