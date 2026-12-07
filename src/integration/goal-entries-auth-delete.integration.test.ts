import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";

import { signInAndApproveFixtureSession } from "@/integration/support/auth";
import type { Database } from "@/types/database";

type DbClient = SupabaseClient<Database>;
type TestUser = { client: DbClient; id: string };

const integrationEnabled = process.env.V2_INTEGRATION === "1";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

function isLocalSupabaseUrl(value: string): boolean {
  try {
    return ["localhost", "127.0.0.1", "::1", "[::1]"].includes(new URL(value).hostname);
  } catch {
    return false;
  }
}

function serviceClient(): DbClient {
  return createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function userClient(): DbClient {
  return createClient<Database>(supabaseUrl, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      storageKey: `kemtit-goal-entries-${crypto.randomUUID()}`,
    },
  });
}

async function createApprovedUser(admin: DbClient): Promise<TestUser> {
  const email = `kemtit-goal-entries-${crypto.randomUUID()}@example.test`;
  const password = `Kemtit-${crypto.randomUUID()}-Aa1!`;
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error || !data.user) throw error ?? new Error("goal entry integration user was not created");

  const client = userClient();
  try {
    await signInAndApproveFixtureSession(client, admin, {
      email,
      password,
      userId: data.user.id,
    });
  } catch (signInError) {
    const { error: cleanupError } = await admin.auth.admin.deleteUser(data.user.id);
    if (cleanupError) throw cleanupError;
    throw signInError;
  }

  return { client, id: data.user.id };
}

async function insertGoal(
  client: DbClient,
  userId: string,
  title: string,
  options: { kind?: "execution" | "metric"; parentId?: string } = {},
) {
  const { data, error } = await client
    .from("goals")
    .insert({
      user_id: userId,
      parent_id: options.parentId,
      title,
      period_type: "month",
      period_start: "2030-04-01",
      domain: "finance",
      goal_kind: options.kind ?? "metric",
      target_value: options.kind === "execution" ? null : 100,
    })
    .select("id")
    .single();
  if (error || !data) throw error ?? new Error("goal entry integration goal was not created");
  return data.id;
}

async function insertEntry(client: DbClient, userId: string, goalId: string, amount: number) {
  const { data, error } = await client
    .from("goal_entries")
    .insert({ user_id: userId, goal_id: goalId, entry_date: "2030-04-10", amount })
    .select("id")
    .single();
  if (error || !data) throw error ?? new Error("goal entry integration row was not created");
  return data.id;
}

async function expectCurrentValue(admin: DbClient, goalId: string, value: number) {
  const { data, error } = await admin
    .from("goals")
    .select("current_value")
    .eq("id", goalId)
    .single();
  expect(error).toBeNull();
  expect(data?.current_value).toBe(value);
}

async function cleanupOwnedUser(admin: DbClient, user: TestUser) {
  const { error: entryCleanupError } = await user.client
    .from("goal_entries")
    .delete()
    .eq("user_id", user.id);
  if (entryCleanupError) throw entryCleanupError;

  const { error: goalCleanupError } = await user.client
    .from("goals")
    .delete()
    .eq("user_id", user.id);
  if (goalCleanupError) throw goalCleanupError;

  const { error: userCleanupError } = await admin.auth.admin.deleteUser(user.id);
  if (userCleanupError) throw userCleanupError;
}

async function cleanupOwnedUsers(admin: DbClient, users: TestUser[]) {
  const errors: unknown[] = [];
  for (const user of users) {
    try {
      await cleanupOwnedUser(admin, user);
    } catch (error) {
      errors.push(error);
    }
  }
  if (errors.length > 0) {
    throw new AggregateError(
      errors,
      "One or more goal entry integration fixtures could not be cleaned",
    );
  }
}

describe.skipIf(!integrationEnabled || !isLocalSupabaseUrl(supabaseUrl))(
  "goal entry aggregation and Auth Admin deletion on local Supabase",
  () => {
    it("aggregates INSERT, UPDATE, and DELETE with a zero floor, parent cascade, and owner-only RLS", async () => {
      expect(supabaseUrl).not.toBe("");
      expect(anonKey).not.toBe("");
      expect(serviceRoleKey).not.toBe("");

      const admin = serviceClient();
      let owner: TestUser | null = null;
      let otherOwner: TestUser | null = null;

      try {
        owner = await createApprovedUser(admin);
        otherOwner = await createApprovedUser(admin);

        const ownerGoalId = await insertGoal(
          owner.client,
          owner.id,
          "Goal entry aggregation owner fixture",
        );
        const firstEntryId = await insertEntry(owner.client, owner.id, ownerGoalId, 10);
        const secondEntryId = await insertEntry(owner.client, owner.id, ownerGoalId, 5);
        await expectCurrentValue(admin, ownerGoalId, 15);

        const { error: updateError } = await owner.client
          .from("goal_entries")
          .update({ amount: -15 })
          .eq("id", secondEntryId);
        expect(updateError).toBeNull();
        await expectCurrentValue(admin, ownerGoalId, 0);

        const thirdEntryId = await insertEntry(owner.client, owner.id, ownerGoalId, 3);
        await expectCurrentValue(admin, ownerGoalId, 0);

        const { error: secondUpdateError } = await owner.client
          .from("goal_entries")
          .update({ amount: -10 })
          .eq("id", secondEntryId);
        expect(secondUpdateError).toBeNull();
        await expectCurrentValue(admin, ownerGoalId, 3);

        const { error: deleteError } = await owner.client
          .from("goal_entries")
          .delete()
          .eq("id", thirdEntryId);
        expect(deleteError).toBeNull();
        await expectCurrentValue(admin, ownerGoalId, 0);

        const { error: finalEntryDeleteError } = await owner.client
          .from("goal_entries")
          .delete()
          .eq("id", secondEntryId);
        expect(finalEntryDeleteError).toBeNull();
        await expectCurrentValue(admin, ownerGoalId, 10);

        const otherGoalId = await insertGoal(
          otherOwner.client,
          otherOwner.id,
          "Goal entry aggregation other-owner fixture",
        );
        const otherEntryId = await insertEntry(otherOwner.client, otherOwner.id, otherGoalId, 7);

        const foreignGoalRead = await owner.client.from("goals").select("id").eq("id", otherGoalId);
        expect(foreignGoalRead.error).toBeNull();
        expect(foreignGoalRead.data).toEqual([]);

        const foreignEntryRead = await owner.client
          .from("goal_entries")
          .select("id")
          .eq("id", otherEntryId);
        expect(foreignEntryRead.error).toBeNull();
        expect(foreignEntryRead.data).toEqual([]);

        const foreignEntryUpdate = await owner.client
          .from("goal_entries")
          .update({ amount: 999 })
          .eq("id", otherEntryId)
          .select("id");
        expect(foreignEntryUpdate.error).toBeNull();
        expect(foreignEntryUpdate.data).toEqual([]);

        const foreignEntryDelete = await owner.client
          .from("goal_entries")
          .delete()
          .eq("id", otherEntryId)
          .select("id");
        expect(foreignEntryDelete.error).toBeNull();
        expect(foreignEntryDelete.data).toEqual([]);

        const forgedForeignInsert = await owner.client.from("goal_entries").insert({
          user_id: otherOwner.id,
          goal_id: otherGoalId,
          entry_date: "2030-04-11",
          amount: 4,
        });
        expect(forgedForeignInsert.error).not.toBeNull();

        const anonymousRead = await userClient().from("goal_entries").select("id");
        expect(anonymousRead.error).not.toBeNull();

        await expectCurrentValue(admin, otherGoalId, 7);
        const { data: otherEntryAfterAttempts, error: otherEntryReadError } = await admin
          .from("goal_entries")
          .select("amount")
          .eq("id", otherEntryId)
          .single();
        expect(otherEntryReadError).toBeNull();
        expect(otherEntryAfterAttempts?.amount).toBe(7);

        const parentId = await insertGoal(
          owner.client,
          owner.id,
          "Goal entry parent cascade fixture",
          { kind: "execution" },
        );
        const childId = await insertGoal(
          owner.client,
          owner.id,
          "Goal entry parent cascade metric child",
          { parentId },
        );
        await insertEntry(owner.client, owner.id, childId, 12);
        await insertEntry(owner.client, owner.id, childId, 8);

        const parentDelete = await owner.client
          .from("goals")
          .delete()
          .eq("id", parentId)
          .select("id");
        expect(parentDelete.error).toBeNull();
        expect(parentDelete.data).toEqual([{ id: parentId }]);

        const { data: remainingCascadeGoals, error: remainingGoalsError } = await admin
          .from("goals")
          .select("id")
          .in("id", [parentId, childId]);
        expect(remainingGoalsError).toBeNull();
        expect(remainingCascadeGoals).toEqual([]);

        const { data: remainingCascadeEntries, error: remainingEntriesError } = await admin
          .from("goal_entries")
          .select("id")
          .eq("goal_id", childId);
        expect(remainingEntriesError).toBeNull();
        expect(remainingCascadeEntries).toEqual([]);

        const { data: firstEntryAfterAggregation, error: firstEntryReadError } = await admin
          .from("goal_entries")
          .select("amount")
          .eq("id", firstEntryId)
          .single();
        expect(firstEntryReadError).toBeNull();
        expect(firstEntryAfterAggregation?.amount).toBe(10);
      } finally {
        await cleanupOwnedUsers(
          admin,
          [owner, otherOwner].filter((user): user is TestUser => user !== null),
        );
      }
    });

    it("deletes Auth users with no goal, an empty metric goal, or multiple metric entries", async () => {
      expect(supabaseUrl).not.toBe("");
      expect(anonKey).not.toBe("");
      expect(serviceRoleKey).not.toBe("");

      const admin = serviceClient();
      const users: TestUser[] = [];
      const deletedUserIds = new Set<string>();
      let survivor: TestUser | null = null;

      try {
        const noGoalUser = await createApprovedUser(admin);
        users.push(noGoalUser);

        const emptyGoalUser = await createApprovedUser(admin);
        users.push(emptyGoalUser);
        await insertGoal(
          emptyGoalUser.client,
          emptyGoalUser.id,
          "Empty metric goal deletion fixture",
        );

        const populatedUser = await createApprovedUser(admin);
        users.push(populatedUser);
        const firstGoalId = await insertGoal(
          populatedUser.client,
          populatedUser.id,
          "First populated deletion metric goal",
        );
        const secondGoalId = await insertGoal(
          populatedUser.client,
          populatedUser.id,
          "Second populated deletion metric goal",
        );
        await insertEntry(populatedUser.client, populatedUser.id, firstGoalId, 10);
        await insertEntry(populatedUser.client, populatedUser.id, firstGoalId, 5);
        await insertEntry(populatedUser.client, populatedUser.id, secondGoalId, 8);

        survivor = await createApprovedUser(admin);
        const survivorGoalId = await insertGoal(
          survivor.client,
          survivor.id,
          "Surviving metric goal during Auth deletion",
        );
        const survivorEntryId = await insertEntry(survivor.client, survivor.id, survivorGoalId, 23);

        for (const user of users) {
          const { error } = await admin.auth.admin.deleteUser(user.id);
          if (!error) {
            deletedUserIds.add(user.id);
            const { data: deletedUser, error: readbackError } = await admin.auth.admin.getUserById(
              user.id,
            );
            expect(readbackError).toMatchObject({ status: 404, code: "user_not_found" });
            expect(deletedUser?.user ?? null).toBeNull();
          }
          expect(error).toBeNull();

          const { data: remainingGoals, error: goalsError } = await admin
            .from("goals")
            .select("id")
            .eq("user_id", user.id);
          expect(goalsError).toBeNull();
          expect(remainingGoals).toEqual([]);

          const { data: remainingEntries, error: entriesError } = await admin
            .from("goal_entries")
            .select("id")
            .eq("user_id", user.id);
          expect(entriesError).toBeNull();
          expect(remainingEntries).toEqual([]);

          await expectCurrentValue(admin, survivorGoalId, 23);
          const { data: survivingEntry, error: survivorEntryError } = await admin
            .from("goal_entries")
            .select("amount")
            .eq("id", survivorEntryId)
            .single();
          expect(survivorEntryError).toBeNull();
          expect(survivingEntry?.amount).toBe(23);
        }
      } finally {
        const usersToClean = users.filter((user) => !deletedUserIds.has(user.id));
        if (survivor) usersToClean.push(survivor);
        await cleanupOwnedUsers(admin, usersToClean);
      }
    });
  },
);
