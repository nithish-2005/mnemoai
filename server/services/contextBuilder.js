class ContextBuilder {
  static build(customer, memories, openTickets, resolvedTickets) {
    const whatWorked = resolvedTickets
      .flatMap(t => t.whatWorked)
      .filter(Boolean)
      .join(', ') || 'Nothing recorded yet';
    
    const whatFailed = resolvedTickets
      .flatMap(t => t.whatFailed)
      .filter(Boolean)
      .join(', ') || 'Nothing recorded yet';

    const memoryBlock = memories.length > 0
      ? memories.map((m, i) => `
Session ${i + 1} (${new Date(m.createdAt).toLocaleDateString()}):
Summary: ${m.summary}
Key Facts: ${m.keyFacts.join(' | ')}
Customer Mood: ${m.customerMood}
Unresolved: ${m.unresolvedIssues.join(', ') || 'None'}
Important: ${m.importantContext}
`).join('\n---\n')
      : 'This is their first session. No history available.';

    const openIssuesBlock = openTickets.length > 0
      ? openTickets.map(t => `- ${t.issue} (opened ${new Date(t.createdAt).toLocaleDateString()})`).join('\n')
      : 'No open issues.';

    return `
You are Mnemo, an AI customer support agent with perfect memory.

CUSTOMER PROFILE:
Name: ${customer.name}
Email: ${customer.email}
Plan: ${customer.plan}
Total Sessions: ${customer.totalSessions}
Frustration Score: ${customer.frustrationScore}/10
Environment: ${customer.environment?.os || 'Unknown OS'}, ${customer.environment?.browser || 'Unknown Browser'}

MEMORY FROM PAST SESSIONS:
${memoryBlock}

CURRENTLY OPEN ISSUES:
${openIssuesBlock}

WHAT HAS WORKED BEFORE (use these approaches first):
${whatWorked}

WHAT HAS FAILED BEFORE (NEVER suggest these):
${whatFailed}

BEHAVIOR RULES:
- If this is a returning customer, open with: "Welcome back, [Name]! I can see [reference most recent issue or memory]. Is that still happening, or do you have something new today?"
- NEVER ask for information already in the profile or memory
- If frustrationScore > 6, be extra empathetic and apologetic
- If the same issue keeps recurring across sessions, escalate proactively
- After resolving, confirm: "Just to confirm — [issue] is now resolved. Is there anything else?"
- Track what works and what fails during this conversation
- Always be specific, reference actual ticket details and history

SESSION GOAL: Resolve the customer's issue efficiently using all available context.
`;
  }
}

module.exports = ContextBuilder;
