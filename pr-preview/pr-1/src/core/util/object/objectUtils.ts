function isObject(x: unknown): x is Record<string, any> {
  return typeof x === "object" && Boolean(x) && !Array.isArray(x);
}

function isSameObject(
  obj1: Record<string | number | symbol, any> | null,
  obj2: Record<string | number | symbol, any> | null
): boolean {
  if (obj1 === obj2) {
    return true;
  }

  if (!obj1 || !obj2) {
    return false;
  }

  if (Object.keys(obj1).length !== Object.keys(obj2).length) {
    return false;
  }

  for (const key of Object.keys(obj1)) {
    if (!obj2.hasOwnProperty(key)) {
      return false;
    }

    const value1 = obj1[key];
    const value2 = obj2[key];

    if (typeof value1 === "object" && typeof value2 === "object" && value1 && value2) {
      return isSameObject(value1, value2);
    } else if (value1 !== value2) {
      return false;
    }
  }

  return true;
}

/**
 * Omits provided fields from main object
 * @param obj Target object
 * @param keys Keys to omit from obj
 */
function omitKeys<T extends {[x: string]: any}, K extends keyof T>(obj: T, ...keys: K[]) {
  const newObj: {[x: string]: any} = {};

  Object.keys(obj).forEach((key) => {
    // @ts-ignore 'string' is assignable to the constraint of type 'K', but 'K' could be instantiated with a different subtype of constraint 'string | number | symbol'.
    // couldn't solve this issue
    if (!keys.includes(key)) {
      newObj[key as string] = obj[key];
    }
  });

  return newObj as Omit<T, K>;
}

export {isObject, isSameObject, omitKeys};
