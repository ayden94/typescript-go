currentDirectory::/home/src/workspaces/project
useCaseSensitiveFileNames::true
Input::
//// [/home/src/tslibs/TS/Lib/lib.es2022.full.d.ts] *new* 
/// <reference no-default-lib="true"/>
interface Boolean {}
interface Function {}
interface CallableFunction {}
interface NewableFunction {}
interface IArguments {}
interface Number { toExponential: any; }
interface Object {}
interface RegExp {}
interface String { charAt: any; }
interface Array<T> { length: number; [n: number]: T; }
interface ReadonlyArray<T> {}
interface SymbolConstructor {
    (desc?: string | number): symbol;
    for(name: string): symbol;
    readonly toStringTag: symbol;
}
declare var Symbol: SymbolConstructor;
interface Symbol {
    readonly [Symbol.toStringTag]: string;
}
declare const console: { log(msg: any): void; };
interface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}
//// [/home/src/workspaces/project/decorators.ts] *new* 
import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from "./types.js";

export declare function changingDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementA;

export declare function genericDecorator<This, Value>(
    value: (value: Value) => Value,
    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,
): ImportedGeneric<Value>;
//// [/home/src/workspaces/project/main.ts] *new* 
import { changingDecorator, genericDecorator } from "./decorators.js";

export class IncrementalDecoratorExample {
    @changingDecorator
    method(value: number): number {
        return value;
    }

    @genericDecorator
    generic<Value>(value: Value): Value {
        return value;
    }
}
//// [/home/src/workspaces/project/tsconfig.json] *new* 
{
    "compilerOptions": {
        "target": "es2022",
        "module": "esnext",
        "moduleResolution": "bundler",
        "strict": true,
        "incremental": true,
        "declaration": true,
        "emitDeclarationOnly": true,
        "pretty": false
    },
    "files": ["types.ts", "decorators.ts", "main.ts"]
}
//// [/home/src/workspaces/project/types.ts] *new* 
export type OriginalCallable = (value: number) => number;
export type ReplacementA = (value: string) => "a";
export type ReplacementB = (value: boolean) => "b";
export type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;

tsgo -p tsconfig.json
ExitStatus:: Success
Output::
//// [/home/src/workspaces/project/decorators.d.ts] *new* 
import type { ImportedGeneric, OriginalCallable, ReplacementA } from "./types.js";
export declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA;
export declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;

//// [/home/src/workspaces/project/main.d.ts] *new* 
export declare class IncrementalDecoratorExample {
    method(value: string): "a";
    generic<Value>(values: readonly Value[]): Value | undefined;
}

//// [/home/src/workspaces/project/tsconfig.tsbuildinfo] *new* 
{"version":"FakeTSVersion","root":[[2,4]],"fileNames":["lib.es2022.full.d.ts","./types.ts","./decorators.ts","./main.ts"],"fileInfos":[{"version":"976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}","affectsGlobalScope":true,"impliedNodeFormat":1},{"version":"c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;","signature":"4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n","impliedNodeFormat":1},{"version":"dd1e6f3f16c7739cf0f65dfbd2df0f63-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementA;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;","signature":"66627e4a0c52e1ad16265fd1894975ef-import type { ImportedGeneric, OriginalCallable, ReplacementA } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n","impliedNodeFormat":1},{"version":"1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}","signature":"8226e1e31d461877c0e0a6e189cc5dcc-export declare class IncrementalDecoratorExample {\n    method(value: string): \"a\";\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n","impliedNodeFormat":1}],"fileIdsList":[[2],[3]],"options":{"emitDeclarationOnly":true,"declaration":true,"module":99,"strict":true,"target":9},"referencedMap":[[3,1],[4,2]]}
//// [/home/src/workspaces/project/tsconfig.tsbuildinfo.readable.baseline.txt] *new* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "./types.ts",
        "./decorators.ts",
        "./main.ts"
      ],
      "original": [
        2,
        4
      ]
    }
  ],
  "fileNames": [
    "lib.es2022.full.d.ts",
    "./types.ts",
    "./decorators.ts",
    "./main.ts"
  ],
  "fileInfos": [
    {
      "fileName": "lib.es2022.full.d.ts",
      "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "signature": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "affectsGlobalScope": true,
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
        "affectsGlobalScope": true,
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./types.ts",
      "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
      "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
        "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./decorators.ts",
      "version": "dd1e6f3f16c7739cf0f65dfbd2df0f63-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementA;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
      "signature": "66627e4a0c52e1ad16265fd1894975ef-import type { ImportedGeneric, OriginalCallable, ReplacementA } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "dd1e6f3f16c7739cf0f65dfbd2df0f63-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementA;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
        "signature": "66627e4a0c52e1ad16265fd1894975ef-import type { ImportedGeneric, OriginalCallable, ReplacementA } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./main.ts",
      "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
      "signature": "8226e1e31d461877c0e0a6e189cc5dcc-export declare class IncrementalDecoratorExample {\n    method(value: string): \"a\";\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
        "signature": "8226e1e31d461877c0e0a6e189cc5dcc-export declare class IncrementalDecoratorExample {\n    method(value: string): \"a\";\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
        "impliedNodeFormat": 1
      }
    }
  ],
  "fileIdsList": [
    [
      "./types.ts"
    ],
    [
      "./decorators.ts"
    ]
  ],
  "options": {
    "emitDeclarationOnly": true,
    "declaration": true,
    "module": 99,
    "strict": true,
    "target": 9
  },
  "referencedMap": {
    "./decorators.ts": [
      "./types.ts"
    ],
    "./main.ts": [
      "./decorators.ts"
    ]
  },
  "size": 3338
}
//// [/home/src/workspaces/project/types.d.ts] *new* 
export type OriginalCallable = (value: number) => number;
export type ReplacementA = (value: string) => "a";
export type ReplacementB = (value: boolean) => "b";
export type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;


tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/tslibs/TS/Lib/lib.es2022.full.d.ts
*refresh*    /home/src/workspaces/project/types.ts
*refresh*    /home/src/workspaces/project/decorators.ts
*refresh*    /home/src/workspaces/project/main.ts
Signatures::
(stored at emit) /home/src/workspaces/project/types.ts
(stored at emit) /home/src/workspaces/project/decorators.ts
(stored at emit) /home/src/workspaces/project/main.ts


Edit [0]:: change decorator return to replacement B
//// [/home/src/workspaces/project/decorators.ts] *modified* 
import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from "./types.js";

export declare function changingDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementB;

export declare function genericDecorator<This, Value>(
    value: (value: Value) => Value,
    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,
): ImportedGeneric<Value>;

tsgo -p tsconfig.json
ExitStatus:: Success
Output::
//// [/home/src/workspaces/project/decorators.d.ts] *modified* 
import type { ImportedGeneric, OriginalCallable, ReplacementB } from "./types.js";
export declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementB;
export declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;

//// [/home/src/workspaces/project/main.d.ts] *modified* 
export declare class IncrementalDecoratorExample {
    method(value: boolean): "b";
    generic<Value>(values: readonly Value[]): Value | undefined;
}

//// [/home/src/workspaces/project/tsconfig.tsbuildinfo] *modified* 
{"version":"FakeTSVersion","root":[[2,4]],"fileNames":["lib.es2022.full.d.ts","./types.ts","./decorators.ts","./main.ts"],"fileInfos":[{"version":"976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}","affectsGlobalScope":true,"impliedNodeFormat":1},{"version":"c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;","signature":"4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n","impliedNodeFormat":1},{"version":"07dd8cbbb8a3aab2a5bf4bac2ca9ee93-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementB;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;","signature":"7945efbbf222a7cc27ebe61834b46e1d-import type { ImportedGeneric, OriginalCallable, ReplacementB } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementB;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n","impliedNodeFormat":1},{"version":"1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}","signature":"e9c3eede0b5e5d326f2819327e35ac1c-export declare class IncrementalDecoratorExample {\n    method(value: boolean): \"b\";\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n","impliedNodeFormat":1}],"fileIdsList":[[2],[3]],"options":{"emitDeclarationOnly":true,"declaration":true,"module":99,"strict":true,"target":9},"referencedMap":[[3,1],[4,2]]}
//// [/home/src/workspaces/project/tsconfig.tsbuildinfo.readable.baseline.txt] *modified* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "./types.ts",
        "./decorators.ts",
        "./main.ts"
      ],
      "original": [
        2,
        4
      ]
    }
  ],
  "fileNames": [
    "lib.es2022.full.d.ts",
    "./types.ts",
    "./decorators.ts",
    "./main.ts"
  ],
  "fileInfos": [
    {
      "fileName": "lib.es2022.full.d.ts",
      "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "signature": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "affectsGlobalScope": true,
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
        "affectsGlobalScope": true,
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./types.ts",
      "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
      "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
        "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./decorators.ts",
      "version": "07dd8cbbb8a3aab2a5bf4bac2ca9ee93-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementB;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
      "signature": "7945efbbf222a7cc27ebe61834b46e1d-import type { ImportedGeneric, OriginalCallable, ReplacementB } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementB;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "07dd8cbbb8a3aab2a5bf4bac2ca9ee93-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementB;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
        "signature": "7945efbbf222a7cc27ebe61834b46e1d-import type { ImportedGeneric, OriginalCallable, ReplacementB } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementB;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./main.ts",
      "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
      "signature": "e9c3eede0b5e5d326f2819327e35ac1c-export declare class IncrementalDecoratorExample {\n    method(value: boolean): \"b\";\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
        "signature": "e9c3eede0b5e5d326f2819327e35ac1c-export declare class IncrementalDecoratorExample {\n    method(value: boolean): \"b\";\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
        "impliedNodeFormat": 1
      }
    }
  ],
  "fileIdsList": [
    [
      "./types.ts"
    ],
    [
      "./decorators.ts"
    ]
  ],
  "options": {
    "emitDeclarationOnly": true,
    "declaration": true,
    "module": 99,
    "strict": true,
    "target": 9
  },
  "referencedMap": {
    "./decorators.ts": [
      "./types.ts"
    ],
    "./main.ts": [
      "./decorators.ts"
    ]
  },
  "size": 3339
}

tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/workspaces/project/decorators.ts
*refresh*    /home/src/workspaces/project/main.ts
Signatures::
(computed .d.ts) /home/src/workspaces/project/decorators.ts
(computed .d.ts) /home/src/workspaces/project/main.ts


Edit [1]:: change decorator return to replacement or void
//// [/home/src/workspaces/project/decorators.ts] *modified* 
import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from "./types.js";

export declare function changingDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementA | void;

export declare function genericDecorator<This, Value>(
    value: (value: Value) => Value,
    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,
): ImportedGeneric<Value>;

tsgo -p tsconfig.json
ExitStatus:: Success
Output::
//// [/home/src/workspaces/project/decorators.d.ts] *modified* 
import type { ImportedGeneric, OriginalCallable, ReplacementA } from "./types.js";
export declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA | void;
export declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;

//// [/home/src/workspaces/project/main.d.ts] *modified* 
export declare class IncrementalDecoratorExample {
    method: import("./types.js").ReplacementA | ((value: number) => number);
    generic<Value>(values: readonly Value[]): Value | undefined;
}

//// [/home/src/workspaces/project/tsconfig.tsbuildinfo] *modified* 
{"version":"FakeTSVersion","root":[[2,4]],"fileNames":["lib.es2022.full.d.ts","./types.ts","./decorators.ts","./main.ts"],"fileInfos":[{"version":"976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}","affectsGlobalScope":true,"impliedNodeFormat":1},{"version":"c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;","signature":"4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n","impliedNodeFormat":1},{"version":"21a256657707649afa0fe30413d97ffe-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementA | void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;","signature":"a0891e14efd1f3ccb47f4fb527bb440a-import type { ImportedGeneric, OriginalCallable, ReplacementA } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA | void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n","impliedNodeFormat":1},{"version":"1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}","signature":"05a0a22db80559a58e649fabfef79a3b-export declare class IncrementalDecoratorExample {\n    method: import(\"./types.js\").ReplacementA | ((value: number) => number);\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n","impliedNodeFormat":1}],"fileIdsList":[[2],[3]],"options":{"emitDeclarationOnly":true,"declaration":true,"module":99,"strict":true,"target":9},"referencedMap":[[3,1],[4,2]]}
//// [/home/src/workspaces/project/tsconfig.tsbuildinfo.readable.baseline.txt] *modified* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "./types.ts",
        "./decorators.ts",
        "./main.ts"
      ],
      "original": [
        2,
        4
      ]
    }
  ],
  "fileNames": [
    "lib.es2022.full.d.ts",
    "./types.ts",
    "./decorators.ts",
    "./main.ts"
  ],
  "fileInfos": [
    {
      "fileName": "lib.es2022.full.d.ts",
      "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "signature": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "affectsGlobalScope": true,
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
        "affectsGlobalScope": true,
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./types.ts",
      "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
      "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
        "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./decorators.ts",
      "version": "21a256657707649afa0fe30413d97ffe-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementA | void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
      "signature": "a0891e14efd1f3ccb47f4fb527bb440a-import type { ImportedGeneric, OriginalCallable, ReplacementA } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA | void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "21a256657707649afa0fe30413d97ffe-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): ReplacementA | void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
        "signature": "a0891e14efd1f3ccb47f4fb527bb440a-import type { ImportedGeneric, OriginalCallable, ReplacementA } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementA | void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./main.ts",
      "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
      "signature": "05a0a22db80559a58e649fabfef79a3b-export declare class IncrementalDecoratorExample {\n    method: import(\"./types.js\").ReplacementA | ((value: number) => number);\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
        "signature": "05a0a22db80559a58e649fabfef79a3b-export declare class IncrementalDecoratorExample {\n    method: import(\"./types.js\").ReplacementA | ((value: number) => number);\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
        "impliedNodeFormat": 1
      }
    }
  ],
  "fileIdsList": [
    [
      "./types.ts"
    ],
    [
      "./decorators.ts"
    ]
  ],
  "options": {
    "emitDeclarationOnly": true,
    "declaration": true,
    "module": 99,
    "strict": true,
    "target": 9
  },
  "referencedMap": {
    "./decorators.ts": [
      "./types.ts"
    ],
    "./main.ts": [
      "./decorators.ts"
    ]
  },
  "size": 3397
}

tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/workspaces/project/decorators.ts
*refresh*    /home/src/workspaces/project/main.ts
Signatures::
(computed .d.ts) /home/src/workspaces/project/decorators.ts
(computed .d.ts) /home/src/workspaces/project/main.ts


Edit [2]:: change decorator return to invalid object
//// [/home/src/workspaces/project/decorators.ts] *modified* 
import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from "./types.js";

export declare function changingDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): { readonly invalid: true };

export declare function genericDecorator<This, Value>(
    value: (value: Value) => Value,
    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,
): ImportedGeneric<Value>;

tsgo -p tsconfig.json
ExitStatus:: DiagnosticsPresent_OutputsGenerated
Output::
[96mmain.ts[0m:[93m4[0m:[93m6[0m - [91merror[0m[90m TS1270: [0mDecorator function return type '{ readonly invalid: true; }' is not assignable to type 'void | ((value: number) => number)'.

[7m4[0m     @changingDecorator
[7m [0m [91m     ~~~~~~~~~~~~~~~~~[0m

//// [/home/src/workspaces/project/decorators.d.ts] *modified* 
import type { ImportedGeneric, OriginalCallable } from "./types.js";
export declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): {
    readonly invalid: true;
};
export declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;

//// [/home/src/workspaces/project/main.d.ts] *modified* 
export declare class IncrementalDecoratorExample {
    method(value: number): number;
    generic<Value>(values: readonly Value[]): Value | undefined;
}

//// [/home/src/workspaces/project/tsconfig.tsbuildinfo] *modified* 
{"version":"FakeTSVersion","root":[[2,4]],"fileNames":["lib.es2022.full.d.ts","./types.ts","./decorators.ts","./main.ts"],"fileInfos":[{"version":"976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}","affectsGlobalScope":true,"impliedNodeFormat":1},{"version":"c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;","signature":"4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n","impliedNodeFormat":1},{"version":"dfdeb700bcd64ae5ef55134e2e560df8-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): { readonly invalid: true };\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;","signature":"857e4cd554fe881e476c5a0b74777dd3-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): {\n    readonly invalid: true;\n};\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n","impliedNodeFormat":1},{"version":"1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}","signature":"391d4b6dfff6bb6ae2c154b52bbbd9aa-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n","impliedNodeFormat":1}],"fileIdsList":[[2],[3]],"options":{"emitDeclarationOnly":true,"declaration":true,"module":99,"strict":true,"target":9},"referencedMap":[[3,1],[4,2]],"semanticDiagnosticsPerFile":[[4,[{"pos":120,"end":137,"code":1270,"category":1,"messageKey":"Decorator_function_return_type_0_is_not_assignable_to_type_1_1270","messageArgs":["{ readonly invalid: true; }","void | ((value: number) => number)"]}]]]}
//// [/home/src/workspaces/project/tsconfig.tsbuildinfo.readable.baseline.txt] *modified* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "./types.ts",
        "./decorators.ts",
        "./main.ts"
      ],
      "original": [
        2,
        4
      ]
    }
  ],
  "fileNames": [
    "lib.es2022.full.d.ts",
    "./types.ts",
    "./decorators.ts",
    "./main.ts"
  ],
  "fileInfos": [
    {
      "fileName": "lib.es2022.full.d.ts",
      "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "signature": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "affectsGlobalScope": true,
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
        "affectsGlobalScope": true,
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./types.ts",
      "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
      "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
        "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./decorators.ts",
      "version": "dfdeb700bcd64ae5ef55134e2e560df8-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): { readonly invalid: true };\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
      "signature": "857e4cd554fe881e476c5a0b74777dd3-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): {\n    readonly invalid: true;\n};\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "dfdeb700bcd64ae5ef55134e2e560df8-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): { readonly invalid: true };\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
        "signature": "857e4cd554fe881e476c5a0b74777dd3-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): {\n    readonly invalid: true;\n};\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./main.ts",
      "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
      "signature": "391d4b6dfff6bb6ae2c154b52bbbd9aa-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
        "signature": "391d4b6dfff6bb6ae2c154b52bbbd9aa-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
        "impliedNodeFormat": 1
      }
    }
  ],
  "fileIdsList": [
    [
      "./types.ts"
    ],
    [
      "./decorators.ts"
    ]
  ],
  "options": {
    "emitDeclarationOnly": true,
    "declaration": true,
    "module": 99,
    "strict": true,
    "target": 9
  },
  "referencedMap": {
    "./decorators.ts": [
      "./types.ts"
    ],
    "./main.ts": [
      "./decorators.ts"
    ]
  },
  "semanticDiagnosticsPerFile": [
    [
      "./main.ts",
      [
        {
          "pos": 120,
          "end": 137,
          "code": 1270,
          "category": 1,
          "messageKey": "Decorator_function_return_type_0_is_not_assignable_to_type_1_1270",
          "messageArgs": [
            "{ readonly invalid: true; }",
            "void | ((value: number) => number)"
          ]
        }
      ]
    ]
  ],
  "size": 3608
}

tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/workspaces/project/decorators.ts
*refresh*    /home/src/workspaces/project/main.ts
Signatures::
(computed .d.ts) /home/src/workspaces/project/decorators.ts
(computed .d.ts) /home/src/workspaces/project/main.ts


Edit [3]:: change decorator return to void
//// [/home/src/workspaces/project/decorators.ts] *modified* 
import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from "./types.js";

export declare function changingDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): void;

export declare function genericDecorator<This, Value>(
    value: (value: Value) => Value,
    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,
): ImportedGeneric<Value>;

tsgo -p tsconfig.json
ExitStatus:: Success
Output::
//// [/home/src/workspaces/project/decorators.d.ts] *modified* 
import type { ImportedGeneric, OriginalCallable } from "./types.js";
export declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): void;
export declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;

//// [/home/src/workspaces/project/main.d.ts] *rewrite with same content*
//// [/home/src/workspaces/project/tsconfig.tsbuildinfo] *modified* 
{"version":"FakeTSVersion","root":[[2,4]],"fileNames":["lib.es2022.full.d.ts","./types.ts","./decorators.ts","./main.ts"],"fileInfos":[{"version":"976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}","affectsGlobalScope":true,"impliedNodeFormat":1},{"version":"c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;","signature":"4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n","impliedNodeFormat":1},{"version":"62df67d1c7eaec7fb3617538b0921cd5-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;","signature":"955c0d42e3065c4e48f9302444befa5d-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n","impliedNodeFormat":1},{"version":"1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}","signature":"391d4b6dfff6bb6ae2c154b52bbbd9aa-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n","impliedNodeFormat":1}],"fileIdsList":[[2],[3]],"options":{"emitDeclarationOnly":true,"declaration":true,"module":99,"strict":true,"target":9},"referencedMap":[[3,1],[4,2]]}
//// [/home/src/workspaces/project/tsconfig.tsbuildinfo.readable.baseline.txt] *modified* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "./types.ts",
        "./decorators.ts",
        "./main.ts"
      ],
      "original": [
        2,
        4
      ]
    }
  ],
  "fileNames": [
    "lib.es2022.full.d.ts",
    "./types.ts",
    "./decorators.ts",
    "./main.ts"
  ],
  "fileInfos": [
    {
      "fileName": "lib.es2022.full.d.ts",
      "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "signature": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "affectsGlobalScope": true,
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
        "affectsGlobalScope": true,
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./types.ts",
      "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
      "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "c40ba5d9bf37e27f25c8f03f3b91375a-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;",
        "signature": "4e5e32df779abb6acebbf7dcb939beb2-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (values: readonly Value[]) => Value | undefined;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./decorators.ts",
      "version": "62df67d1c7eaec7fb3617538b0921cd5-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
      "signature": "955c0d42e3065c4e48f9302444befa5d-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "62df67d1c7eaec7fb3617538b0921cd5-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
        "signature": "955c0d42e3065c4e48f9302444befa5d-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./main.ts",
      "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
      "signature": "391d4b6dfff6bb6ae2c154b52bbbd9aa-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
        "signature": "391d4b6dfff6bb6ae2c154b52bbbd9aa-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(values: readonly Value[]): Value | undefined;\n}\n",
        "impliedNodeFormat": 1
      }
    }
  ],
  "fileIdsList": [
    [
      "./types.ts"
    ],
    [
      "./decorators.ts"
    ]
  ],
  "options": {
    "emitDeclarationOnly": true,
    "declaration": true,
    "module": 99,
    "strict": true,
    "target": 9
  },
  "referencedMap": {
    "./decorators.ts": [
      "./types.ts"
    ],
    "./main.ts": [
      "./decorators.ts"
    ]
  },
  "size": 3309
}

tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/workspaces/project/decorators.ts
*refresh*    /home/src/workspaces/project/main.ts
Signatures::
(computed .d.ts) /home/src/workspaces/project/decorators.ts
(computed .d.ts) /home/src/workspaces/project/main.ts


Edit [4]:: change imported generic alias
//// [/home/src/workspaces/project/types.ts] *modified* 
export type OriginalCallable = (value: number) => number;
export type ReplacementA = (value: string) => "a";
export type ReplacementB = (value: boolean) => "b";
export type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];

tsgo -p tsconfig.json
ExitStatus:: Success
Output::
//// [/home/src/workspaces/project/decorators.d.ts] *rewrite with same content*
//// [/home/src/workspaces/project/main.d.ts] *modified* 
export declare class IncrementalDecoratorExample {
    method(value: number): number;
    generic<Value>(value: Value, count: number): readonly Value[];
}

//// [/home/src/workspaces/project/tsconfig.tsbuildinfo] *modified* 
{"version":"FakeTSVersion","root":[[2,4]],"fileNames":["lib.es2022.full.d.ts","./types.ts","./decorators.ts","./main.ts"],"fileInfos":[{"version":"976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}","affectsGlobalScope":true,"impliedNodeFormat":1},{"version":"bd0a24eb721a99e61504663a52ce7b7e-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];","signature":"84245d85c92f6a5fa702da0e42ed49cc-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];\n","impliedNodeFormat":1},{"version":"62df67d1c7eaec7fb3617538b0921cd5-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;","signature":"955c0d42e3065c4e48f9302444befa5d-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n","impliedNodeFormat":1},{"version":"1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}","signature":"df5f3b1e8a7bfd3364142ac82f0c1eae-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(value: Value, count: number): readonly Value[];\n}\n","impliedNodeFormat":1}],"fileIdsList":[[2],[3]],"options":{"emitDeclarationOnly":true,"declaration":true,"module":99,"strict":true,"target":9},"referencedMap":[[3,1],[4,2]]}
//// [/home/src/workspaces/project/tsconfig.tsbuildinfo.readable.baseline.txt] *modified* 
{
  "version": "FakeTSVersion",
  "root": [
    {
      "files": [
        "./types.ts",
        "./decorators.ts",
        "./main.ts"
      ],
      "original": [
        2,
        4
      ]
    }
  ],
  "fileNames": [
    "lib.es2022.full.d.ts",
    "./types.ts",
    "./decorators.ts",
    "./main.ts"
  ],
  "fileInfos": [
    {
      "fileName": "lib.es2022.full.d.ts",
      "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "signature": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
      "affectsGlobalScope": true,
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "976ef789bef1ae6bc5bf65e534d81396-/// <reference no-default-lib=\"true\"/>\ninterface Boolean {}\ninterface Function {}\ninterface CallableFunction {}\ninterface NewableFunction {}\ninterface IArguments {}\ninterface Number { toExponential: any; }\ninterface Object {}\ninterface RegExp {}\ninterface String { charAt: any; }\ninterface Array<T> { length: number; [n: number]: T; }\ninterface ReadonlyArray<T> {}\ninterface SymbolConstructor {\n    (desc?: string | number): symbol;\n    for(name: string): symbol;\n    readonly toStringTag: symbol;\n}\ndeclare var Symbol: SymbolConstructor;\ninterface Symbol {\n    readonly [Symbol.toStringTag]: string;\n}\ndeclare const console: { log(msg: any): void; };\ninterface ClassMethodDecoratorContext<This = unknown, Value = unknown> {}",
        "affectsGlobalScope": true,
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./types.ts",
      "version": "bd0a24eb721a99e61504663a52ce7b7e-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];",
      "signature": "84245d85c92f6a5fa702da0e42ed49cc-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "bd0a24eb721a99e61504663a52ce7b7e-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];",
        "signature": "84245d85c92f6a5fa702da0e42ed49cc-export type OriginalCallable = (value: number) => number;\nexport type ReplacementA = (value: string) => \"a\";\nexport type ReplacementB = (value: boolean) => \"b\";\nexport type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./decorators.ts",
      "version": "62df67d1c7eaec7fb3617538b0921cd5-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
      "signature": "955c0d42e3065c4e48f9302444befa5d-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "62df67d1c7eaec7fb3617538b0921cd5-import type { ImportedGeneric, OriginalCallable, ReplacementA, ReplacementB } from \"./types.js\";\n\nexport declare function changingDecorator<This>(\n    value: OriginalCallable,\n    context: ClassMethodDecoratorContext<This, OriginalCallable>,\n): void;\n\nexport declare function genericDecorator<This, Value>(\n    value: (value: Value) => Value,\n    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,\n): ImportedGeneric<Value>;",
        "signature": "955c0d42e3065c4e48f9302444befa5d-import type { ImportedGeneric, OriginalCallable } from \"./types.js\";\nexport declare function changingDecorator<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): void;\nexport declare function genericDecorator<This, Value>(value: (value: Value) => Value, context: ClassMethodDecoratorContext<This, (value: Value) => Value>): ImportedGeneric<Value>;\n",
        "impliedNodeFormat": 1
      }
    },
    {
      "fileName": "./main.ts",
      "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
      "signature": "df5f3b1e8a7bfd3364142ac82f0c1eae-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(value: Value, count: number): readonly Value[];\n}\n",
      "impliedNodeFormat": "CommonJS",
      "original": {
        "version": "1dd59109798d8080202e8242028c376f-import { changingDecorator, genericDecorator } from \"./decorators.js\";\n\nexport class IncrementalDecoratorExample {\n    @changingDecorator\n    method(value: number): number {\n        return value;\n    }\n\n    @genericDecorator\n    generic<Value>(value: Value): Value {\n        return value;\n    }\n}",
        "signature": "df5f3b1e8a7bfd3364142ac82f0c1eae-export declare class IncrementalDecoratorExample {\n    method(value: number): number;\n    generic<Value>(value: Value, count: number): readonly Value[];\n}\n",
        "impliedNodeFormat": 1
      }
    }
  ],
  "fileIdsList": [
    [
      "./types.ts"
    ],
    [
      "./decorators.ts"
    ]
  ],
  "options": {
    "emitDeclarationOnly": true,
    "declaration": true,
    "module": 99,
    "strict": true,
    "target": 9
  },
  "referencedMap": {
    "./decorators.ts": [
      "./types.ts"
    ],
    "./main.ts": [
      "./decorators.ts"
    ]
  },
  "size": 3315
}
//// [/home/src/workspaces/project/types.d.ts] *modified* 
export type OriginalCallable = (value: number) => number;
export type ReplacementA = (value: string) => "a";
export type ReplacementB = (value: boolean) => "b";
export type ImportedGeneric<Value> = (value: Value, count: number) => readonly Value[];


tsconfig.json::
SemanticDiagnostics::
*refresh*    /home/src/workspaces/project/types.ts
*refresh*    /home/src/workspaces/project/decorators.ts
*refresh*    /home/src/workspaces/project/main.ts
Signatures::
(computed .d.ts) /home/src/workspaces/project/types.ts
(computed .d.ts) /home/src/workspaces/project/decorators.ts
(stored at emit) /home/src/workspaces/project/main.ts
