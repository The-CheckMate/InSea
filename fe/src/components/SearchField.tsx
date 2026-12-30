import { Keyboard } from 'react-native';

import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';

type SearchFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  /** "검색" 버튼이나 키보드의 검색 키를 눌렀을 때 */
  onSearch: () => void;
  /** 예: 어종 이름으로 검색 */
  placeholder: string;
};

export function SearchField({ value, onChangeText, onSearch, placeholder }: SearchFieldProps) {
  const search = () => {
    Keyboard.dismiss();
    onSearch();
  };

  return (
    <TextField
      accessibilityLabel={placeholder}
      autoCorrect={false}
      onChangeText={onChangeText}
      onSubmitEditing={search}
      placeholder={placeholder}
      returnKeyType="search"
      right={<Button title="검색" variant="text" onPress={search} />}
      value={value}
    />
  );
}
