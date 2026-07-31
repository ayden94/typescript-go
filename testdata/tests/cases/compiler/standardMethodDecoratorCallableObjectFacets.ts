// @target: es2022
// @module: esnext
// @strict: true
// @declaration: true

export type TaggedIntersection = ((value: string) => boolean) & {
  readonly tag: "decorated";
};

export interface TaggedCallableObject {
  (value: Date): "object";
  readonly tag: "object";
}

export interface ConstructibleIndexedCallable {
  (value: string): boolean;
  new (value: number): Date;
  readonly [key: string]: "string" | "number";
  readonly [index: number]: "number";
}

type StringBooleanMethod = (value: string) => boolean;
type DateObjectMethod = (value: Date) => "object";

function taggedIntersectionDecorator<This>(
  value: StringBooleanMethod,
  context: ClassMethodDecoratorContext<This, StringBooleanMethod>,
): TaggedIntersection {
  return Object.assign(
    (input: string): boolean => input.length > 0,
    { tag: "decorated" } as const,
  );
}

function taggedCallableObjectDecorator<This>(
  value: DateObjectMethod,
  context: ClassMethodDecoratorContext<This, DateObjectMethod>,
): TaggedCallableObject {
  return Object.assign(
    (input: Date): "object" => "object",
    { tag: "object" } as const,
  );
}

declare function constructibleIndexedDecorator<This>(
  value: StringBooleanMethod,
  context: ClassMethodDecoratorContext<This, StringBooleanMethod>,
): ConstructibleIndexedCallable;

export class StandardMethodDecoratorCallableObjectFacets {
  @taggedIntersectionDecorator
  intersection(value: string): boolean {
    return value.length > 0;
  }

  @taggedCallableObjectDecorator
  callableObject(value: Date): "object" {
    return "object";
  }

  @constructibleIndexedDecorator
  constructibleIndexed(value: string): boolean {
    return value.length > 0;
  }
}

const instance = new StandardMethodDecoratorCallableObjectFacets();

export const intersectionResult: boolean = instance.intersection("value");
export const intersectionTag: "decorated" = instance.intersection.tag;
export const intersectionCallable = instance.intersection;
export const extractedIntersectionResult: boolean = intersectionCallable("value");
export const extractedIntersectionTag: "decorated" = intersectionCallable.tag;

export const callableObjectResult: "object" = instance.callableObject(new Date());
export const callableObjectTag: "object" = instance.callableObject.tag;
export const callableObjectCallable = instance.callableObject;
export const extractedCallableObjectResult: "object" = callableObjectCallable(new Date());
export const extractedCallableObjectTag: "object" = callableObjectCallable.tag;

export const constructibleIndexedResult: boolean = instance.constructibleIndexed("value");
export const constructibleIndexedCallable: ConstructibleIndexedCallable = instance.constructibleIndexed;
export const extractedConstructibleIndexedResult: boolean = constructibleIndexedCallable("value");
export const constructibleIndexedInstance: Date = new instance.constructibleIndexed(1);
export const extractedConstructibleIndexedInstance: Date = new constructibleIndexedCallable(1);
export const constructibleIndexedStringIndex: "string" | "number" = instance.constructibleIndexed["value"];
export const constructibleIndexedNumberIndex: "number" = instance.constructibleIndexed[1];
