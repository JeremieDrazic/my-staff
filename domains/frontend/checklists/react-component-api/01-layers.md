# Layers — what a generic component is forbidden to know

The atomic idea without the atomic vocabulary: no `atoms/`, `molecules/`, `organisms/`. What
matters is the level of abstraction and **which way the dependencies point**.

| Layer | Holds | May import |
| :- | :- | :- |
| `primitives/` | layout and text bricks: `Box`, `Stack`, `Text`, `VisuallyHidden` | tokens, utils |
| `ui/` | the design system's generic components, styled wrappers of Base UI | primitives, `@base-ui/react` |
| `patterns/` | generic compositions: `FormField`, `DataTable`, `EmptyState` | ui, primitives |
| `features/<domain>/` | business components: `UserCard`, `InvoiceList` | everything above, plus data, store, router |

- [ ] **P0** The test that decides the layer: **if it knows the word "Invoice" or "User", it is a
      business component.** Not where the file sits, not what it is called.
- [ ] **P0** A generic component receives **everything** by props — data, labels, callbacks — and
      decides nothing about the business.
- [ ] **P1** A business component is mostly composition: it wires data and rules onto generic
      components, and holds as little markup and style as it can.
- [ ] **P1** Container and presentation are split where it buys something: `UserCardContainer`
      holds the data, `UserCard` renders and opens in the gallery with no network mock.
- [ ] **P2** Each layer has a public surface through `index.ts`; no deep import into another
      module's internals.

## Enforced by the linter, not by a reader

Three rules here are mechanical and belong in `.oxlintrc.json`, which
`frontend:adopt-component-rules` writes: dependencies pointing only downward, a generic layer
importing a data hook, a store, the router or a domain type, and `@base-ui/react` imported
outside `ui/`. An architecture rule that is not in the linter does not exist for an agent under
task pressure — it is the first thing dropped.

## Anti-patterns

- A generic component importing a data hook, the store, the router or a domain type.
- Two features importing each other instead of going through a shared layer.
- A `ui/` component that can only ever render one subject, because it fetches that subject itself.
