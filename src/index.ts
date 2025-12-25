export const noRestrictSyntax = [
  "WithStatement",
]

export const noDynamicStruct = [
  "BinaryExpression[operator='in']",
  "UnaryExpression[operator='delete']",
  "ObjectExpression > SpreadElement",
]

export const noOop = [
  "FunctionDeclaration",
  "FunctionExpression",
  "ClassDeclaration",
  "ClassExpression",
  "ThisExpression"
]

export const noMutable = [
  "VariableDeclaration[kind='let']",
  "AssignmentExpression",
  "UpdateExpression",
]

export const noRestrictSyntaxTS = [
  "TSInterfaceDeclaration",
  "TSEnumDeclaration",
  "TSAsExpression",
]

interface I {

}