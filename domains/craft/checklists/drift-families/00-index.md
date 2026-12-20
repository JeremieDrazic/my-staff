# drift-families — checklist

**This one is not a list of criteria. It is a vocabulary.** Ten names for the ways delivered work
drifts away from the codebase it lands in, and — the column that matters — **what is supposed to
catch each one**.

Two modes. **Create**: before handing work back, name the families it could have drifted into and
say what caught them. **Audit**: when a review finds something, name its family, then read what
should have caught it. If the answer is "a reviewer", and a machine could have done it, that is the
finding behind the finding.

Priorities do not apply here: a family is not a criterion. What applies is the loop in
[04-loop.md](04-loop.md) — **every drift caught by a person becomes a rule in the same change**.

## Sections

- [01-families.md](01-families.md) — the ten, and what catches each
- [02-mechanisms.md](02-mechanisms.md) — the three things that catch whole families at once
- [03-reference-examples.md](03-reference-examples.md) — one exemplary file per kind of thing
- [04-loop.md](04-loop.md) — what happens to a drift once it is named

## Report format

```md
## <change under audit>
| Family | What drifted | What should have caught it | Rule added |
| :- | :- | :- | :- |

Caught by a person, mechanisable, rule not added: <item> — <why not>
```

Credit: the taxonomy is Jérémie Drazic's, from `decksmith` #143 §3. It is reproduced here
because it is not specific to that project — it describes almost any codebase an agent
contributes to.
