# Types — what the type system should be made to prove

- [ ] **P0** Props typed explicitly and exported — `export type ButtonProps` — with no `any`.
- [ ] **P1** Types are **derived rather than duplicated**: `z.infer`, the API's generated types,
      `Pick` and `Omit`. A hand-copied shape is a shape that drifts.
- [ ] **P1** Generics where the component handles arbitrary data — `<Select<T>>`, `<Table<Row>>` —
      instead of `unknown` plus a cast. This is the item that separates a design system from a
      folder of components, and nothing suggests it to an agent.
- [ ] **P1** A type that makes an impossible state unrepresentable beats a flag and a comment
      promising when it is set.
- [ ] **P2** Exhaustive `switch` on a union, with `satisfies never` in the `default`, so adding a
      variant becomes a compile error rather than a silent fallthrough.

## Enforced by the linter

`strict`, no unjustified `as`, no non-null `!` outside a proven case, no `@ts-ignore` — all
mechanical, all in the linter configuration rather than here. `@ts-expect-error` with a comment
is the one sanctioned escape, because it expires on its own when the error goes away.

## Anti-patterns

- `as unknown as`, which is two casts pretending to be careful.
- A boolean where a union belongs.
- A generated type copied into the component by hand.
