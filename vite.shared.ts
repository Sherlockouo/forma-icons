// Cache React independently of the two sites' icon and page code.
export const reactChunk = {
  rolldownOptions: {
    output: {
      codeSplitting: {
        groups: [{ name: 'react', test: /[\\/]node_modules[\\/](?:react|react-dom|scheduler)[\\/]/ }],
      },
    },
  },
}
