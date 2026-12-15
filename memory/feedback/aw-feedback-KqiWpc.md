# Permettre à done de cibler une PR explicitement

- Source: agent
- Workflow: done

## Context

ICY-283 était lié aux PR #28 et #29. L’utilisateur avait validé l’aperçu de la PR #29, inspectée et fusionnable. La commande a refusé la résolution. Un appel GitHub ciblé sur la PR #29 et son SHA inspecté a fusionné la bonne PR, puis ICY-283 a été confirmé Done dans Linear.

## Problem

La commande done.ts transmet uniquement les liens du ticket au résolveur. Lorsque plusieurs liens sont présents, elle renvoie « Supply the exact pull request number or merge request IID » sans accepter ce paramètre. Le cas se reproduit sur ICY-284, qui contient également deux liens. Accepter un identifiant explicite lié au ticket préserverait les contrôles d’identité et d’éligibilité existants.
