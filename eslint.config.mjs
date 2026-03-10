// eslint.config.mjs

import globals from "globals";
import pluginJs from "@eslint/js";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  
  pluginJs.configs.recommended,

  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      ...prettierConfig.rules,
      
      'prettier/prettier': [
        'error',
        {
          endOfLine: 'lf', 
        },
      ],
    },
  },

  {
    languageOptions: {
      globals: {
        ...globals.browser, 
        ...globals.node,    
      },
    },
  },
];