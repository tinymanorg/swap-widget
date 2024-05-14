import {TYPOGRAPHY_COLORS} from "../typography/Typography.constants";

export type BadgeType =
  | "default"
  | Extract<
      ArrayToUnion<typeof TYPOGRAPHY_COLORS>,
      "helper-blue" | "helper-peace" | "helper-danger" | "helper-neutral"
    >;
