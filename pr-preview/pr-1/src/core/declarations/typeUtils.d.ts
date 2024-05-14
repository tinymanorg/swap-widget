type ValueOf<T> = T[keyof T];
type ArrayToUnion<T extends readonly any[]> = T[number];

/**
 * Make all properties in T NonNullable
 */
type AllNonNullable<T> = {
  [P in keyof T]-?: NonNullable<T[P]>;
};

/**
 * Adds `null` as a possible value for all
 */
type Nullable<T> = {
  [Key in keyof T]: T[Key] | null;
};

type Only<T, U> = {
  [P in keyof T]: T[P];
} & {
  [P in keyof U]?: never;
};

type Either<T, U> = Only<T, U> | Only<U, T>;
