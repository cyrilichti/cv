# Separate post-deployment checks from pre-merge delivery gates

- Source: agent
- Workflow: work

## Context

ICY-280 requires two URL corrections and a third todo after deployment. Work can invoke ready only when every todo is complete; ready also requires all global validations checked. The configured Pages deployment runs on master pushes. The delivery request remains a draft while the live site still serves the old URLs.

## Problem

Post-deployment todos and validations create a dependency cycle when they gate promotion of the request that must be merged to deploy the changes. Planning and delivery need an explicit way to preserve post-deployment verification and external access requirements without claiming completion or preventing review of validated code.
