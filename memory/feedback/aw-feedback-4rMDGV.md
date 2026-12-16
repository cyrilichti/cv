# Refresh image-based sandbox services before browser validation

- Source: agent
- Workflow: work

## Context

During ICY-286, the supplied sandbox mapped cv/node to host port 49181. The Compose service used COPY in its Dockerfile with no source bind mount. Local build and tests passed, but browser validation still measured the unchanged 16 px links.

## Problem

The delivery workflow carries sandbox ports but does not direct the agent to check how edited source reaches the running service. Rebuilding the existing Compose project in sbx made the browser serve the edited component. Future runs can validate stale code unless they check service freshness and rebuild or synchronize it as appropriate.
