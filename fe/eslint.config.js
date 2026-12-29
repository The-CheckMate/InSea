const { fixupConfigRules } = require('@eslint/compat');
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

const colorName =
  '/^(light|dark|deep|medium|sky|royal)?(white|black|gr[ae]y|silver|red|green|blue|yellow|orange|gold|purple|violet|pink|brown|navy|teal|cyan)$/i';

const directColors = [
  // '#195DE5', `#195DE5`
  'Literal[value=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i]',
  'TemplateElement[value.raw=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i]',
  // 'rgb(25, 93, 229)', `rgba(0, 0, 0, ${opacity})`
  'Literal[value=/^(rgb|hsl|hwb)a?\\(/i]',
  'TemplateElement[value.raw=/^(rgb|hsl|hwb)a?\\(/i]',
  // { backgroundColor: 'white' }
  `Property[key.name=/color$/i] Literal[value=${colorName}]`,
  // <Icon color="white" />, <Path fill="red" />
  `JSXAttribute[name.name=/(color|^fill|^stroke)$/i] Literal[value=${colorName}]`,
];

module.exports = defineConfig([
  // eslint-plugin-react가 아직 ESLint 10을 지원하지 않아 옛 방식의 규칙을 변환해서 쓴다.
  ...fixupConfigRules(expoConfig),
  {
    ignores: ['.expo/', 'dist/', 'android/', 'ios/', 'expo-env.d.ts'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/theme/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...directColors.map((selector) => ({
          selector,
          message: '색을 직접 쓰지 말고 src/theme의 colors를 사용하세요.',
        })),
      ],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-native',
              importNames: ['Text'],
              message: '앱 글꼴이 적용되도록 Text 대신 AppText를 사용하세요.',
            },
            {
              // 한꺼번에 불러오면 아이콘 전체가 앱에 들어가 용량이 커진다.
              name: 'phosphor-react-native',
              allowTypeImports: true,
              message: "'phosphor-react-native/src/icons/아이콘이름'에서 하나씩 불러오세요.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/components/AppText.tsx'],
    rules: { '@typescript-eslint/no-restricted-imports': 'off' },
  },
]);
