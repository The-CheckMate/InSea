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

// 0과 구분선에 쓰는 1은 허용한다.
// spacing.md * 2나 width / 3처럼 곱하거나 나누는 계산은 허용한다.
const sizeExpression =
  ':matches(ConditionalExpression, LogicalExpression, UnaryExpression, BinaryExpression[operator=/^[+-]$/], CallExpression[callee.object.name="Math"][callee.property.name=/^(max|min)$/])';
// wide ? -8 : -16처럼 계산식 안에 있는 숫자도 5단계까지 찾는다.
const sizeValue = (parent, allowed = 1) =>
  [0, 1, 2, 3, 4, 5]
    .map((depth) => `${parent} > ${`${sizeExpression} > `.repeat(depth)}Literal[value>${allowed}]`)
    .join(', ');

const sizeProperty =
  '/^((min|max)?(Height|Width)|height|width|(padding|margin)(Top|Right|Bottom|Left|Start|End|Horizontal|Vertical)?|(row|column)?Gap|gap|border(Top|Bottom)?(Left|Right|Start|End)?Radius|fontSize|lineHeight)$/';

// 사진 크기나 물때 높이 같은 데이터는 막지 않도록 스타일을 적는 곳만 확인한다.
// StyleSheet.create({ ... }), style={{ ... }}, tabBarStyle: { ... }
const styleObject =
  ':matches(CallExpression[callee.object.name="StyleSheet"], JSXAttribute[name.name=/style$/i], Property[key.name=/style$/i])';

const directSizes = [
  // { height: 64 }, { marginTop: -8 }, { padding: wide ? 24 : 16 }
  sizeValue(`${styleObject} Property[key.name=${sizeProperty}]`),
  // { borderWidth: 1 }. 테두리 굵기는 1도 막는다.
  sizeValue(`${styleObject} Property[key.name=/^border\\w*Width$/]`, 0),
  // <HouseIcon size={20} />
  sizeValue('JSXAttribute[name.name=/^(size|width|height)$/] > JSXExpressionContainer'),
  // const TAB_BAR_HEIGHT = 64. 파고, 물때, 사진의 값은 화면 크기가 아니므로 제외한다.
  sizeValue(
    'VariableDeclarator[id.name=/^(?!.*(wave|tide|photo)).*(height|width|padding|margin|gap|radius|(icon|font)_?size)$/i]',
  ),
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
        ...directSizes.map((selector) => ({
          selector,
          message:
            '크기를 숫자로 쓰지 말고 src/theme의 값을 사용하세요. 필요한 값이 없으면 피그마 디자인 기준에 먼저 추가하세요.',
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
