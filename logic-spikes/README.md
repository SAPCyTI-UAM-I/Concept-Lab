# Logic Spikes

A dedicated space for testing isolated algorithms, API contracts, and business logic experiments.

## Purpose

This directory is for:
- Testing algorithms and data structures
- Prototyping API integrations
- Experimenting with business logic patterns
- Validating technical approaches before integration

## Structure

Organize your experiments by topic or feature:

```
logic-spikes/
├── algorithms/          # Algorithm implementations and tests
├── api-contracts/       # API client prototypes and mock responses
├── data-processing/     # Data transformation and validation logic
└── utilities/           # Helper functions and utilities
```

## Getting Started

### JavaScript/Node.js Experiments

```bash
# Run a quick test
node your-experiment.js

# Or use Node.js REPL for interactive testing
node
```

### Python Experiments

```bash
# Run a script
python3 your-experiment.py

# Or use Python REPL
python3
```

### Other Languages

Feel free to use any language that supports your experimentation needs (Go, Rust, Java, etc.)

## Best Practices

1. **Keep it isolated**: Each experiment should be self-contained
2. **Add comments**: Explain what you're testing and why
3. **Include test data**: Add sample inputs and expected outputs
4. **Document results**: Note findings in `/research-logs`
5. **Clean up**: Remove experiments that are no longer relevant

## Example Structure

```javascript
// algorithms/sorting-comparison.js
// Testing different sorting algorithms for performance

const data = [/* test data */];

function bubbleSort(arr) {
  // implementation
}

function quickSort(arr) {
  // implementation
}

// Run comparisons
console.time('bubble');
bubbleSort([...data]);
console.timeEnd('bubble');

console.time('quick');
quickSort([...data]);
console.timeEnd('quick');
```

## Tips

- Use `console.log()` liberally for debugging
- Try different approaches side-by-side
- Profile performance for algorithmic comparisons
- Mock external dependencies to isolate logic
- Consider edge cases and error conditions
