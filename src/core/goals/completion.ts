import "server-only";

/** ยังไม่มี backend — ไม่สามารถเปลี่ยนสถานะ goal เป็น completed ได้ */
export async function completeGoalOnce(goalId: string): Promise<boolean> {
  void goalId;
  return false;
}

/** ยังไม่มี backend — ไม่มีข้อมูล goal ให้ประเมิน */
export async function markMetricCompletedIfReached(
  userId: string,
  goalId: string,
): Promise<{ current: number; percent: number; completed: boolean } | null> {
  void userId;
  void goalId;
  return null;
}
